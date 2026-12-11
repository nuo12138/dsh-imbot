import { join } from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type {
  OutboundMessage,
  QrLoginState,
  SentMessageHandle,
  WhatsAppChannelConfig,
} from '../shared/types.js';
import {
  generateQrDataUrl,
  readHttpBody,
  safeStringEqual,
  verifyHmacSha256,
} from '../core/utils.js';
import { BaseChannelAdapter } from './base.js';

/**
 * WhatsApp Adapter supporting TWO modes:
 * 1) `cloud_api`: Zero-dependency official WhatsApp Business Cloud API (Meta Graph API + Webhook + interactive approval buttons).
 * 2) `baileys`: Multi-Device personal QR direct login using dynamically loaded optional `@whiskeysockets/baileys`.
 */
export class WhatsAppAdapter extends BaseChannelAdapter<WhatsAppChannelConfig> {
  readonly platform = 'whatsapp' as const;

  private baileysSock: any = null;

  get webhookPath(): string {
    return '/api/imbot/webhook/whatsapp';
  }

  protected async onStart(config: WhatsAppChannelConfig, signal: AbortSignal): Promise<void> {
    if (config.mode === 'baileys') {
      await this.startBaileys(signal);
      return;
    }

    if (!config.accessToken || !config.phoneNumberId) {
      throw new Error('WhatsApp Cloud API 模式需要配置 Access Token 和 Phone Number ID');
    }
    this.botId = config.phoneNumberId;
    this.botName = 'WhatsApp Cloud API';
    this.setState('connected');
  }

  protected async onStop(): Promise<void> {
    if (this.baileysSock) {
      try {
        this.baileysSock.end?.(undefined);
      } catch {
        // ignore
      }
      this.baileysSock = null;
    }
  }

  async startQrLogin(): Promise<QrLoginState> {
    const cfg = this.getConfig();
    if (cfg.mode !== 'baileys') {
      throw new Error('请先将 WhatsApp 渠道切换为「多设备扫码直连 (Baileys)」模式后再生成二维码');
    }
    await this.store.updateChannelConfig('whatsapp', { enabled: true, mode: 'baileys' });
    await this.start();
    return (
      this.qr ?? {
        status: 'waiting',
        message: '正在初始化 Baileys 连接并等待二维码…',
        updatedAt: Date.now(),
      }
    );
  }

  private async startBaileys(signal: AbortSignal): Promise<void> {
    let baileys: any;
    try {
      const modName = '@whiskeysockets/baileys';
      baileys = await import(modName);
    } catch {
      const hint =
        'WhatsApp 扫码直连模式需要可选依赖 @whiskeysockets/baileys。请安装该包，或改用零依赖的 WhatsApp Cloud API 模式。';
      this.setState('error', hint);
      this.setQr({ status: 'error', message: hint, updatedAt: Date.now() });
      return;
    }

    const makeWASocket = baileys.default ?? baileys.makeWASocket;
    const useMultiFileAuthState = baileys.useMultiFileAuthState;
    const authDir = join(this.store.dataDir, 'whatsapp-auth');
    const { state, saveCreds } = await useMultiFileAuthState(authDir);

    const sock = makeWASocket({
      auth: state,
      printQRInTerminal: false,
      browser: ['DeepSeek Harness', 'Chrome', '1.0.0'],
    });
    this.baileysSock = sock;

    signal.addEventListener(
      'abort',
      () => {
        try {
          sock.end?.(undefined);
        } catch {
          // ignore
        }
      },
      { once: true },
    );

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', async (update: any) => {
      if (update.qr) {
        const qrDataUrl = await generateQrDataUrl(update.qr);
        this.setQr({
          status: 'waiting',
          qrText: update.qr,
          qrDataUrl,
          message: '请打开手机 WhatsApp → 已关联的设备 → 扫描此二维码',
          updatedAt: Date.now(),
        });
      }
      if (update.connection === 'open') {
        this.botId = sock.user?.id || 'whatsapp-baileys';
        this.botName = sock.user?.name || 'WhatsApp (Baileys)';
        this.setQr({ status: 'confirmed', message: 'WhatsApp 已连接', updatedAt: Date.now() });
        this.setState('connected');
      } else if (update.connection === 'close' && !signal.aborted) {
        this.setState('disconnected', 'WhatsApp 连接已关闭');
      }
    });

    sock.ev.on('messages.upsert', async (upsert: any) => {
      for (const m of upsert.messages ?? []) {
        if (!m.message || m.key?.fromMe) continue;
        const jid = String(m.key?.remoteJid || '');
        const text =
          m.message.conversation ||
          m.message.extendedTextMessage?.text ||
          m.message.imageMessage?.caption ||
          '';
        if (!jid || !text.trim()) continue;
        const isGroup = jid.endsWith('@g.us');
        const senderId = String(m.key?.participant || jid);

        await this.emitInbound({
          platform: 'whatsapp',
          messageId: String(m.key?.id || `wa-${Date.now()}`),
          chatId: jid,
          chatType: isGroup ? 'group' : 'dm',
          senderId,
          senderName: m.pushName,
          text: text.trim(),
          mentionedBot: !isGroup,
          timestamp: m.messageTimestamp ? Number(m.messageTimestamp) * 1000 : Date.now(),
        });
      }
    });
  }

  async sendMessage(message: OutboundMessage): Promise<SentMessageHandle> {
    const cfg = this.getConfig();

    if (cfg.mode === 'baileys') {
      if (!this.baileysSock) {
        throw new Error('WhatsApp Baileys 尚未连接');
      }
      const res = await this.baileysSock.sendMessage(message.chatId, { text: message.text });
      this.recordOutbound();
      return { messageId: res?.key?.id };
    }

    // Official WhatsApp Cloud API
    const version = cfg.apiVersion || 'v21.0';
    const url = `https://graph.facebook.com/${encodeURIComponent(version)}/${encodeURIComponent(cfg.phoneNumberId)}/messages`;

    let payload: Record<string, unknown>;
    if (message.buttons && message.buttons.length > 0) {
      payload = {
        messaging_product: 'whatsapp',
        to: message.chatId,
        type: 'interactive',
        interactive: {
          type: 'button',
          body: { text: message.text.slice(0, 1024) },
          action: {
            buttons: message.buttons.slice(0, 3).map((b) => ({
              type: 'reply',
              reply: { id: b.id, title: b.label.slice(0, 20) },
            })),
          },
        },
      };
    } else {
      payload = {
        messaging_product: 'whatsapp',
        to: message.chatId,
        type: 'text',
        text: { body: message.text },
      };
    }

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${cfg.accessToken}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(`WhatsApp Cloud API 发送失败 (${res.status}): ${await res.text()}`);
    }
    const data = (await res.json()) as { messages?: Array<{ id?: string }> };
    this.recordOutbound();
    return { messageId: data.messages?.[0]?.id };
  }

  async handleWebhook(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const cfg = this.getConfig();
    const url = new URL(req.url ?? '/', 'http://127.0.0.1');

    if ((req.method ?? 'GET').toUpperCase() === 'GET') {
      const mode = url.searchParams.get('hub.mode');
      const token = url.searchParams.get('hub.verify_token') || '';
      const challenge = url.searchParams.get('hub.challenge') || '';
      if (mode === 'subscribe' && cfg.verifyToken && safeStringEqual(token, cfg.verifyToken)) {
        res.writeHead(200, { 'content-type': 'text/plain' });
        res.end(challenge);
        return;
      }
      res.writeHead(403);
      res.end('invalid verify token');
      return;
    }

    const rawBody = await readHttpBody(req);
    if (cfg.appSecret) {
      const sig = String(req.headers['x-hub-signature-256'] || '');
      if (!verifyHmacSha256(rawBody, cfg.appSecret, sig)) {
        res.writeHead(403);
        res.end('invalid signature');
        return;
      }
    }

    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));

    const body = JSON.parse(rawBody.toString('utf8')) as any;
    for (const entry of body.entry ?? []) {
      for (const change of entry.changes ?? []) {
        const value = change.value;
        const contacts = new Map<string, string>(
          (value?.contacts ?? []).map((c: any) => [String(c.wa_id), String(c.profile?.name || '')]),
        );

        for (const msg of value?.messages ?? []) {
          const from = String(msg.from || '');
          if (!from) continue;

          // Interactive button reply (approval)
          if (msg.type === 'interactive' && msg.interactive?.button_reply?.id) {
            const btnId = String(msg.interactive.button_reply.id);
            const match = btnId.match(/^imbot:(approve|reject):([a-z0-9_-]+)$/i);
            if (match) {
              void this.emitApprovalCallback({
                platform: 'whatsapp',
                chatId: from,
                senderId: from,
                approvalId: match[2],
                decision: match[1].toLowerCase() === 'approve' ? 'approved' : 'rejected',
              });
              continue;
            }
          }

          if (msg.type === 'text' && msg.text?.body) {
            void this.emitInbound({
              platform: 'whatsapp',
              messageId: String(msg.id || `wac-${Date.now()}`),
              chatId: from,
              chatType: 'dm',
              senderId: from,
              senderName: contacts.get(from) || undefined,
              text: String(msg.text.body).trim(),
              mentionedBot: true,
              timestamp: msg.timestamp ? Number(msg.timestamp) * 1000 : Date.now(),
            });
          }
        }
      }
    }
  }
}
