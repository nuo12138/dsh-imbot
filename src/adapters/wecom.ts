import { randomUUID } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import WebSocket from 'ws';
import type {
  OutboundMessage,
  SentMessageHandle,
  WeComChannelConfig,
} from '../shared/types.js';
import {
  backoffMs,
  extractXmlTag,
  readHttpBody,
  safeStringEqual,
  sleep,
  stripMentions,
  wxAesDecrypt,
  wxSignature,
} from '../core/utils.js';
import { BaseChannelAdapter } from './base.js';

/**
 * WeCom (企业微信) Adapter:
 * 1) `aibot_ws` mode: Official Smart Bot WebSocket (`wss://openws.work.weixin.qq.com`)
 *    - No public IP required, no AES encryption hassle, native streaming (`aibot_respond_msg`)
 * 2) `app_webhook` mode: Self-Built Enterprise App Callback Webhook (`/api/imbot/webhook/wecom`)
 *    - Full WXBizMsgCrypt AES-256-CBC decryption & `cgi-bin/message/send`
 */
export class WeComAdapter extends BaseChannelAdapter<WeComChannelConfig> {
  readonly platform = 'wecom' as const;

  private ws: WebSocket | null = null;
  private pingTimer: ReturnType<typeof setInterval> | null = null;
  private readonly latestReqIdByChat = new Map<string, string>();
  private corpAccessToken = '';
  private corpAccessTokenExp = 0;

  get webhookPath(): string {
    return '/api/imbot/webhook/wecom';
  }

  protected async onStart(config: WeComChannelConfig, signal: AbortSignal): Promise<void> {
    if (config.mode === 'app_webhook') {
      if (!config.corpId || !config.corpSecret || !config.agentId) {
        throw new Error('企业微信自建应用模式需要配置 corpId、agentId 和 corpSecret');
      }
      this.botId = config.agentId;
      this.botName = '企业微信自建应用';
      await this.getCorpAccessToken(config);
      this.setState('connected');
      return;
    }

    if (!config.botId || !config.botSecret) {
      throw new Error('企业微信智能机器人长连接模式需要配置 botId 和 botSecret');
    }
    this.botId = config.botId;
    this.botName = '企业微信智能机器人';
    void this.runAiBotWsLoop(config, signal);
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

  private async runAiBotWsLoop(config: WeComChannelConfig, signal: AbortSignal): Promise<void> {
    const wsUrl = config.wsUrl || 'wss://openws.work.weixin.qq.com';
    let attempt = 0;

    while (!signal.aborted) {
      try {
        await new Promise<void>((resolve, reject) => {
          const ws = new WebSocket(wsUrl);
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
            // Send aibot_subscribe auth frame
            ws.send(
              JSON.stringify({
                cmd: 'aibot_subscribe',
                headers: { req_id: `sub_${randomUUID().slice(0, 12)}` },
                body: {
                  bot_id: config.botId,
                  secret: config.botSecret,
                },
              }),
            );

            this.pingTimer = setInterval(() => {
              if (ws.readyState === WebSocket.OPEN) {
                ws.send(
                  JSON.stringify({
                    cmd: 'ping',
                    headers: { req_id: `ping_${Date.now()}` },
                  }),
                );
              }
            }, 30_000);
          });

          ws.on('message', (raw) => {
            try {
              const frame = JSON.parse(raw.toString()) as Record<string, any>;
              this.handleAiBotFrame(frame, () => {
                attempt = 0;
                this.setState('connected');
              });
            } catch (err) {
              this.logger.warn('[dsh-imbot:wecom] Frame parse error:', err);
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
        this.logger.warn(`[dsh-imbot:wecom] Reconnecting (#${attempt}): ${msg}`);
        this.setState('error', msg);
        await sleep(backoffMs(attempt, 1500, 60_000), signal);
      }
    }
  }

  private handleAiBotFrame(frame: Record<string, any>, onSubscribed: () => void): void {
    const cmd = String(frame.cmd || '');

    // Subscribe response
    if (frame.errcode !== undefined && !cmd) {
      if (frame.errcode === 0) {
        onSubscribed();
        this.logger.info('[dsh-imbot:wecom] Smart Bot WebSocket subscribed.');
      } else {
        this.setState('error', `企业微信订阅鉴权失败 (${frame.errcode}): ${frame.errmsg || ''}`);
      }
      return;
    }

    if (cmd === 'pong') return;

    if (cmd === 'aibot_subscribe') {
      if ((frame.errcode ?? 0) === 0) {
        onSubscribed();
      } else {
        this.setState('error', `企业微信订阅失败 (${frame.errcode}): ${frame.errmsg || ''}`);
      }
      return;
    }

    if (cmd === 'aibot_msg_callback') {
      const reqId = String(frame.headers?.req_id || '');
      const body = frame.body ?? {};
      const chatType = body.chattype === 'group' ? 'group' : 'dm';
      const senderId = String(body.from?.userid || '');
      const chatId = String(body.chatid || senderId);
      const rawText = String(body.text?.content || body.markdown?.content || '');
      const text = stripMentions(rawText);
      if (!chatId || !text) return;

      if (reqId) {
        this.latestReqIdByChat.set(chatId, reqId);
      }

      void this.emitInbound({
        platform: 'wecom',
        messageId: String(body.msgid || reqId || `wecom-${Date.now()}`),
        chatId,
        chatType,
        senderId,
        text,
        mentionedBot: true, // WeCom Smart Bot only receives group messages when @mentioned
        timestamp: body.create_time ? Number(body.create_time) * 1000 : Date.now(),
        meta: { reqId, chatType },
      });
    }
  }

  private sendAiBotStreamFrame(
    reqId: string,
    streamId: string,
    content: string,
    finish: boolean,
  ): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      throw new Error('企业微信智能机器人 WebSocket 未连接');
    }
    this.ws.send(
      JSON.stringify({
        cmd: 'aibot_respond_msg',
        headers: { req_id: reqId },
        body: {
          msgtype: 'stream',
          stream: {
            id: streamId,
            finish,
            content,
          },
        },
      }),
    );
  }

  async sendMessage(message: OutboundMessage): Promise<SentMessageHandle> {
    const cfg = this.getConfig();
    if (cfg.mode === 'aibot_ws') {
      const reqId = (message.meta?.reqId as string | undefined) || this.latestReqIdByChat.get(message.chatId);
      if (!reqId) {
        throw new Error('企业微信智能机器人长连接缺少回复上下文 req_id');
      }
      const streamId = `stream_${randomUUID().slice(0, 12)}`;
      const isStreaming = Boolean(message.meta?.streaming) && message.meta?.streamFinish !== true;
      this.sendAiBotStreamFrame(reqId, streamId, message.text, !isStreaming);
      this.recordOutbound();
      return { streamId, meta: { reqId, streamId } };
    }

    // Traditional Self-Built App API
    const token = await this.getCorpAccessToken(cfg);
    const res = await fetch(
      `https://qyapi.weixin.qq.com/cgi-bin/message/send?access_token=${encodeURIComponent(token)}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          touser: message.chatId,
          msgtype: 'markdown',
          agentid: Number(cfg.agentId),
          markdown: { content: message.text },
        }),
      },
    );
    const data = (await res.json()) as { errcode?: number; errmsg?: string };
    if (data.errcode && data.errcode !== 0) {
      throw new Error(`企业微信发送失败 (${data.errcode}): ${data.errmsg || ''}`);
    }
    this.recordOutbound();
    return {};
  }

  async editMessage(handle: SentMessageHandle, message: OutboundMessage): Promise<void> {
    const cfg = this.getConfig();
    if (cfg.mode !== 'aibot_ws' || !handle.streamId) return;
    const reqId = (handle.meta?.reqId as string | undefined) || (message.meta?.reqId as string | undefined);
    if (!reqId) return;
    const finish = message.meta?.streamFinish === true || message.meta?.streaming === false;
    this.sendAiBotStreamFrame(reqId, handle.streamId, message.text, finish);
  }

  // ── Traditional Self-Built App Webhook ────────────────────────────────────

  private async getCorpAccessToken(cfg: WeComChannelConfig): Promise<string> {
    if (this.corpAccessToken && Date.now() < this.corpAccessTokenExp - 120_000) {
      return this.corpAccessToken;
    }
    const url = `https://qyapi.weixin.qq.com/cgi-bin/gettoken?corpid=${encodeURIComponent(cfg.corpId)}&corpsecret=${encodeURIComponent(cfg.corpSecret)}`;
    const res = await fetch(url);
    const data = (await res.json()) as { errcode?: number; errmsg?: string; access_token?: string; expires_in?: number };
    if (data.errcode !== 0 || !data.access_token) {
      throw new Error(`获取企业微信 access_token 失败: ${data.errmsg || JSON.stringify(data)}`);
    }
    this.corpAccessToken = data.access_token;
    this.corpAccessTokenExp = Date.now() + (data.expires_in ?? 7200) * 1000;
    return this.corpAccessToken;
  }

  async handleWebhook(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const cfg = this.getConfig();
    const url = new URL(req.url ?? '/', 'http://127.0.0.1');
    const msgSignature = url.searchParams.get('msg_signature') || '';
    const timestamp = url.searchParams.get('timestamp') || '';
    const nonce = url.searchParams.get('nonce') || '';
    const echostr = url.searchParams.get('echostr') || '';

    if ((req.method ?? 'GET').toUpperCase() === 'GET') {
      const expected = wxSignature([cfg.callbackToken, timestamp, nonce, echostr]);
      if (!cfg.callbackToken || !cfg.encodingAesKey || !safeStringEqual(expected, msgSignature)) {
        res.writeHead(403);
        res.end('invalid signature');
        return;
      }
      const { message } = wxAesDecrypt(echostr, cfg.encodingAesKey);
      res.writeHead(200, { 'content-type': 'text/plain' });
      res.end(message);
      return;
    }

    const bodyStr = (await readHttpBody(req)).toString('utf8');
    const encrypt = extractXmlTag(bodyStr, 'Encrypt');
    const expected = wxSignature([cfg.callbackToken, timestamp, nonce, encrypt]);
    if (!encrypt || !cfg.callbackToken || !cfg.encodingAesKey || !safeStringEqual(expected, msgSignature)) {
      res.writeHead(403);
      res.end('invalid signature');
      return;
    }

    const { message: xml } = wxAesDecrypt(encrypt, cfg.encodingAesKey);
    res.writeHead(200, { 'content-type': 'text/plain' });
    res.end('success');

    const msgType = extractXmlTag(xml, 'MsgType');
    if (msgType !== 'text') return;
    const fromUser = extractXmlTag(xml, 'FromUserName');
    const content = extractXmlTag(xml, 'Content');
    const msgId = extractXmlTag(xml, 'MsgId') || `wecom-${Date.now()}`;
    if (!fromUser || !content) return;

    void this.emitInbound({
      platform: 'wecom',
      messageId: msgId,
      chatId: fromUser,
      chatType: 'dm',
      senderId: fromUser,
      text: content,
      mentionedBot: true,
      timestamp: Date.now(),
    });
  }
}
