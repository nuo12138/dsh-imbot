import { randomBytes } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type {
  MediaAttachment,
  MediaKind,
  OutboundMessage,
  QrLoginState,
  SentMessageHandle,
  WeChatChannelConfig,
} from '../shared/types.js';
import {
  aes128EcbDecrypt,
  aes128EcbEncrypt,
  detectMimeType,
  downloadMediaToFile,
  md5Hex,
  parseAes128Key,
  resolveOutboundMedia,
  saveMediaFile,
} from '../core/media.js';
import {
  backoffMs,
  extractXmlTag,
  generateQrDataUrl,
  readHttpBody,
  safeStringEqual,
  sleep,
  wxAesDecrypt,
  wxSignature,
} from '../core/utils.js';
import { BaseChannelAdapter } from './base.js';

interface ILinkCdnMedia {
  encrypt_query_param?: string;
  aes_key?: string;
  encrypt_type?: number;
  full_url?: string;
}

interface ILinkMessageItem {
  type?: number;
  text_item?: { text?: string };
  image_item?: {
    media?: ILinkCdnMedia;
    aeskey?: string;
    url?: string;
    mid_size?: number;
  };
  voice_item?: {
    media?: ILinkCdnMedia;
    encode_type?: number;
    playtime?: number;
    text?: string;
  };
  file_item?: {
    media?: ILinkCdnMedia;
    file_name?: string;
    md5?: string;
    len?: string | number;
  };
  video_item?: {
    media?: ILinkCdnMedia;
    video_size?: number;
    play_length?: number;
  };
}

interface ILinkMessage {
  message_id?: string;
  msg_id?: string;
  message_type?: number;
  from_user_id?: string;
  from_user_name?: string;
  to_user_id?: string;
  group_id?: string;
  context_token?: string;
  create_time?: number;
  item_list?: ILinkMessageItem[];
  text?: string;
}

/**
 * WeChat Adapter supporting full text + multimedia (image / voice / file / video):
 * 1) `ilink` mode: Official Personal WeChat iLink/ClawBot HTTP Long Polling + QR login + AES-128-ECB CDN media.
 * 2) `webhook` mode: WeChat Official Account / Customer Service HTTP Callback + Temporary Media API.
 */
export class WeChatAdapter extends BaseChannelAdapter<WeChatChannelConfig> {
  readonly platform = 'wechat' as const;

  private readonly contextTokens = new Map<string, string>();
  private qrPollAbort: AbortController | null = null;
  private oaAccessToken = '';
  private oaAccessTokenExp = 0;

  get webhookPath(): string {
    return '/api/imbot/webhook/wechat';
  }

  private randomUinHeader(): string {
    const n = randomBytes(4).readUInt32BE(0);
    return Buffer.from(String(n), 'utf8').toString('base64');
  }

  private ilinkHeaders(botToken: string): Record<string, string> {
    return {
      'content-type': 'application/json',
      AuthorizationType: 'ilink_bot_token',
      Authorization: `Bearer ${botToken}`,
      'X-WECHAT-UIN': this.randomUinHeader(),
    };
  }

  private ilinkBaseUrl(cfg: WeChatChannelConfig): string {
    return (cfg.ilinkBaseUrl || 'https://ilinkai.weixin.qq.com').replace(/\/+$/, '');
  }

  private ilinkCdnBaseUrl(cfg: WeChatChannelConfig): string {
    return (cfg.ilinkCdnBaseUrl || 'https://novac2c.cdn.weixin.qq.com/c2c').replace(/\/+$/, '');
  }

  private contextTokenKey(chatId: string): string {
    return `wechat:context_token:${chatId}`;
  }

  private resolveContextToken(chatId: string, meta?: Record<string, unknown>): string {
    const fromMeta = typeof meta?.contextToken === 'string' ? meta.contextToken : '';
    if (fromMeta) return fromMeta;
    const cached = this.contextTokens.get(chatId);
    if (cached) return cached;
    const persisted = this.store.getCursor(this.contextTokenKey(chatId)) || '';
    if (persisted) {
      this.contextTokens.set(chatId, persisted);
    }
    return persisted;
  }

  protected async onStart(config: WeChatChannelConfig, signal: AbortSignal): Promise<void> {
    if (config.mode === 'webhook') {
      if (!config.webhookToken) {
        throw new Error('微信 Webhook 模式需要配置 webhookToken');
      }
      this.botId = config.appId || 'wechat-webhook';
      this.botName = 'WeChat Webhook';
      this.setState('connected');
      return;
    }

    if (!config.botToken) {
      this.setState('qr_required');
      this.setQr({
        status: 'idle',
        message: '请点击「生成微信扫码二维码」完成 iLink 登录绑定。',
        updatedAt: Date.now(),
      });
      return;
    }

    this.botId = config.botAccountId || 'wechat-ilink';
    this.botName = 'WeChat (iLink)';
    this.setState('connected');
    void this.runIlinkPollLoop(config, signal);
  }

  protected async onStop(): Promise<void> {
    if (this.qrPollAbort) {
      this.qrPollAbort.abort();
      this.qrPollAbort = null;
    }
  }

  async startQrLogin(): Promise<QrLoginState> {
    const cfg = this.getConfig();
    if (cfg.mode !== 'ilink') {
      throw new Error('扫码登录仅适用于微信 iLink 模式');
    }
    if (this.qrPollAbort) {
      this.qrPollAbort.abort();
    }
    this.qrPollAbort = new AbortController();
    const signal = this.qrPollAbort.signal;
    const baseUrl = this.ilinkBaseUrl(cfg);

    const res = await fetch(`${baseUrl}/ilink/bot/get_bot_qrcode?bot_type=3`, {
      method: 'GET',
      headers: { 'X-WECHAT-UIN': this.randomUinHeader() },
      signal,
    });
    if (!res.ok) {
      throw new Error(`获取微信二维码失败 (${res.status}): ${await res.text()}`);
    }
    const data = (await res.json()) as {
      qrcode?: string;
      qrcode_img_content?: string;
      errmsg?: string;
    };
    if (!data.qrcode || !data.qrcode_img_content) {
      throw new Error(`微信返回异常：${data.errmsg || JSON.stringify(data)}`);
    }

    const qrDataUrl = await generateQrDataUrl(data.qrcode_img_content);
    const state: QrLoginState = {
      status: 'waiting',
      qrText: data.qrcode_img_content,
      qrDataUrl,
      message: '请使用微信扫描二维码并确认登录',
      updatedAt: Date.now(),
    };
    this.setQr(state);

    void this.pollIlinkQrStatus(baseUrl, data.qrcode, signal);
    return state;
  }

  private async pollIlinkQrStatus(baseUrl: string, qrcode: string, signal: AbortSignal): Promise<void> {
    const deadline = Date.now() + 5 * 60_000;
    while (!signal.aborted && Date.now() < deadline) {
      try {
        const res = await fetch(
          `${baseUrl}/ilink/bot/get_qrcode_status?qrcode=${encodeURIComponent(qrcode)}`,
          {
            method: 'GET',
            headers: { 'X-WECHAT-UIN': this.randomUinHeader() },
            signal,
          },
        );
        if (res.ok) {
          const data = (await res.json()) as {
            status?: string;
            bot_token?: string;
            ilink_bot_id?: string;
            account_id?: string;
            baseurl?: string;
          };
          if (data.status === 'scaned' || data.status === 'scanned') {
            this.setQr({
              ...this.qr,
              status: 'scanned',
              message: '已扫码，请在微信客户端点击确认登录',
              updatedAt: Date.now(),
            });
          } else if (data.status === 'confirmed' && data.bot_token) {
            this.setQr({
              status: 'confirmed',
              message: '微信登录成功，正在启动长轮询…',
              updatedAt: Date.now(),
            });
            await this.store.updateChannelConfig('wechat', {
              enabled: true,
              mode: 'ilink',
              botToken: data.bot_token,
              botAccountId: data.ilink_bot_id || data.account_id || '',
              ...(data.baseurl ? { ilinkBaseUrl: data.baseurl } : {}),
            });
            await this.start();
            return;
          } else if (data.status === 'expired') {
            this.setQr({ status: 'expired', message: '二维码已过期，请重新生成', updatedAt: Date.now() });
            return;
          }
        }
      } catch (err) {
        if (signal.aborted) return;
        this.logger.warn('[dsh-imbot:wechat] QR status poll error:', err);
      }
      await sleep(2000, signal);
    }
    if (!signal.aborted) {
      this.setQr({ status: 'expired', message: '二维码已超时，请重新生成', updatedAt: Date.now() });
    }
  }

  private async runIlinkPollLoop(config: WeChatChannelConfig, signal: AbortSignal): Promise<void> {
    const baseUrl = this.ilinkBaseUrl(config);
    let cursor = this.store.getCursor('wechat:ilink_buf') || '';
    let attempt = 0;

    while (!signal.aborted) {
      try {
        const res = await fetch(`${baseUrl}/ilink/bot/getupdates`, {
          method: 'POST',
          headers: this.ilinkHeaders(config.botToken),
          body: JSON.stringify({
            get_updates_buf: cursor,
            base_info: { channel_version: '1.0.0' },
          }),
          signal,
        });

        if (res.status === 401 || res.status === 403) {
          this.setState('qr_required', '微信 iLink Token 已失效，请重新扫码登录');
          return;
        }
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${await res.text()}`);
        }

        const data = (await res.json()) as {
          ret?: number;
          errcode?: number;
          errmsg?: string;
          get_updates_buf?: string;
          msgs?: ILinkMessage[];
        };

        if (data.errcode && data.errcode !== 0) {
          if (data.errcode === -14) {
            this.setState('qr_required', '微信会话已过期，请重新扫码');
            return;
          }
          throw new Error(`iLink error ${data.errcode}: ${data.errmsg || ''}`);
        }

        attempt = 0;
        if (this.state !== 'connected') this.setState('connected');

        if (typeof data.get_updates_buf === 'string' && data.get_updates_buf !== cursor) {
          cursor = data.get_updates_buf;
          await this.store.setCursor('wechat:ilink_buf', cursor);
        }

        for (const raw of data.msgs ?? []) {
          await this.handleIlinkMessage(config, raw);
        }
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(`[dsh-imbot:wechat] iLink poll retry #${attempt}: ${msg}`);
        this.setState('error', msg);
        await sleep(backoffMs(attempt, 1500, 30_000), signal);
      }
    }
  }

  /** Download and AES-128-ECB decrypt an inbound WeChat iLink CDN media object. */
  private async downloadIlinkMedia(params: {
    cfg: WeChatChannelConfig;
    media?: ILinkCdnMedia;
    fallbackAesKey?: string;
    fallbackUrl?: string;
    kind: MediaKind;
    filename?: string;
  }): Promise<MediaAttachment | undefined> {
    const { cfg, media, fallbackAesKey, fallbackUrl, kind, filename } = params;
    const downloadUrl =
      media?.full_url ||
      (media?.encrypt_query_param
        ? `${this.ilinkCdnBaseUrl(cfg)}/download?encrypted_query_param=${encodeURIComponent(media.encrypt_query_param)}`
        : fallbackUrl);
    if (!downloadUrl) return undefined;

    const res = await fetch(downloadUrl);
    if (!res.ok) {
      throw new Error(`微信 CDN 下载失败 (${res.status})`);
    }
    let bytes: Uint8Array = new Uint8Array(await res.arrayBuffer());
    const aesKeyRaw = fallbackAesKey || media?.aes_key;
    if (aesKeyRaw) {
      const key = parseAes128Key(aesKeyRaw);
      bytes = new Uint8Array(aes128EcbDecrypt(bytes, key));
    }

    const mimeType = detectMimeType(bytes, filename);
    const saved = await saveMediaFile({
      dataDir: this.store.dataDir,
      platform: 'wechat',
      bytes,
      filename,
      mimeType,
      kind,
    });
    return {
      kind,
      filename: saved.filename,
      mimeType: saved.mimeType,
      size: saved.size,
      localPath: saved.localPath,
      data: bytes,
    };
  }

  /** Encrypt and upload an outbound attachment to WeChat iLink CDN via `/ilink/bot/getuploadurl`. */
  private async uploadIlinkMedia(
    cfg: WeChatChannelConfig,
    toUserId: string,
    attachment: MediaAttachment,
  ): Promise<{
    kind: MediaKind;
    encryptQueryParam: string;
    aesKeyBase64: string;
    rawSize: number;
    cipherSize: number;
    filename: string;
  }> {
    const resolved = await resolveOutboundMedia(attachment);
    const aesKey = randomBytes(16);
    const filekey = randomBytes(16).toString('hex');
    const encrypted = aes128EcbEncrypt(resolved.bytes, aesKey);
    const rawsize = resolved.bytes.byteLength;
    const filesize = encrypted.byteLength;
    const rawfilemd5 = md5Hex(resolved.bytes);

    const mediaTypeNum =
      resolved.kind === 'image'
        ? 1
        : resolved.kind === 'video'
          ? 2
          : resolved.kind === 'voice' || resolved.kind === 'audio'
            ? 4
            : 3;

    // Step 1: Request pre-signed upload params
    const urlRes = await fetch(`${this.ilinkBaseUrl(cfg)}/ilink/bot/getuploadurl`, {
      method: 'POST',
      headers: this.ilinkHeaders(cfg.botToken),
      body: JSON.stringify({
        filekey,
        media_type: mediaTypeNum,
        to_user_id: toUserId,
        rawsize,
        rawfilemd5,
        filesize,
        aeskey: aesKey.toString('hex'),
        no_need_thumb: true,
        base_info: { channel_version: '1.0.0' },
      }),
    });
    if (!urlRes.ok) {
      throw new Error(`微信 getuploadurl 失败 (${urlRes.status}): ${await urlRes.text()}`);
    }
    const uploadMeta = (await urlRes.json()) as {
      upload_full_url?: string;
      upload_param?: string;
      errcode?: number;
      errmsg?: string;
    };
    if (uploadMeta.errcode && uploadMeta.errcode !== 0) {
      throw new Error(`微信 getuploadurl 错误 (${uploadMeta.errcode}): ${uploadMeta.errmsg || ''}`);
    }

    const uploadUrl =
      uploadMeta.upload_full_url ||
      (uploadMeta.upload_param
        ? `${this.ilinkCdnBaseUrl(cfg)}/upload?encrypted_query_param=${encodeURIComponent(uploadMeta.upload_param)}&filekey=${encodeURIComponent(filekey)}`
        : '');
    if (!uploadUrl) {
      throw new Error('微信 getuploadurl 未返回上传地址');
    }

    // Step 2: Upload AES-128-ECB ciphertext to CDN
    const cdnRes = await fetch(uploadUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/octet-stream' },
      body: new Uint8Array(encrypted),
    });
    if (!cdnRes.ok) {
      throw new Error(`微信 CDN 上传失败 (${cdnRes.status}): ${await cdnRes.text()}`);
    }

    const downloadParam =
      cdnRes.headers.get('x-encrypted-param') ||
      cdnRes.headers.get('x-download-param') ||
      uploadMeta.upload_param ||
      '';
    if (!downloadParam) {
      throw new Error('微信 CDN 上传响应缺少 x-encrypted-param');
    }

    return {
      kind: resolved.kind,
      encryptQueryParam: downloadParam,
      aesKeyBase64: aesKey.toString('base64'),
      rawSize: rawsize,
      cipherSize: filesize,
      filename: resolved.filename,
    };
  }

  private async handleIlinkMessage(cfg: WeChatChannelConfig, raw: ILinkMessage): Promise<void> {
    // Ignore bot's own echoed messages (message_type === 2 is BOT)
    if (raw.message_type === 2) return;
    const senderId = raw.from_user_id || '';
    if (!senderId) return;
    const chatId = raw.group_id || senderId;
    const chatType = raw.group_id ? 'group' : 'dm';
    if (raw.context_token) {
      this.contextTokens.set(chatId, raw.context_token);
      await this.store.setCursor(this.contextTokenKey(chatId), raw.context_token);
    }

    const textParts: string[] = [];
    if (raw.text) textParts.push(raw.text);
    const attachments: MediaAttachment[] = [];

    for (const item of raw.item_list ?? []) {
      try {
        if (item.type === 1 && item.text_item?.text) {
          textParts.push(item.text_item.text);
        } else if (item.type === 2 && item.image_item) {
          const att = await this.downloadIlinkMedia({
            cfg,
            media: item.image_item.media,
            fallbackAesKey: item.image_item.aeskey,
            fallbackUrl: item.image_item.url,
            kind: 'image',
          });
          if (att) attachments.push(att);
        } else if (item.type === 3 && item.voice_item) {
          const transcript = item.voice_item.text?.trim() || undefined;
          const durationSec = item.voice_item.playtime ? Math.round(item.voice_item.playtime / 1000) : undefined;
          let att: MediaAttachment | undefined;
          if (item.voice_item.media?.encrypt_query_param || item.voice_item.media?.full_url) {
            att = await this.downloadIlinkMedia({
              cfg,
              media: item.voice_item.media,
              kind: 'voice',
              filename: `wechat_voice_${Date.now()}.silk`,
            }).catch(() => undefined);
          }
          attachments.push({
            ...(att ?? { kind: 'voice', mimeType: 'audio/silk' }),
            durationSec,
            transcript,
          });
          if (transcript) textParts.push(transcript);
        } else if (item.type === 4 && item.file_item) {
          const att = await this.downloadIlinkMedia({
            cfg,
            media: item.file_item.media,
            kind: 'file',
            filename: item.file_item.file_name || `wechat_file_${Date.now()}.bin`,
          });
          if (att) attachments.push(att);
        } else if (item.type === 5 && item.video_item) {
          const att = await this.downloadIlinkMedia({
            cfg,
            media: item.video_item.media,
            kind: 'video',
            filename: `wechat_video_${Date.now()}.mp4`,
          });
          if (att) attachments.push(att);
        }
      } catch (err) {
        this.logger.warn(`[dsh-imbot:wechat] Failed to process inbound item type=${item.type}:`, err);
      }
    }

    const text = textParts.join('\n').trim();
    if (!text && attachments.length === 0) return;

    await this.emitInbound({
      platform: 'wechat',
      messageId: String(raw.message_id || raw.msg_id || `wx-${Date.now()}`),
      chatId,
      chatType,
      senderId,
      senderName: raw.from_user_name,
      text,
      attachments: attachments.length > 0 ? attachments : undefined,
      mentionedBot: chatType === 'dm',
      timestamp: raw.create_time ? raw.create_time * 1000 : Date.now(),
      meta: { contextToken: raw.context_token },
    });
  }

  async sendTyping(chatId: string, meta?: Record<string, unknown>): Promise<void> {
    const cfg = this.getConfig();
    if (cfg.mode !== 'ilink' || !cfg.botToken) return;
    const contextToken = this.resolveContextToken(chatId, meta);
    if (!contextToken) return;
    await fetch(`${this.ilinkBaseUrl(cfg)}/ilink/bot/sendtyping`, {
      method: 'POST',
      headers: this.ilinkHeaders(cfg.botToken),
      body: JSON.stringify({
        ilink_user_id: chatId,
        context_token: contextToken,
        status: 1,
      }),
    }).catch(() => {});
  }

  private async sendIlinkItem(
    cfg: WeChatChannelConfig,
    toUserId: string,
    contextToken: string,
    item: Record<string, unknown>,
  ): Promise<void> {
    const clientId = `dsh-imbot-${Date.now()}-${randomBytes(4).toString('hex')}`;
    const res = await fetch(`${this.ilinkBaseUrl(cfg)}/ilink/bot/sendmessage`, {
      method: 'POST',
      headers: this.ilinkHeaders(cfg.botToken),
      body: JSON.stringify({
        msg: {
          from_user_id: '',
          to_user_id: toUserId,
          client_id: clientId,
          message_type: 2,
          message_state: 2,
          item_list: [item],
          ...(contextToken ? { context_token: contextToken } : {}),
        },
        base_info: { channel_version: '1.0.3' },
      }),
    });
    const rawBody = await res.text();
    if (!res.ok) {
      throw new Error(`微信 iLink 发送失败 (${res.status}): ${rawBody}`);
    }
    if (rawBody.trim()) {
      try {
        const data = JSON.parse(rawBody) as { ret?: number; errcode?: number; errmsg?: string };
        const code = data.errcode ?? data.ret ?? 0;
        if (code !== 0) {
          throw new Error(`微信 iLink 发送业务失败 (${code}): ${data.errmsg || rawBody}`);
        }
      } catch (err) {
        if (err instanceof Error && err.message.startsWith('微信 iLink 发送业务失败')) {
          throw err;
        }
      }
    }
  }

  async sendMessage(message: OutboundMessage): Promise<SentMessageHandle> {
    const cfg = this.getConfig();
    if (cfg.mode === 'webhook') {
      if (message.text.trim()) {
        await this.sendOfficialAccountKfMessage(cfg, message.chatId, {
          msgtype: 'text',
          text: { content: message.text },
        });
      }
      for (const att of message.attachments ?? []) {
        await this.sendOfficialAccountMedia(cfg, message.chatId, att);
      }
      this.recordOutbound();
      return {};
    }

    if (!cfg.botToken) {
      throw new Error('微信 iLink 尚未登录，请先扫码获取 botToken');
    }
    const contextToken = this.resolveContextToken(message.chatId, message.meta);

    if (message.text.trim()) {
      await this.sendIlinkItem(cfg, message.chatId, contextToken, {
        type: 1,
        text_item: { text: message.text },
      });
    }

    for (const att of message.attachments ?? []) {
      const uploaded = await this.uploadIlinkMedia(cfg, message.chatId, att);
      const mediaRef = {
        encrypt_query_param: uploaded.encryptQueryParam,
        aes_key: uploaded.aesKeyBase64,
        encrypt_type: 1,
      };
      if (uploaded.kind === 'image') {
        await this.sendIlinkItem(cfg, message.chatId, contextToken, {
          type: 2,
          image_item: { media: mediaRef, mid_size: uploaded.cipherSize },
        });
      } else if (uploaded.kind === 'voice' || uploaded.kind === 'audio') {
        await this.sendIlinkItem(cfg, message.chatId, contextToken, {
          type: 3,
          voice_item: { media: mediaRef },
        });
      } else if (uploaded.kind === 'video') {
        await this.sendIlinkItem(cfg, message.chatId, contextToken, {
          type: 5,
          video_item: { media: mediaRef, video_size: uploaded.cipherSize },
        });
      } else {
        await this.sendIlinkItem(cfg, message.chatId, contextToken, {
          type: 4,
          file_item: {
            media: mediaRef,
            file_name: uploaded.filename,
            len: String(uploaded.rawSize),
          },
        });
      }
    }

    this.recordOutbound();
    return {};
  }

  // ── Official Account / Customer Service Webhook Mode ──────────────────────

  private async getOfficialAccountToken(cfg: WeChatChannelConfig): Promise<string> {
    if (this.oaAccessToken && Date.now() < this.oaAccessTokenExp - 60_000) {
      return this.oaAccessToken;
    }
    if (!cfg.appId || !cfg.appSecret) {
      throw new Error('微信公众号模式需要配置 appId 和 appSecret');
    }
    const url = `https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=${encodeURIComponent(cfg.appId)}&secret=${encodeURIComponent(cfg.appSecret)}`;
    const res = await fetch(url);
    const data = (await res.json()) as { access_token?: string; expires_in?: number; errmsg?: string };
    if (!data.access_token) {
      throw new Error(`获取微信 access_token 失败：${data.errmsg || JSON.stringify(data)}`);
    }
    this.oaAccessToken = data.access_token;
    this.oaAccessTokenExp = Date.now() + (data.expires_in ?? 7200) * 1000;
    return this.oaAccessToken;
  }

  private async sendOfficialAccountKfMessage(
    cfg: WeChatChannelConfig,
    openId: string,
    payload: Record<string, unknown>,
  ): Promise<void> {
    const token = await this.getOfficialAccountToken(cfg);
    const res = await fetch(
      `https://api.weixin.qq.com/cgi-bin/message/custom/send?access_token=${encodeURIComponent(token)}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ touser: openId, ...payload }),
      },
    );
    const data = (await res.json()) as { errcode?: number; errmsg?: string };
    if (data.errcode && data.errcode !== 0) {
      throw new Error(`微信客服发送失败 (${data.errcode}): ${data.errmsg || ''}`);
    }
  }

  private async sendOfficialAccountMedia(
    cfg: WeChatChannelConfig,
    openId: string,
    att: MediaAttachment,
  ): Promise<void> {
    const resolved = await resolveOutboundMedia(att);
    const wxType = resolved.kind === 'image' ? 'image' : resolved.kind === 'voice' || resolved.kind === 'audio' ? 'voice' : null;
    if (!wxType) {
      await this.sendOfficialAccountKfMessage(cfg, openId, {
        msgtype: 'text',
        text: { content: `📎 附件文件：${resolved.filename}${att.url ? `\n${att.url}` : ''}` },
      });
      return;
    }

    const token = await this.getOfficialAccountToken(cfg);
    const form = new FormData();
    form.append('media', new Blob([Buffer.from(resolved.bytes)], { type: resolved.mimeType }), resolved.filename);
    const uploadRes = await fetch(
      `https://api.weixin.qq.com/cgi-bin/media/upload?access_token=${encodeURIComponent(token)}&type=${wxType}`,
      { method: 'POST', body: form },
    );
    const uploadData = (await uploadRes.json()) as { media_id?: string; errmsg?: string };
    if (!uploadData.media_id) {
      throw new Error(`微信临时素材上传失败: ${uploadData.errmsg || JSON.stringify(uploadData)}`);
    }

    await this.sendOfficialAccountKfMessage(cfg, openId, {
      msgtype: wxType,
      [wxType]: { media_id: uploadData.media_id },
    });
  }

  async handleWebhook(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const cfg = this.getConfig();
    const url = new URL(req.url ?? '/', 'http://127.0.0.1');
    const signature = url.searchParams.get('signature') || '';
    const msgSignature = url.searchParams.get('msg_signature') || '';
    const timestamp = url.searchParams.get('timestamp') || '';
    const nonce = url.searchParams.get('nonce') || '';
    const echostr = url.searchParams.get('echostr') || '';

    if ((req.method ?? 'GET').toUpperCase() === 'GET') {
      const expected = wxSignature([cfg.webhookToken, timestamp, nonce]);
      if (!cfg.webhookToken || !safeStringEqual(expected, signature)) {
        res.writeHead(403);
        res.end('invalid signature');
        return;
      }
      res.writeHead(200, { 'content-type': 'text/plain' });
      res.end(echostr);
      return;
    }

    const bodyStr = (await readHttpBody(req)).toString('utf8');
    let xml = bodyStr;
    const encrypt = extractXmlTag(bodyStr, 'Encrypt');
    if (encrypt) {
      const expected = wxSignature([cfg.webhookToken, timestamp, nonce, encrypt]);
      if (!cfg.encodingAesKey || !safeStringEqual(expected, msgSignature)) {
        res.writeHead(403);
        res.end('invalid msg_signature');
        return;
      }
      xml = wxAesDecrypt(encrypt, cfg.encodingAesKey).message;
    } else {
      const expected = wxSignature([cfg.webhookToken, timestamp, nonce]);
      if (!cfg.webhookToken || !safeStringEqual(expected, signature)) {
        res.writeHead(403);
        res.end('invalid signature');
        return;
      }
    }

    res.writeHead(200, { 'content-type': 'text/plain' });
    res.end('success');

    const msgType = extractXmlTag(xml, 'MsgType');
    const fromUser = extractXmlTag(xml, 'FromUserName');
    const msgId = extractXmlTag(xml, 'MsgId') || `wxoa-${Date.now()}`;
    if (!fromUser) return;

    void this.processOfficialAccountXml(cfg, msgType, fromUser, msgId, xml).catch((err) => {
      this.logger.warn('[dsh-imbot:wechat] Webhook media processing error:', err);
    });
  }

  private async processOfficialAccountXml(
    cfg: WeChatChannelConfig,
    msgType: string,
    fromUser: string,
    msgId: string,
    xml: string,
  ): Promise<void> {
    let text = '';
    const attachments: MediaAttachment[] = [];

    if (msgType === 'text') {
      text = extractXmlTag(xml, 'Content');
    } else if (msgType === 'image') {
      const picUrl = extractXmlTag(xml, 'PicUrl');
      if (picUrl) {
        attachments.push(
          await downloadMediaToFile({
            url: picUrl,
            dataDir: this.store.dataDir,
            platform: 'wechat',
            kind: 'image',
          }),
        );
      }
    } else if (msgType === 'voice') {
      const recognition = extractXmlTag(xml, 'Recognition');
      const mediaId = extractXmlTag(xml, 'MediaId');
      const format = extractXmlTag(xml, 'Format') || 'amr';
      if (recognition) text = recognition;
      if (mediaId && cfg.appId && cfg.appSecret) {
        const token = await this.getOfficialAccountToken(cfg);
        const att = await downloadMediaToFile({
          url: `https://api.weixin.qq.com/cgi-bin/media/get?access_token=${encodeURIComponent(token)}&media_id=${encodeURIComponent(mediaId)}`,
          dataDir: this.store.dataDir,
          platform: 'wechat',
          kind: 'voice',
          filename: `wechat_voice_${msgId}.${format}`,
        });
        att.transcript = recognition || undefined;
        attachments.push(att);
      } else if (recognition) {
        attachments.push({ kind: 'voice', transcript: recognition });
      }
    } else if (msgType === 'file' || msgType === 'video') {
      const mediaId = extractXmlTag(xml, 'MediaId');
      const title = extractXmlTag(xml, 'Title') || `${msgType}_${msgId}`;
      if (mediaId && cfg.appId && cfg.appSecret) {
        const token = await this.getOfficialAccountToken(cfg);
        attachments.push(
          await downloadMediaToFile({
            url: `https://api.weixin.qq.com/cgi-bin/media/get?access_token=${encodeURIComponent(token)}&media_id=${encodeURIComponent(mediaId)}`,
            dataDir: this.store.dataDir,
            platform: 'wechat',
            kind: msgType === 'video' ? 'video' : 'file',
            filename: title,
          }),
        );
      }
    } else {
      return;
    }

    if (!text.trim() && attachments.length === 0) return;

    await this.emitInbound({
      platform: 'wechat',
      messageId: msgId,
      chatId: fromUser,
      chatType: 'dm',
      senderId: fromUser,
      text: text.trim(),
      attachments: attachments.length > 0 ? attachments : undefined,
      mentionedBot: true,
      timestamp: Date.now(),
    });
  }
}
