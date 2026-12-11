import WebSocket from 'ws';
import type {
  DingTalkChannelConfig,
  OutboundMessage,
  SentMessageHandle,
} from '../shared/types.js';
import { backoffMs, sleep, stripMentions } from '../core/utils.js';
import { BaseChannelAdapter } from './base.js';

interface DingTalkWebhookCache {
  url: string;
  expiresAt: number;
  chatType: 'dm' | 'group';
}

/**
 * DingTalk (钉钉) Adapter using official Stream Mode WebSocket (zero public IP required).
 * Replies via `sessionWebhook` (rich Markdown) with automatic fallback to DingTalk OpenAPI.
 */
export class DingTalkAdapter extends BaseChannelAdapter<DingTalkChannelConfig> {
  readonly platform = 'dingtalk' as const;

  private ws: WebSocket | null = null;
  private readonly sessionWebhooks = new Map<string, DingTalkWebhookCache>();
  private accessToken = '';
  private accessTokenExp = 0;

  protected async onStart(config: DingTalkChannelConfig, signal: AbortSignal): Promise<void> {
    if (!config.clientId || !config.clientSecret) {
      throw new Error('钉钉 Stream 模式需要配置 clientId 和 clientSecret');
    }
    this.botId = config.clientId;
    this.botName = '钉钉机器人 (Stream)';
    void this.runStreamLoop(config, signal);
  }

  protected async onStop(): Promise<void> {
    if (this.ws) {
      try {
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }
  }

  private async openStreamConnection(cfg: DingTalkChannelConfig, signal: AbortSignal): Promise<{
    endpoint: string;
    ticket: string;
  }> {
    const res = await fetch('https://api.dingtalk.com/v1.0/gateway/connections/open', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify({
        clientId: cfg.clientId,
        clientSecret: cfg.clientSecret,
        subscriptions: [
          {
            type: 'CALLBACK',
            topic: '/v1.0/im/bot/messages/get',
          },
        ],
        ua: 'dsh-imbot/0.1.0',
      }),
      signal,
    });
    if (!res.ok) {
      throw new Error(`钉钉 Stream 建连失败 (${res.status}): ${await res.text()}`);
    }
    const data = (await res.json()) as { endpoint?: string; ticket?: string; message?: string };
    if (!data.endpoint || !data.ticket) {
      throw new Error(`钉钉 Stream 返回无效端点: ${data.message || JSON.stringify(data)}`);
    }
    return { endpoint: data.endpoint, ticket: data.ticket };
  }

  private async runStreamLoop(config: DingTalkChannelConfig, signal: AbortSignal): Promise<void> {
    let attempt = 0;
    while (!signal.aborted) {
      try {
        const { endpoint, ticket } = await this.openStreamConnection(config, signal);
        const wsUrl = `${endpoint}${endpoint.includes('?') ? '&' : '?'}ticket=${encodeURIComponent(ticket)}`;

        await new Promise<void>((resolve, reject) => {
          const ws = new WebSocket(wsUrl);
          this.ws = ws;
          let settled = false;

          const finish = (err?: Error) => {
            if (this.ws === ws) this.ws = null;
            if (!settled) {
              settled = true;
              if (err) reject(err);
              else resolve();
            }
          };

          const onAbort = () => {
            ws.close();
            finish();
          };
          signal.addEventListener('abort', onAbort, { once: true });

          ws.on('open', () => {
            attempt = 0;
            this.setState('connected');
            this.logger.info('[dsh-imbot:dingtalk] Stream WebSocket connected.');
          });

          ws.on('message', (raw) => {
            try {
              const frame = JSON.parse(raw.toString()) as {
                type?: string;
                headers?: { messageId?: string; topic?: string };
                data?: string;
              };
              this.handleStreamFrame(ws, frame);
            } catch (err) {
              this.logger.warn('[dsh-imbot:dingtalk] Frame parse error:', err);
            }
          });

          ws.on('error', (err) => {
            signal.removeEventListener('abort', onAbort);
            finish(err);
          });

          ws.on('close', () => {
            signal.removeEventListener('abort', onAbort);
            finish();
          });
        });
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(`[dsh-imbot:dingtalk] Reconnecting (#${attempt}): ${msg}`);
        this.setState('error', msg);
        await sleep(backoffMs(attempt, 1500, 60_000), signal);
      }
    }
  }

  private sendAck(ws: WebSocket, messageId: string, data: unknown = { response: null }): void {
    if (ws.readyState !== WebSocket.OPEN) return;
    ws.send(
      JSON.stringify({
        code: 200,
        headers: {
          contentType: 'application/json',
          messageId,
        },
        message: 'OK',
        data: typeof data === 'string' ? data : JSON.stringify(data),
      }),
    );
  }

  private handleStreamFrame(
    ws: WebSocket,
    frame: { type?: string; headers?: { messageId?: string; topic?: string }; data?: string },
  ): void {
    const messageId = frame.headers?.messageId || '';
    const topic = frame.headers?.topic || '';

    if (frame.type === 'SYSTEM') {
      if (topic === 'ping') {
        this.sendAck(ws, messageId, frame.data || '');
      } else if (topic === 'disconnect') {
        ws.close();
      }
      return;
    }

    if (frame.type === 'CALLBACK') {
      // Immediately ACK callback so DingTalk doesn't retry
      this.sendAck(ws, messageId);
      if (!frame.data) return;
      const body = JSON.parse(frame.data) as Record<string, any>;
      const chatType = body.conversationType === '2' ? 'group' : 'dm';
      const senderId = String(body.senderStaffId || body.senderId || '');
      const chatId = chatType === 'group' ? String(body.conversationId || '') : senderId || String(body.conversationId || '');
      const rawText = String(body.text?.content || '');
      const text = stripMentions(rawText);
      if (!chatId || !text) return;

      if (body.sessionWebhook) {
        this.sessionWebhooks.set(chatId, {
          url: String(body.sessionWebhook),
          expiresAt: Number(body.sessionWebhookExpiredTime || Date.now() + 3600_000),
          chatType,
        });
      }

      void this.emitInbound({
        platform: 'dingtalk',
        messageId: String(body.msgId || messageId || `dt-${Date.now()}`),
        chatId,
        chatType,
        senderId,
        senderName: body.senderNick ? String(body.senderNick) : undefined,
        text,
        mentionedBot: true,
        timestamp: body.createAt ? Number(body.createAt) : Date.now(),
        meta: {
          sessionWebhook: body.sessionWebhook,
          conversationId: body.conversationId,
          chatType,
        },
      });
    }
  }

  private async getAccessToken(cfg: DingTalkChannelConfig): Promise<string> {
    if (this.accessToken && Date.now() < this.accessTokenExp - 120_000) {
      return this.accessToken;
    }
    const res = await fetch('https://api.dingtalk.com/v1.0/oauth2/accessToken', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ appKey: cfg.clientId, appSecret: cfg.clientSecret }),
    });
    const data = (await res.json()) as { accessToken?: string; expireIn?: number; message?: string };
    if (!data.accessToken) {
      throw new Error(`获取钉钉 accessToken 失败: ${data.message || JSON.stringify(data)}`);
    }
    this.accessToken = data.accessToken;
    this.accessTokenExp = Date.now() + (data.expireIn ?? 7200) * 1000;
    return this.accessToken;
  }

  async sendMessage(message: OutboundMessage): Promise<SentMessageHandle> {
    const cfg = this.getConfig();
    const cached = this.sessionWebhooks.get(message.chatId);
    const webhookUrl =
      (message.meta?.sessionWebhook as string | undefined) ||
      (cached && cached.expiresAt > Date.now() + 5000 ? cached.url : undefined);

    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          msgtype: 'markdown',
          markdown: {
            title: 'DeepSeek Harness',
            text: message.text,
          },
        }),
      });
      if (!res.ok) {
        throw new Error(`钉钉 sessionWebhook 回复失败 (${res.status}): ${await res.text()}`);
      }
      this.recordOutbound();
      return {};
    }

    // Fallback: DingTalk OpenAPI robot proactive message
    const token = await this.getAccessToken(cfg);
    const robotCode = cfg.robotCode || cfg.clientId;
    const isGroup = cached?.chatType === 'group' || message.meta?.chatType === 'group';
    const endpoint = isGroup
      ? 'https://api.dingtalk.com/v1.0/robot/groupMessages/send'
      : 'https://api.dingtalk.com/v1.0/robot/oToMessages/batchSend';

    const payload = isGroup
      ? {
          robotCode,
          openConversationId: message.chatId,
          msgKey: 'sampleMarkdown',
          msgParam: JSON.stringify({ title: 'DeepSeek Harness', text: message.text }),
        }
      : {
          robotCode,
          userIds: [message.chatId],
          msgKey: 'sampleMarkdown',
          msgParam: JSON.stringify({ title: 'DeepSeek Harness', text: message.text }),
        };

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-acs-dingtalk-access-token': token,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(`钉钉 OpenAPI 发送失败 (${res.status}): ${await res.text()}`);
    }
    this.recordOutbound();
    return {};
  }
}
