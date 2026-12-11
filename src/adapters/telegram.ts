import type { IncomingMessage, ServerResponse } from 'node:http';
import type {
  MediaAttachment,
  MediaKind,
  OutboundMessage,
  SentMessageHandle,
  TelegramChannelConfig,
} from '../shared/types.js';
import { downloadMediaToFile, resolveOutboundMedia } from '../core/media.js';
import { backoffMs, readHttpBody, safeStringEqual, sleep } from '../core/utils.js';
import { BaseChannelAdapter } from './base.js';

/**
 * Telegram Adapter with full text + multimedia (photo / voice / audio / document / video) support:
 * - Pure-JS Bot API client (Long Polling OR Webhook)
 * - Inbound `getFile` download for photos, voice notes, audio, documents, and videos
 * - Outbound multipart `sendPhoto`, `sendVoice`, `sendAudio`, `sendDocument`, `sendVideo`
 * - Streaming edits via `editMessageText` & Inline Keyboard approval buttons
 */
export class TelegramAdapter extends BaseChannelAdapter<TelegramChannelConfig> {
  readonly platform = 'telegram' as const;
  private botUsername = '';

  get webhookPath(): string {
    return '/api/imbot/webhook/telegram';
  }

  private apiBase(cfg: TelegramChannelConfig): string {
    return (cfg.apiBaseUrl || 'https://api.telegram.org').replace(/\/+$/, '');
  }

  private apiUrl(cfg: TelegramChannelConfig, method: string): string {
    return `${this.apiBase(cfg)}/bot${cfg.botToken}/${method}`;
  }

  private async callApi<T = any>(
    cfg: TelegramChannelConfig,
    method: string,
    payload?: Record<string, unknown>,
    signal?: AbortSignal,
  ): Promise<T> {
    const res = await fetch(this.apiUrl(cfg, method), {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload ?? {}),
      signal,
    });
    const data = (await res.json()) as { ok: boolean; result?: T; description?: string; error_code?: number };
    if (!data.ok) {
      throw new Error(`Telegram ${method} failed (${data.error_code ?? res.status}): ${data.description || ''}`);
    }
    return data.result as T;
  }

  private async callMultipartApi<T = any>(
    cfg: TelegramChannelConfig,
    method: string,
    form: FormData,
    signal?: AbortSignal,
  ): Promise<T> {
    const res = await fetch(this.apiUrl(cfg, method), {
      method: 'POST',
      body: form,
      signal,
    });
    const data = (await res.json()) as { ok: boolean; result?: T; description?: string; error_code?: number };
    if (!data.ok) {
      throw new Error(`Telegram ${method} failed (${data.error_code ?? res.status}): ${data.description || ''}`);
    }
    return data.result as T;
  }

  protected async onStart(config: TelegramChannelConfig, signal: AbortSignal): Promise<void> {
    if (!config.botToken) {
      throw new Error('Telegram 渠道需要配置 Bot Token');
    }
    const me = await this.callApi<{ id: number; username?: string; first_name?: string }>(config, 'getMe', {}, signal);
    this.botId = String(me.id);
    this.botUsername = me.username || '';
    this.botName = me.username ? `@${me.username}` : me.first_name || 'Telegram Bot';

    if (config.mode === 'webhook') {
      this.setState('connected');
      return;
    }

    // Clear any stale webhook before starting long polling to avoid 409 conflicts (bounded 5s timeout)
    await this.callApi(config, 'deleteWebhook', { drop_pending_updates: false }, AbortSignal.timeout(5000)).catch(
      () => {},
    );
    this.setState('connected');
    void this.runPollingLoop(config, signal);
  }

  protected async onStop(): Promise<void> {
    // Polling loop stops automatically via AbortSignal
  }

  private async runPollingLoop(config: TelegramChannelConfig, signal: AbortSignal): Promise<void> {
    let offset = Number(this.store.getCursor('telegram:offset') || '0');
    let attempt = 0;

    while (!signal.aborted) {
      try {
        const updates = await this.callApi<any[]>(
          config,
          'getUpdates',
          {
            offset: offset > 0 ? offset : undefined,
            timeout: 30,
            allowed_updates: ['message', 'callback_query'],
          },
          signal,
        );
        attempt = 0;
        if (this.state !== 'connected') this.setState('connected');

        for (const update of updates) {
          if (typeof update.update_id === 'number' && update.update_id >= offset) {
            offset = update.update_id + 1;
            await this.store.setCursor('telegram:offset', String(offset));
          }
          await this.handleUpdate(config, update);
        }
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const rawMsg = err instanceof Error ? err.message : String(err);
        const msg = rawMsg.includes('(409)')
          ? '409 冲突：该 Bot Token 正被其他程序/设备（如 OpenClaw 或旧进程）同时轮询，请停掉另一处或用 @BotFather 新建专用 Bot。'
          : rawMsg;
        this.logger.warn(`[dsh-imbot:telegram] Polling retry #${attempt}: ${msg}`);
        this.setState('error', msg);
        await sleep(backoffMs(attempt, 1500, 30_000), signal);
      }
    }
  }

  private async downloadTelegramFile(
    config: TelegramChannelConfig,
    fileId: string,
    kind: MediaKind,
    filename?: string,
    durationSec?: number,
  ): Promise<MediaAttachment> {
    const fileInfo = await this.callApi<{ file_path?: string; file_size?: number }>(config, 'getFile', {
      file_id: fileId,
    });
    if (!fileInfo.file_path) {
      throw new Error(`Telegram getFile did not return file_path for ${fileId}`);
    }
    const downloadUrl = `${this.apiBase(config)}/file/bot${config.botToken}/${fileInfo.file_path}`;
    const resolvedName = filename || fileInfo.file_path.split('/').pop() || `tg_${kind}_${Date.now()}`;
    const att = await downloadMediaToFile({
      url: downloadUrl,
      dataDir: this.store.dataDir,
      platform: 'telegram',
      kind,
      filename: resolvedName,
    });
    if (durationSec) att.durationSec = durationSec;
    return att;
  }

  private async extractInboundAttachments(
    config: TelegramChannelConfig,
    msg: any,
  ): Promise<MediaAttachment[]> {
    const attachments: MediaAttachment[] = [];

    try {
      if (Array.isArray(msg.photo) && msg.photo.length > 0) {
        // Pick highest resolution photo
        const best = msg.photo[msg.photo.length - 1];
        if (best?.file_id) {
          attachments.push(
            await this.downloadTelegramFile(config, String(best.file_id), 'image', `tg_photo_${msg.message_id}.jpg`),
          );
        }
      }
      if (msg.voice?.file_id) {
        attachments.push(
          await this.downloadTelegramFile(
            config,
            String(msg.voice.file_id),
            'voice',
            `tg_voice_${msg.message_id}.ogg`,
            msg.voice.duration ? Number(msg.voice.duration) : undefined,
          ),
        );
      }
      if (msg.audio?.file_id) {
        attachments.push(
          await this.downloadTelegramFile(
            config,
            String(msg.audio.file_id),
            'audio',
            msg.audio.file_name ? String(msg.audio.file_name) : `tg_audio_${msg.message_id}.mp3`,
            msg.audio.duration ? Number(msg.audio.duration) : undefined,
          ),
        );
      }
      if (msg.document?.file_id) {
        const mime = String(msg.document.mime_type || '');
        const kind: MediaKind = mime.startsWith('image/') ? 'image' : mime.startsWith('audio/') ? 'audio' : 'file';
        attachments.push(
          await this.downloadTelegramFile(
            config,
            String(msg.document.file_id),
            kind,
            msg.document.file_name ? String(msg.document.file_name) : `tg_doc_${msg.message_id}`,
          ),
        );
      }
      if (msg.video?.file_id) {
        attachments.push(
          await this.downloadTelegramFile(
            config,
            String(msg.video.file_id),
            'video',
            msg.video.file_name ? String(msg.video.file_name) : `tg_video_${msg.message_id}.mp4`,
            msg.video.duration ? Number(msg.video.duration) : undefined,
          ),
        );
      }
    } catch (err) {
      this.logger.warn('[dsh-imbot:telegram] Failed to download inbound media:', err);
    }

    return attachments;
  }

  private async handleUpdate(config: TelegramChannelConfig, update: any): Promise<void> {
    // 1. Inline approval button callback
    if (update.callback_query) {
      const cq = update.callback_query;
      const dataStr = String(cq.data || '');
      const match = dataStr.match(/^imbot:(approve|reject):([a-z0-9_-]+)$/i);
      if (match) {
        const decision = match[1].toLowerCase() === 'approve' ? 'approved' : 'rejected';
        const approvalId = match[2];
        const chatId = String(cq.message?.chat?.id || '');
        const senderId = String(cq.from?.id || '');

        const notice = await this.emitApprovalCallback({
          platform: 'telegram',
          chatId,
          senderId,
          approvalId,
          decision,
          callbackId: String(cq.id),
          messageId: cq.message?.message_id ? String(cq.message.message_id) : undefined,
        });

        await this.callApi(config, 'answerCallbackQuery', {
          callback_query_id: cq.id,
          text: notice.slice(0, 180),
        }).catch(() => {});
      }
      return;
    }

    // 2. Ordinary message (text and/or multimedia)
    const msg = update.message;
    if (!msg) return;

    const rawText = String(msg.text || msg.caption || '');
    const attachments = await this.extractInboundAttachments(config, msg);
    if (!rawText.trim() && attachments.length === 0) return;

    const chatType = msg.chat?.type === 'private' ? 'dm' : 'group';
    const chatId = String(msg.chat?.id || '');
    const senderId = String(msg.from?.id || '');

    const mentionToken = this.botUsername ? `@${this.botUsername}` : '';
    const isReplyToBot = Boolean(
      msg.reply_to_message?.from?.id && String(msg.reply_to_message.from.id) === this.botId,
    );
    const mentionedBot =
      chatType === 'dm' ||
      isReplyToBot ||
      (mentionToken !== '' && rawText.toLowerCase().includes(mentionToken.toLowerCase()));

    const text = mentionToken
      ? rawText.replace(new RegExp(mentionToken, 'ig'), '').trim()
      : rawText.trim();
    if (!text && attachments.length === 0) return;

    const senderName = [msg.from?.first_name, msg.from?.last_name].filter(Boolean).join(' ') || msg.from?.username;

    await this.emitInbound({
      platform: 'telegram',
      messageId: String(msg.message_id),
      chatId,
      chatType,
      senderId,
      senderName,
      text,
      attachments: attachments.length > 0 ? attachments : undefined,
      mentionedBot,
      timestamp: msg.date ? Number(msg.date) * 1000 : Date.now(),
    });
  }

  async sendTyping(chatId: string): Promise<void> {
    const cfg = this.getConfig();
    if (!cfg.botToken) return;
    await this.callApi(cfg, 'sendChatAction', { chat_id: chatId, action: 'typing' }).catch(() => {});
  }

  private buildReplyMarkup(buttons?: OutboundMessage['buttons']): Record<string, unknown> | undefined {
    if (!buttons || buttons.length === 0) return undefined;
    return {
      inline_keyboard: [
        buttons.map((b) => ({
          text: b.label,
          callback_data: b.id,
        })),
      ],
    };
  }

  private async sendSingleMedia(
    cfg: TelegramChannelConfig,
    chatId: string,
    attachment: MediaAttachment,
    options: { caption?: string; replyToMessageId?: string; replyMarkup?: Record<string, unknown> },
  ): Promise<string | undefined> {
    const resolved = await resolveOutboundMedia(attachment);
    const methodAndField: Record<MediaKind, { method: string; field: string }> = {
      image: { method: 'sendPhoto', field: 'photo' },
      voice: { method: 'sendVoice', field: 'voice' },
      audio: { method: 'sendAudio', field: 'audio' },
      video: { method: 'sendVideo', field: 'video' },
      file: { method: 'sendDocument', field: 'document' },
    };
    const { method, field } = methodAndField[resolved.kind] ?? methodAndField.file;

    const form = new FormData();
    form.append('chat_id', chatId);
    form.append(field, new Blob([Buffer.from(resolved.bytes)], { type: resolved.mimeType }), resolved.filename);
    const caption = options.caption || attachment.caption;
    if (caption) form.append('caption', caption.slice(0, 1024));
    if (options.replyToMessageId) form.append('reply_to_message_id', options.replyToMessageId);
    if (options.replyMarkup) form.append('reply_markup', JSON.stringify(options.replyMarkup));

    const sent = await this.callMultipartApi<{ message_id: number }>(cfg, method, form);
    return sent?.message_id ? String(sent.message_id) : undefined;
  }

  async sendMessage(message: OutboundMessage): Promise<SentMessageHandle> {
    const cfg = this.getConfig();
    const attachments = message.attachments ?? [];
    const markup = this.buildReplyMarkup(message.buttons);
    let lastMsgId: string | undefined;

    // Single attachment + short caption -> send together cleanly in one message
    if (attachments.length === 1 && message.text.trim().length <= 1000) {
      lastMsgId = await this.sendSingleMedia(cfg, message.chatId, attachments[0], {
        caption: message.text.trim() || undefined,
        replyToMessageId: message.replyToMessageId,
        replyMarkup: markup,
      });
      this.recordOutbound();
      return { messageId: lastMsgId };
    }

    if (message.text.trim()) {
      const payload: Record<string, unknown> = {
        chat_id: message.chatId,
        text: message.text,
        ...(message.replyToMessageId ? { reply_to_message_id: Number(message.replyToMessageId) } : {}),
        ...(markup ? { reply_markup: markup } : {}),
      };
      let sent: { message_id: number };
      try {
        sent = await this.callApi<{ message_id: number }>(cfg, 'sendMessage', payload);
      } catch (err) {
        // Retry without reply_to_message_id if original message was deleted/unreplyable
        if (payload.reply_to_message_id) {
          delete payload.reply_to_message_id;
          sent = await this.callApi<{ message_id: number }>(cfg, 'sendMessage', payload);
        } else {
          throw err;
        }
      }
      lastMsgId = String(sent.message_id);
    }

    for (let i = 0; i < attachments.length; i++) {
      lastMsgId = await this.sendSingleMedia(cfg, message.chatId, attachments[i], {
        replyToMessageId: i === 0 && !message.text.trim() ? message.replyToMessageId : undefined,
      });
    }

    this.recordOutbound();
    return { messageId: lastMsgId };
  }

  async editMessage(handle: SentMessageHandle, message: OutboundMessage): Promise<void> {
    if (!handle.messageId) return;
    const cfg = this.getConfig();
    try {
      await this.callApi(cfg, 'editMessageText', {
        chat_id: message.chatId,
        message_id: Number(handle.messageId),
        text: message.text,
      });
    } catch (err) {
      if (String(err).includes('message is not modified')) return;
      throw err;
    }
  }

  async handleWebhook(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const cfg = this.getConfig();
    if (cfg.webhookSecret) {
      const header = String(req.headers['x-telegram-bot-api-secret-token'] || '');
      if (!safeStringEqual(header, cfg.webhookSecret)) {
        res.writeHead(403);
        res.end('invalid secret token');
        return;
      }
    }
    const body = JSON.parse((await readHttpBody(req)).toString('utf8'));
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));
    void this.handleUpdate(cfg, body);
  }
}
