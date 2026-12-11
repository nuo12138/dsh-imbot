import type { IncomingMessage, ServerResponse } from 'node:http';
import WebSocket from 'ws';
import type {
  FeishuChannelConfig,
  OutboundMessage,
  SentMessageHandle,
} from '../shared/types.js';
import {
  backoffMs,
  decodeFeishuFrame,
  encodeFeishuFrame,
  readHttpBody,
  sleep,
  stripMentions,
  type FeishuPbFrame,
} from '../core/utils.js';
import { BaseChannelAdapter } from './base.js';

const FRAME_METHOD_CONTROL = 0;
const FRAME_METHOD_DATA = 1;

/**
 * Feishu / Lark Adapter:
 * - Zero-SDK pure-JS WebSocket Long Connection using `pbbp2` Protobuf framing (no public IP needed)
 * - Optional Event Callback Webhook mode (`/api/imbot/webhook/feishu`)
 * - Interactive card support for streaming updates & approval buttons
 */
export class FeishuAdapter extends BaseChannelAdapter<FeishuChannelConfig> {
  readonly platform = 'feishu' as const;

  private ws: WebSocket | null = null;
  private pingTimer: ReturnType<typeof setInterval> | null = null;
  private tenantToken = '';
  private tenantTokenExp = 0;
  private seqCounter = 1n;

  get webhookPath(): string {
    return '/api/imbot/webhook/feishu';
  }

  private apiBase(cfg: FeishuChannelConfig): string {
    return cfg.domain === 'lark' ? 'https://open.larksuite.com' : 'https://open.feishu.cn';
  }

  protected async onStart(config: FeishuChannelConfig, signal: AbortSignal): Promise<void> {
    if (!config.appId || !config.appSecret) {
      throw new Error('飞书渠道需要配置 App ID 和 App Secret');
    }
    this.botId = config.appId;
    this.botName = config.domain === 'lark' ? 'Lark Bot' : '飞书机器人';

    // Validate credentials immediately
    await this.getTenantAccessToken(config);

    if (config.mode === 'webhook') {
      this.setState('connected');
      return;
    }

    void this.runWsLoop(config, signal);
  }

  protected async onStop(): Promise<void> {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.ws) {
      try {
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }
  }

  private async getTenantAccessToken(cfg: FeishuChannelConfig): Promise<string> {
    if (this.tenantToken && Date.now() < this.tenantTokenExp - 120_000) {
      return this.tenantToken;
    }
    const res = await fetch(`${this.apiBase(cfg)}/open-apis/auth/v3/tenant_access_token/internal`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ app_id: cfg.appId, app_secret: cfg.appSecret }),
    });
    const data = (await res.json()) as { code?: number; msg?: string; tenant_access_token?: string; expire?: number };
    if (data.code !== 0 || !data.tenant_access_token) {
      throw new Error(`获取飞书 tenant_access_token 失败: ${data.msg || JSON.stringify(data)}`);
    }
    this.tenantToken = data.tenant_access_token;
    this.tenantTokenExp = Date.now() + (data.expire ?? 7200) * 1000;
    return this.tenantToken;
  }

  private async fetchWsEndpoint(cfg: FeishuChannelConfig, signal: AbortSignal): Promise<{
    url: string;
    pingIntervalSec: number;
  }> {
    const res = await fetch(`${this.apiBase(cfg)}/open-apis/callback/ws/endpoint`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', locale: 'zh' },
      body: JSON.stringify({ AppID: cfg.appId, AppSecret: cfg.appSecret }),
      signal,
    });
    const data = (await res.json()) as {
      code?: number;
      msg?: string;
      data?: { URL?: string; ClientConfig?: { PingInterval?: number } };
    };
    if (data.code !== 0 || !data.data?.URL) {
      throw new Error(`获取飞书长连接地址失败 (${data.code}): ${data.msg || ''}`);
    }
    return {
      url: data.data.URL,
      pingIntervalSec: data.data.ClientConfig?.PingInterval ?? 120,
    };
  }

  private async runWsLoop(config: FeishuChannelConfig, signal: AbortSignal): Promise<void> {
    let attempt = 0;
    while (!signal.aborted) {
      try {
        const { url, pingIntervalSec } = await this.fetchWsEndpoint(config, signal);
        const parsed = new URL(url);
        const serviceId = Number(parsed.searchParams.get('service_id') || '0');

        await new Promise<void>((resolve, reject) => {
          const ws = new WebSocket(url);
          this.ws = ws;
          let settled = false;

          const finish = (err?: Error) => {
            if (this.pingTimer) {
              clearInterval(this.pingTimer);
              this.pingTimer = null;
            }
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
            this.logger.info('[dsh-imbot:feishu] WebSocket long connection established.');
            this.pingTimer = setInterval(() => {
              if (ws.readyState !== WebSocket.OPEN) return;
              const pingFrame: FeishuPbFrame = {
                seqId: this.seqCounter++,
                logId: 0n,
                service: serviceId,
                method: FRAME_METHOD_CONTROL,
                headers: [{ key: 'type', value: 'ping' }],
              };
              ws.send(encodeFeishuFrame(pingFrame));
            }, Math.max(15, pingIntervalSec) * 1000);
          });

          ws.on('message', (raw) => {
            const buf = Buffer.isBuffer(raw) ? raw : Buffer.from(raw as ArrayBuffer);
            try {
              const frame = decodeFeishuFrame(new Uint8Array(buf));
              void this.handlePbFrame(ws, frame);
            } catch (err) {
              this.logger.warn('[dsh-imbot:feishu] Failed to decode pbbp2 frame:', err);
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
        this.logger.warn(`[dsh-imbot:feishu] Reconnecting (#${attempt}): ${msg}`);
        this.setState('error', msg);
        await sleep(backoffMs(attempt, 1500, 60_000), signal);
      }
    }
  }

  private async handlePbFrame(ws: WebSocket, frame: FeishuPbFrame): Promise<void> {
    const headerMap = new Map(frame.headers.map((h) => [h.key, h.value]));
    const frameType = headerMap.get('type') || '';

    if (frame.method === FRAME_METHOD_CONTROL) {
      // Pong or config update; no action required
      return;
    }

    if (frame.method === FRAME_METHOD_DATA && frame.payload) {
      const startMs = Date.now();
      const payloadStr = Buffer.from(frame.payload).toString('utf8');

      // Immediately ACK within 3s so Feishu never redelivers
      const ackHeaders = [
        ...frame.headers,
        { key: 'biz_rt', value: String(Date.now() - startMs) },
      ];
      const ackPayload = Buffer.from(JSON.stringify({ code: 200, headers: {}, data: '' }), 'utf8');
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(
          encodeFeishuFrame({
            ...frame,
            headers: ackHeaders,
            payload: new Uint8Array(ackPayload),
          }),
        );
      }

      if (frameType === 'event' || frameType === 'card' || payloadStr.startsWith('{')) {
        try {
          const eventJson = JSON.parse(payloadStr) as Record<string, any>;
          await this.dispatchFeishuEvent(eventJson);
        } catch (err) {
          this.logger.warn('[dsh-imbot:feishu] Event parse error:', err);
        }
      }
    }
  }

  private async dispatchFeishuEvent(body: Record<string, any>): Promise<void> {
    const eventType = body.header?.event_type || body.type;

    // Interactive card button click (approval)
    if (eventType === 'card.action.trigger' || body.action?.value?.imbot_action) {
      const actionVal = body.event?.action?.value || body.action?.value || {};
      if (actionVal.imbot_action === 'approve' || actionVal.imbot_action === 'reject') {
        await this.emitApprovalCallback({
          platform: 'feishu',
          chatId: String(body.event?.context?.open_chat_id || actionVal.chat_id || ''),
          senderId: String(body.event?.operator?.open_id || body.open_id || ''),
          approvalId: String(actionVal.approval_id || ''),
          decision: actionVal.imbot_action === 'approve' ? 'approved' : 'rejected',
        });
      }
      return;
    }

    if (eventType !== 'im.message.receive_v1') return;

    const ev = body.event;
    const msg = ev?.message;
    const sender = ev?.sender;
    if (!msg || sender?.sender_type === 'app') return;

    const chatId = String(msg.chat_id || '');
    const chatType = msg.chat_type === 'p2p' ? 'dm' : 'group';
    const senderId = String(sender?.sender_id?.open_id || sender?.sender_id?.user_id || '');
    const msgType = String(msg.message_type || 'text');

    let text = '';
    try {
      const parsed = JSON.parse(String(msg.content || '{}')) as Record<string, any>;
      if (msgType === 'text') {
        text = String(parsed.text || '');
      } else if (msgType === 'post') {
        const blocks: string[] = [];
        for (const row of parsed.content ?? []) {
          if (Array.isArray(row)) {
            blocks.push(row.map((el: any) => el?.text || '').join(''));
          }
        }
        text = blocks.join('\n');
      }
    } catch {
      text = String(msg.content || '');
    }

    const mentions = Array.isArray(msg.mentions) ? msg.mentions : [];
    const mentionedBot = chatType === 'dm' || mentions.length > 0;
    const cleanText = stripMentions(text);
    if (!cleanText) return;

    await this.emitInbound({
      platform: 'feishu',
      messageId: String(msg.message_id || `fs-${Date.now()}`),
      chatId,
      chatType,
      senderId,
      text: cleanText,
      mentionedBot,
      timestamp: msg.create_time ? Number(msg.create_time) : Date.now(),
    });
  }

  private buildCardContent(message: OutboundMessage): string {
    const elements: Array<Record<string, unknown>> = [
      {
        tag: 'markdown',
        content: message.text,
      },
    ];
    if (message.buttons && message.buttons.length > 0) {
      elements.push({
        tag: 'action',
        actions: message.buttons.map((btn) => {
          const [, action, approvalId] = btn.id.split(':');
          return {
            tag: 'button',
            text: { tag: 'plain_text', content: btn.label },
            type: btn.style === 'primary' ? 'primary' : btn.style === 'danger' ? 'danger' : 'default',
            value: {
              imbot_action: action,
              approval_id: approvalId,
              chat_id: message.chatId,
            },
          };
        }),
      });
    }
    return JSON.stringify({
      config: { wide_screen_mode: true },
      elements,
    });
  }

  async sendMessage(message: OutboundMessage): Promise<SentMessageHandle> {
    const cfg = this.getConfig();
    const token = await this.getTenantAccessToken(cfg);
    const useCard = Boolean(message.buttons?.length || message.meta?.streaming);
    const msgType = useCard ? 'interactive' : 'text';
    const content = useCard ? this.buildCardContent(message) : JSON.stringify({ text: message.text });

    const url = message.replyToMessageId
      ? `${this.apiBase(cfg)}/open-apis/im/v1/messages/${encodeURIComponent(message.replyToMessageId)}/reply`
      : `${this.apiBase(cfg)}/open-apis/im/v1/messages?receive_id_type=chat_id`;

    const payload = message.replyToMessageId
      ? { msg_type: msgType, content }
      : { receive_id: message.chatId, msg_type: msgType, content };

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${token}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = (await res.json()) as { code?: number; msg?: string; data?: { message_id?: string } };
    if (data.code !== 0) {
      throw new Error(`飞书发送消息失败 (${data.code}): ${data.msg || ''}`);
    }
    this.recordOutbound();
    return { messageId: data.data?.message_id, meta: { useCard } };
  }

  async editMessage(handle: SentMessageHandle, message: OutboundMessage): Promise<void> {
    if (!handle.messageId || !handle.meta?.useCard) return;
    const cfg = this.getConfig();
    const token = await this.getTenantAccessToken(cfg);
    const res = await fetch(
      `${this.apiBase(cfg)}/open-apis/im/v1/messages/${encodeURIComponent(handle.messageId)}`,
      {
        method: 'PATCH',
        headers: {
          authorization: `Bearer ${token}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({ content: this.buildCardContent(message) }),
      },
    );
    if (!res.ok) {
      throw new Error(`飞书更新卡片失败 (${res.status})`);
    }
  }

  async handleWebhook(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const cfg = this.getConfig();
    const raw = (await readHttpBody(req)).toString('utf8');
    const body = JSON.parse(raw) as Record<string, any>;

    if (cfg.verificationToken) {
      const token = body.token || body.header?.token || '';
      if (token !== cfg.verificationToken) {
        res.writeHead(403, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ error: 'invalid verification token' }));
        return;
      }
    }

    if (body.type === 'url_verification' && body.challenge) {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ challenge: body.challenge }));
      return;
    }

    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ code: 0 }));

    void this.dispatchFeishuEvent(body);
  }
}
