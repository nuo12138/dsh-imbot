import type { IncomingMessage, ServerResponse } from 'node:http';
import type {
  MediaAttachment,
  MediaKind,
  OutboundMessage,
  SentMessageHandle,
  TelegramChannelConfig,
} from '../shared/types.js';
import { downloadMediaToFile, resolveOutboundMedia } from '../core/media.js';
import { backoffMs, markdownToTelegramHtml, readHttpBody, safeStringEqual, sleep } from '../core/utils.js';
import { BaseChannelAdapter } from './base.js';

class TelegramApiError extends Error {
  constructor(
    message: string,
    readonly errorCode?: number,
    readonly retryAfterSec?: number,
  ) {
    super(message);
    this.name = 'TelegramApiError';
  }
}

function formatNetworkError(err: unknown): string {
  if (!(err instanceof Error)) return String(err);
  const parts: string[] = [err.message || err.name || 'Error'];
  const cause = (err as Error & { cause?: unknown }).cause;
  if (cause && typeof cause === 'object') {
    const c = cause as { code?: string; message?: string; errors?: unknown[] };
    if (Array.isArray(c.errors) && c.errors.length > 0) {
      const sub = c.errors
        .map((e) => {
          const item = e as { code?: string; message?: string };
          return item.code || item.message || String(e);
        })
        .filter(Boolean)
        .slice(0, 2)
        .join(', ');
      if (sub) parts.push(`(${sub})`);
    } else {
      const detail = [c.code, c.message].filter(Boolean).join(': ');
      if (detail && !err.message.includes(detail)) {
        parts.push(`(${detail})`);
      }
    }
  }
  return parts.join(' ');
}

function isTelegramParseError(err: unknown): boolean {
  if (!(err instanceof TelegramApiError) || err.errorCode !== 400) return false;
  const msg = err.message.toLowerCase();
  return (
    msg.includes("can't parse entities") ||
    msg.includes('parse entities') ||
    msg.includes('unsupported start tag') ||
    msg.includes('unexpected end tag')
  );
}

function isTransientTelegramError(err: unknown): boolean {
  if (err instanceof TelegramApiError) {
    const code = err.errorCode ?? 0;
    if (code === 429 || code >= 500) return true;
    return false;
  }
  const text = formatNetworkError(err).toLowerCase();
  return (
    text.includes('fetch failed') ||
    text.includes('timeout') ||
    text.includes('timed out') ||
    text.includes('econnreset') ||
    text.includes('econnrefused') ||
    text.includes('etimedout') ||
    text.includes('epipe') ||
    text.includes('enotfound') ||
    text.includes('eai_again') ||
    text.includes('ehostunreach') ||
    text.includes('enetunreach') ||
    text.includes('und_err_') ||
    text.includes('other side closed') ||
    text.includes('socket') ||
    text.includes('network')
  );
}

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

  private createRequestSignal(
    parentSignal: AbortSignal | undefined,
    timeoutMs: number,
  ): { signal: AbortSignal; cleanup: () => void; isTimedOut: () => boolean } {
    const controller = new AbortController();
    let timedOut = false;
    const onParentAbort = () => controller.abort(parentSignal?.reason);
    if (parentSignal) {
      if (parentSignal.aborted) {
        controller.abort(parentSignal.reason);
      } else {
        parentSignal.addEventListener('abort', onParentAbort, { once: true });
      }
    }
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort(new Error(`Telegram request timeout after ${timeoutMs}ms`));
    }, timeoutMs);
    timer.unref?.();
    return {
      signal: controller.signal,
      isTimedOut: () => timedOut,
      cleanup: () => {
        clearTimeout(timer);
        if (parentSignal) parentSignal.removeEventListener('abort', onParentAbort);
      },
    };
  }

  private async parseTelegramResponse<T>(method: string, res: Response): Promise<T> {
    const text = await res.text();
    let data:
      | {
          ok?: boolean;
          result?: T;
          description?: string;
          error_code?: number;
          parameters?: { retry_after?: number };
        }
      | undefined;
    try {
      data = text ? (JSON.parse(text) as typeof data) : undefined;
    } catch {
      throw new TelegramApiError(
        `Telegram ${method} HTTP ${res.status}: ${text.slice(0, 160) || res.statusText || 'non-JSON response'}`,
        res.status,
      );
    }
    if (!data?.ok) {
      const code = data?.error_code ?? res.status;
      const retryAfter =
        typeof data?.parameters?.retry_after === 'number' && data.parameters.retry_after > 0
          ? data.parameters.retry_after
          : undefined;
      throw new TelegramApiError(
        `Telegram ${method} failed (${code}): ${data?.description || res.statusText || ''}`.trim(),
        code,
        retryAfter,
      );
    }
    return data.result as T;
  }

  private async callApi<T = any>(
    cfg: TelegramChannelConfig,
    method: string,
    payload?: Record<string, unknown>,
    signal?: AbortSignal,
    options?: { timeoutMs?: number; closeConnection?: boolean; maxRetries?: number },
  ): Promise<T> {
    const timeoutMs = options?.timeoutMs ?? 20_000;
    const maxRetries = options?.maxRetries ?? 2;
    let attempt = 0;

    while (true) {
      const reqSig = this.createRequestSignal(signal, timeoutMs);
      try {
        const headers: Record<string, string> = { 'content-type': 'application/json' };
        // Close long-poll / retried sockets so undici never reuses a proxy-dropped keep-alive connection
        if (options?.closeConnection || attempt > 0) {
          headers.connection = 'close';
        }
        const res = await fetch(this.apiUrl(cfg, method), {
          method: 'POST',
          headers,
          body: JSON.stringify(payload ?? {}),
          signal: reqSig.signal,
        });
        return await this.parseTelegramResponse<T>(method, res);
      } catch (err) {
        if (signal?.aborted) throw err;
        const normalizedErr = reqSig.isTimedOut()
          ? new Error(`Telegram ${method} timed out after ${Math.round(timeoutMs / 1000)}s`)
          : err;
        if (attempt < maxRetries && isTransientTelegramError(normalizedErr)) {
          attempt += 1;
          const delayMs =
            normalizedErr instanceof TelegramApiError && normalizedErr.retryAfterSec
              ? normalizedErr.retryAfterSec * 1000
              : 400 * attempt;
          this.logger.warn(
            `[dsh-imbot:telegram] ${method} transient error (retry ${attempt}/${maxRetries}): ${formatNetworkError(normalizedErr)}`,
          );
          await sleep(delayMs, signal);
          continue;
        }
        throw normalizedErr;
      } finally {
        reqSig.cleanup();
      }
    }
  }

  private async callMultipartApi<T = any>(
    cfg: TelegramChannelConfig,
    method: string,
    form: FormData,
    signal?: AbortSignal,
    options?: { timeoutMs?: number; maxRetries?: number },
  ): Promise<T> {
    const timeoutMs = options?.timeoutMs ?? 60_000;
    const maxRetries = options?.maxRetries ?? 1;
    let attempt = 0;

    while (true) {
      const reqSig = this.createRequestSignal(signal, timeoutMs);
      try {
        const res = await fetch(this.apiUrl(cfg, method), {
          method: 'POST',
          headers: attempt > 0 ? { connection: 'close' } : undefined,
          body: form,
          signal: reqSig.signal,
        });
        return await this.parseTelegramResponse<T>(method, res);
      } catch (err) {
        if (signal?.aborted) throw err;
        const normalizedErr = reqSig.isTimedOut()
          ? new Error(`Telegram ${method} upload timed out after ${Math.round(timeoutMs / 1000)}s`)
          : err;
        if (attempt < maxRetries && isTransientTelegramError(normalizedErr)) {
          attempt += 1;
          await sleep(500 * attempt, signal);
          continue;
        }
        throw normalizedErr;
      } finally {
        reqSig.cleanup();
      }
    }
  }

  protected async onStart(config: TelegramChannelConfig, signal: AbortSignal): Promise<void> {
    if (!config.botToken) {
      throw new Error('Telegram 渠道需要配置 Bot Token');
    }
    const me = await this.callApi<{ id: number; username?: string; first_name?: string }>(config, 'getMe', {}, signal, {
      timeoutMs: 15_000,
      maxRetries: 2,
    });
    this.botId = String(me.id);
    this.botUsername = me.username || '';
    this.botName = me.username ? `@${me.username}` : me.first_name || 'Telegram Bot';

    if (config.mode === 'webhook') {
      this.setState('connected');
      return;
    }

    // Clear any stale webhook before starting long polling to avoid 409 conflicts (bounded 5s timeout)
    await this.callApi(config, 'deleteWebhook', { drop_pending_updates: false }, signal, {
      timeoutMs: 5_000,
      closeConnection: true,
      maxRetries: 0,
    }).catch(() => {});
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
      // Keep long-poll under 20s to avoid 25-30s NAT/proxy idle disconnects, and recover fast (5s) after errors
      const pollTimeoutSec = this.state === 'connected' ? 15 : 5;
      try {
        const updates = await this.callApi<any[]>(
          config,
          'getUpdates',
          {
            offset: offset > 0 ? offset : undefined,
            timeout: pollTimeoutSec,
            allowed_updates: ['message', 'callback_query'],
          },
          signal,
          {
            timeoutMs: (pollTimeoutSec + 15) * 1000,
            closeConnection: true,
            maxRetries: 0,
          },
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
        const rawMsg = formatNetworkError(err);
        const isConflict = err instanceof TelegramApiError ? err.errorCode === 409 : rawMsg.includes('(409)');
        const transient = !isConflict && isTransientTelegramError(err);
        const msg = isConflict
          ? '409 冲突：该 Bot Token 正被其他程序/设备（如 OpenClaw 或旧进程）同时轮询，请停掉另一处或用 @BotFather 新建专用 Bot。'
          : rawMsg;

        // Absorb isolated proxy/NAT disconnects silently for the first 2 retries; surface real outages at >=3 or fatal errors
        if (transient && attempt <= 2) {
          this.logger.debug?.(`[dsh-imbot:telegram] Transient polling hiccup #${attempt}, retrying: ${msg}`);
          await sleep(attempt === 1 ? 400 : 1200, signal);
          continue;
        }

        this.logger.warn(`[dsh-imbot:telegram] Polling retry #${attempt}: ${msg}`);
        this.setState('error', msg);
        const retryAfterMs =
          err instanceof TelegramApiError && err.retryAfterSec ? err.retryAfterSec * 1000 : undefined;
        await sleep(retryAfterMs ?? backoffMs(attempt, 1500, 30_000), signal);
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
    await this.callApi(cfg, 'sendChatAction', { chat_id: chatId, action: 'typing' }, undefined, {
      timeoutMs: 8_000,
      maxRetries: 0,
    }).catch(() => {});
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
    options: {
      caption?: string;
      format?: OutboundMessage['format'];
      replyToMessageId?: string;
      replyMarkup?: Record<string, unknown>;
    },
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

    const rawCaption = options.caption || attachment.caption;
    const useHtml = Boolean(rawCaption) && options.format !== 'plain';

    const buildForm = (asHtml: boolean): FormData => {
      const form = new FormData();
      form.append('chat_id', chatId);
      form.append(field, new Blob([Buffer.from(resolved.bytes)], { type: resolved.mimeType }), resolved.filename);
      if (rawCaption) {
        const clipped = rawCaption.slice(0, 1024);
        if (asHtml) {
          form.append('caption', markdownToTelegramHtml(clipped));
          form.append('parse_mode', 'HTML');
        } else {
          form.append('caption', clipped);
        }
      }
      if (options.replyToMessageId) form.append('reply_to_message_id', options.replyToMessageId);
      if (options.replyMarkup) form.append('reply_markup', JSON.stringify(options.replyMarkup));
      return form;
    };

    let sent: { message_id: number };
    try {
      sent = await this.callMultipartApi<{ message_id: number }>(cfg, method, buildForm(useHtml));
    } catch (err) {
      if (useHtml && isTelegramParseError(err)) {
        sent = await this.callMultipartApi<{ message_id: number }>(cfg, method, buildForm(false));
      } else {
        throw err;
      }
    }
    return sent?.message_id ? String(sent.message_id) : undefined;
  }

  async sendMessage(message: OutboundMessage): Promise<SentMessageHandle> {
    const cfg = this.getConfig();
    const attachments = message.attachments ?? [];
    const markup = this.buildReplyMarkup(message.buttons);
    const useHtml = message.format !== 'plain';
    let lastMsgId: string | undefined;

    // Single attachment + short caption -> send together cleanly in one message
    if (attachments.length === 1 && message.text.trim().length <= 1000) {
      lastMsgId = await this.sendSingleMedia(cfg, message.chatId, attachments[0], {
        caption: message.text.trim() || undefined,
        format: message.format,
        replyToMessageId: message.replyToMessageId,
        replyMarkup: markup,
      });
      this.recordOutbound();
      return { messageId: lastMsgId };
    }

    if (message.text.trim()) {
      const payload: Record<string, unknown> = {
        chat_id: message.chatId,
        text: useHtml ? markdownToTelegramHtml(message.text) : message.text,
        ...(useHtml ? { parse_mode: 'HTML' } : {}),
        ...(message.replyToMessageId ? { reply_to_message_id: Number(message.replyToMessageId) } : {}),
        ...(markup ? { reply_markup: markup } : {}),
      };
      let sent: { message_id: number };
      try {
        sent = await this.callApi<{ message_id: number }>(cfg, 'sendMessage', payload);
      } catch (err) {
        if (payload.parse_mode && isTelegramParseError(err)) {
          // Graceful fallback to plain text if Telegram rejects any HTML entity
          delete payload.parse_mode;
          payload.text = message.text;
          try {
            sent = await this.callApi<{ message_id: number }>(cfg, 'sendMessage', payload);
          } catch (plainErr) {
            if (payload.reply_to_message_id) {
              delete payload.reply_to_message_id;
              sent = await this.callApi<{ message_id: number }>(cfg, 'sendMessage', payload);
            } else {
              throw plainErr;
            }
          }
        } else if (payload.reply_to_message_id) {
          // Retry without reply_to_message_id if original message was deleted/unreplyable
          delete payload.reply_to_message_id;
          try {
            sent = await this.callApi<{ message_id: number }>(cfg, 'sendMessage', payload);
          } catch (retryErr) {
            if (payload.parse_mode && isTelegramParseError(retryErr)) {
              delete payload.parse_mode;
              payload.text = message.text;
              sent = await this.callApi<{ message_id: number }>(cfg, 'sendMessage', payload);
            } else {
              throw retryErr;
            }
          }
        } else {
          throw err;
        }
      }
      lastMsgId = String(sent.message_id);
    }

    for (let i = 0; i < attachments.length; i++) {
      lastMsgId = await this.sendSingleMedia(cfg, message.chatId, attachments[i], {
        format: message.format,
        replyToMessageId: i === 0 && !message.text.trim() ? message.replyToMessageId : undefined,
      });
    }

    this.recordOutbound();
    return { messageId: lastMsgId };
  }

  async editMessage(handle: SentMessageHandle, message: OutboundMessage): Promise<void> {
    if (!handle.messageId) return;
    const cfg = this.getConfig();
    const useHtml = message.format !== 'plain';
    const payload: Record<string, unknown> = {
      chat_id: message.chatId,
      message_id: Number(handle.messageId),
      text: useHtml ? markdownToTelegramHtml(message.text) : message.text,
      ...(useHtml ? { parse_mode: 'HTML' } : {}),
    };
    try {
      await this.callApi(cfg, 'editMessageText', payload);
    } catch (err) {
      if (String(err).includes('message is not modified')) return;
      if (payload.parse_mode && isTelegramParseError(err)) {
        delete payload.parse_mode;
        payload.text = message.text;
        try {
          await this.callApi(cfg, 'editMessageText', payload);
          return;
        } catch (plainErr) {
          if (String(plainErr).includes('message is not modified')) return;
          throw plainErr;
        }
      }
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
