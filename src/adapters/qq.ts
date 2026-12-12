import type { IncomingMessage } from 'node:http';
import type { Duplex } from 'node:stream';
import WebSocket, { WebSocketServer } from 'ws';
import type {
  MediaAttachment,
  MediaKind,
  OutboundMessage,
  QQChannelConfig,
  SentMessageHandle,
} from '../shared/types.js';
import {
  downloadMediaToFile,
  inferMediaKind,
  resolveOutboundMedia,
  saveMediaFile,
} from '../core/media.js';
import { backoffMs, sleep } from '../core/utils.js';
import { BaseChannelAdapter } from './base.js';

function unescapeCqValue(val: string): string {
  return val
    .replaceAll('&amp;', '&')
    .replaceAll('&#91;', '[')
    .replaceAll('&#93;', ']')
    .replaceAll('&#44;', ',');
}

function parseCqSegments(raw: string): Array<{ type: string; data: Record<string, string> }> {
  const segments: Array<{ type: string; data: Record<string, string> }> = [];
  const re = /\[CQ:([a-z0-9_-]+)((?:,[^\]]*)?)\]/gi;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(raw)) !== null) {
    if (match.index > lastIdx) {
      segments.push({ type: 'text', data: { text: unescapeCqValue(raw.slice(lastIdx, match.index)) } });
    }
    const type = match[1].toLowerCase();
    const data: Record<string, string> = {};
    const paramStr = match[2] ? match[2].slice(1) : '';
    if (paramStr) {
      for (const pair of paramStr.split(',')) {
        const eq = pair.indexOf('=');
        if (eq > 0) {
          data[pair.slice(0, eq).trim()] = unescapeCqValue(pair.slice(eq + 1));
        }
      }
    }
    segments.push({ type, data });
    lastIdx = match.index + match[0].length;
  }
  if (lastIdx < raw.length) {
    segments.push({ type: 'text', data: { text: unescapeCqValue(raw.slice(lastIdx)) } });
  }
  return segments;
}

/**
 * QQ Adapter with full text + multimedia (image / voice / file / video) support:
 * 1) `official`: Official QQ Open Platform Bot Gateway v2 (files upload + msg_type 7 rich media + inbound attachments).
 * 2) `onebot11`: OneBot v11 (NapCat / Lagrange / LLOneBot) via Forward WS OR Reverse WS (`/api/imbot/onebot`),
 *    supporting image/record/video segments and private/group file uploads.
 */
export class QQAdapter extends BaseChannelAdapter<QQChannelConfig> {
  readonly platform = 'qq' as const;

  private ws: WebSocket | null = null;
  private reverseWss: WebSocketServer | null = null;
  private reverseClient: WebSocket | null = null;
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private accessToken = '';
  private accessTokenExp = 0;
  private lastSeq: number | null = null;
  private msgSeqCounter = 1;

  get webhookPath(): string {
    return '/api/imbot/onebot';
  }

  private officialApiBase(cfg: QQChannelConfig): string {
    return cfg.sandbox ? 'https://sandbox.api.sgroup.qq.com' : 'https://api.sgroup.qq.com';
  }

  protected async onStart(config: QQChannelConfig, signal: AbortSignal): Promise<void> {
    if (config.mode === 'onebot11') {
      if (config.onebotMode === 'reverse') {
        this.reverseWss = new WebSocketServer({ noServer: true });
        this.botName = 'QQ (OneBot v11 反向WS)';
        this.setState('connecting');
        this.logger.info('[dsh-imbot:qq] OneBot v11 Reverse WS ready at /api/imbot/onebot');
        return;
      }
      if (!config.onebotWsUrl) {
        throw new Error('OneBot v11 正向模式需要配置 WebSocket 地址（例如 ws://127.0.0.1:3001）');
      }
      this.botName = 'QQ (OneBot v11)';
      void this.runOneBotForwardLoop(config, signal);
      return;
    }

    if (!config.appId || !config.appSecret) {
      throw new Error('QQ 官方机器人模式需要配置 appId 和 appSecret');
    }
    this.botId = config.appId;
    this.botName = 'QQ 官方机器人';
    void this.runOfficialGatewayLoop(config, signal);
  }

  protected async onStop(): Promise<void> {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    if (this.ws) {
      try {
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }
    if (this.reverseClient) {
      try {
        this.reverseClient.close();
      } catch {
        // ignore
      }
      this.reverseClient = null;
    }
    if (this.reverseWss) {
      try {
        this.reverseWss.close();
      } catch {
        // ignore
      }
      this.reverseWss = null;
    }
  }

  // ── Mode 1: Official QQ Bot Gateway v2 ────────────────────────────────────

  private async getOfficialAccessToken(cfg: QQChannelConfig): Promise<string> {
    if (this.accessToken && Date.now() < this.accessTokenExp - 60_000) {
      return this.accessToken;
    }
    const res = await fetch('https://bots.qq.com/app/getAppAccessToken', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ appId: cfg.appId, clientSecret: cfg.appSecret }),
    });
    const data = (await res.json()) as { access_token?: string; expires_in?: string | number; message?: string };
    if (!data.access_token) {
      throw new Error(`获取 QQ Bot AccessToken 失败: ${data.message || JSON.stringify(data)}`);
    }
    this.accessToken = data.access_token;
    this.accessTokenExp = Date.now() + Number(data.expires_in ?? 7200) * 1000;
    return this.accessToken;
  }

  private async runOfficialGatewayLoop(config: QQChannelConfig, signal: AbortSignal): Promise<void> {
    let attempt = 0;
    while (!signal.aborted) {
      try {
        const token = await this.getOfficialAccessToken(config);
        const gwRes = await fetch(`${this.officialApiBase(config)}/gateway`, {
          headers: { authorization: `QQBot ${token}` },
          signal,
        });
        const gwData = (await gwRes.json()) as { url?: string; message?: string };
        if (!gwData.url) {
          throw new Error(`获取 QQ Gateway 失败: ${gwData.message || JSON.stringify(gwData)}`);
        }

        await new Promise<void>((resolve, reject) => {
          const ws = new WebSocket(gwData.url!);
          this.ws = ws;
          let settled = false;

          const finish = (err?: Error) => {
            if (this.heartbeatTimer) {
              clearInterval(this.heartbeatTimer);
              this.heartbeatTimer = null;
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

          ws.on('message', (raw) => {
            try {
              const payload = JSON.parse(raw.toString()) as {
                op: number;
                s?: number | null;
                t?: string;
                d?: any;
              };
              if (typeof payload.s === 'number') this.lastSeq = payload.s;

              if (payload.op === 10) {
                const interval = Number(payload.d?.heartbeat_interval ?? 30_000);
                this.heartbeatTimer = setInterval(() => {
                  if (ws.readyState === WebSocket.OPEN) {
                    ws.send(JSON.stringify({ op: 1, d: this.lastSeq }));
                  }
                }, interval);

                const intents = (1 << 25) | (1 << 30);
                ws.send(
                  JSON.stringify({
                    op: 2,
                    d: {
                      token: `QQBot ${token}`,
                      intents,
                      shard: [0, 1],
                    },
                  }),
                );
              } else if (payload.op === 0) {
                if (payload.t === 'READY') {
                  attempt = 0;
                  this.botName = payload.d?.user?.username || 'QQ 官方机器人';
                  this.botId = payload.d?.user?.id || config.appId;
                  this.setState('connected');
                } else {
                  void this.handleOfficialDispatch(payload.t || '', payload.d);
                }
              } else if (payload.op === 7 || payload.op === 9) {
                ws.close();
              }
            } catch (err) {
              this.logger.warn('[dsh-imbot:qq] Gateway parse error:', err);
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
        this.logger.warn(`[dsh-imbot:qq] Official gateway reconnecting (#${attempt}): ${msg}`);
        this.setState('error', msg);
        await sleep(backoffMs(attempt, 2000, 60_000), signal);
      }
    }
  }

  private async downloadOfficialAttachments(rawAttachments: any[]): Promise<MediaAttachment[]> {
    const out: MediaAttachment[] = [];
    for (const item of rawAttachments ?? []) {
      let url = String(item.url || '').trim();
      if (!url) continue;
      if (url.startsWith('//')) url = `https:${url}`;
      const mimeType = item.content_type ? String(item.content_type) : undefined;
      const filename = item.filename ? String(item.filename) : undefined;
      const kind = inferMediaKind(mimeType, filename);
      try {
        const downloaded = await downloadMediaToFile({
          url,
          dataDir: this.store.dataDir,
          platform: 'qq',
          kind,
          filename,
        });
        out.push(downloaded);
      } catch (err) {
        this.logger.warn('[dsh-imbot:qq] Failed to download official attachment:', err);
        out.push({ kind, filename, mimeType, url, size: item.size ? Number(item.size) : undefined });
      }
    }
    return out;
  }

  private async handleOfficialDispatch(eventType: string, d: any): Promise<void> {
    if (!d) return;
    const text = String(d.content || '').replace(/<@!\d+>/g, '').trim();
    const attachments = Array.isArray(d.attachments) && d.attachments.length > 0
      ? await this.downloadOfficialAttachments(d.attachments)
      : [];
    if (!text && attachments.length === 0) return;

    if (eventType === 'C2C_MESSAGE_CREATE') {
      const openid = String(d.author?.user_openid || d.author?.id || '');
      if (!openid) return;
      await this.emitInbound({
        platform: 'qq',
        messageId: String(d.id || `qq-${Date.now()}`),
        chatId: `c2c:${openid}`,
        chatType: 'dm',
        senderId: openid,
        text,
        attachments: attachments.length > 0 ? attachments : undefined,
        mentionedBot: true,
        timestamp: Date.now(),
        meta: { qqScope: 'c2c', targetId: openid, msgId: d.id },
      });
    } else if (eventType === 'GROUP_AT_MESSAGE_CREATE') {
      const groupOpenid = String(d.group_openid || '');
      const memberOpenid = String(d.author?.member_openid || '');
      if (!groupOpenid) return;
      await this.emitInbound({
        platform: 'qq',
        messageId: String(d.id || `qqg-${Date.now()}`),
        chatId: `group:${groupOpenid}`,
        chatType: 'group',
        senderId: memberOpenid,
        text,
        attachments: attachments.length > 0 ? attachments : undefined,
        mentionedBot: true,
        timestamp: Date.now(),
        meta: { qqScope: 'group', targetId: groupOpenid, msgId: d.id },
      });
    } else if (eventType === 'AT_MESSAGE_CREATE') {
      const channelId = String(d.channel_id || '');
      if (!channelId) return;
      await this.emitInbound({
        platform: 'qq',
        messageId: String(d.id || `qqch-${Date.now()}`),
        chatId: `channel:${channelId}`,
        chatType: 'group',
        senderId: String(d.author?.id || ''),
        senderName: d.author?.username,
        text,
        attachments: attachments.length > 0 ? attachments : undefined,
        mentionedBot: true,
        timestamp: Date.now(),
        meta: { qqScope: 'channel', targetId: channelId, msgId: d.id },
      });
    }
  }

  private async uploadOfficialRichMedia(params: {
    base: string;
    token: string;
    scope: 'c2c' | 'group';
    targetId: string;
    attachment: MediaAttachment;
  }): Promise<string> {
    const { base, token, scope, targetId, attachment } = params;
    const resolved = await resolveOutboundMedia(attachment);
    // QQ Official file_type: 1=image, 2=video, 3=voice (silk), 4=file
    const fileType =
      resolved.kind === 'image'
        ? 1
        : resolved.kind === 'video'
          ? 2
          : resolved.kind === 'voice' || resolved.kind === 'audio'
            ? 3
            : 4;

    const uploadPath =
      scope === 'group'
        ? `/v2/groups/${encodeURIComponent(targetId)}/files`
        : `/v2/users/${encodeURIComponent(targetId)}/files`;

    const body: Record<string, unknown> = {
      file_type: fileType,
      srv_send_msg: false,
      file_data: Buffer.from(resolved.bytes).toString('base64'),
    };
    if (attachment.url && !attachment.localPath && !attachment.data) {
      delete body.file_data;
      body.url = attachment.url;
    }

    const res = await fetch(`${base}${uploadPath}`, {
      method: 'POST',
      headers: {
        authorization: `QQBot ${token}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      throw new Error(`QQ 富媒体上传失败 (${res.status}): ${await res.text()}`);
    }
    const data = (await res.json()) as { file_info?: string; message?: string };
    if (!data.file_info) {
      throw new Error(`QQ 富媒体上传未返回 file_info: ${data.message || JSON.stringify(data)}`);
    }
    return data.file_info;
  }

  // ── Mode 2: OneBot v11 (Forward & Reverse WS) ──────────────────────────────

  private async runOneBotForwardLoop(config: QQChannelConfig, signal: AbortSignal): Promise<void> {
    let attempt = 0;
    while (!signal.aborted) {
      try {
        const headers: Record<string, string> = {};
        if (config.onebotToken) {
          headers.authorization = `Bearer ${config.onebotToken}`;
        }
        await new Promise<void>((resolve, reject) => {
          const ws = new WebSocket(config.onebotWsUrl, { headers });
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
            this.logger.info('[dsh-imbot:qq] OneBot v11 Forward WS connected.');
          });

          ws.on('message', (raw) => {
            void this.handleOneBotPayload(raw.toString());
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
        this.logger.warn(`[dsh-imbot:qq] OneBot v11 reconnecting (#${attempt}): ${msg}`);
        this.setState('error', msg);
        await sleep(backoffMs(attempt, 1500, 30_000), signal);
      }
    }
  }

  async handleUpgrade(req: IncomingMessage, socket: Duplex, head: Buffer): Promise<void> {
    const cfg = this.getConfig();
    if (cfg.mode !== 'onebot11' || cfg.onebotMode !== 'reverse' || !this.reverseWss) {
      socket.write('HTTP/1.1 404 Not Found\r\n\r\n');
      socket.destroy();
      return;
    }
    if (cfg.onebotToken) {
      const auth = String(req.headers.authorization || '');
      const url = new URL(req.url ?? '/', 'http://127.0.0.1');
      const token = auth.startsWith('Bearer ') ? auth.slice(7) : url.searchParams.get('access_token') || '';
      if (token !== cfg.onebotToken) {
        socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
        socket.destroy();
        return;
      }
    }

    this.reverseWss.handleUpgrade(req, socket, head, (ws) => {
      this.reverseClient = ws;
      this.setState('connected');
      this.logger.info('[dsh-imbot:qq] OneBot v11 Reverse WS client connected.');
      ws.on('message', (raw) => {
        void this.handleOneBotPayload(raw.toString());
      });
      ws.on('close', () => {
        if (this.reverseClient === ws) {
          this.reverseClient = null;
          this.setState('connecting', 'OneBot v11 反向连接已断开，等待重连');
        }
      });
    });
  }

  private async handleOneBotPayload(raw: string): Promise<void> {
    try {
      const ev = JSON.parse(raw) as Record<string, any>;
      if (ev.self_id) this.botId = String(ev.self_id);

      // Handle group/private file upload notices
      if (ev.post_type === 'notice' && (ev.notice_type === 'group_upload' || ev.notice_type === 'offline_file')) {
        const fileObj = ev.file ?? {};
        const isGroup = ev.notice_type === 'group_upload';
        const url = fileObj.url ? String(fileObj.url) : '';
        const name = fileObj.name ? String(fileObj.name) : `qq_file_${Date.now()}`;
        const attachments: MediaAttachment[] = [];
        if (url && /^https?:\/\//i.test(url)) {
          try {
            attachments.push(
              await downloadMediaToFile({
                url,
                dataDir: this.store.dataDir,
                platform: 'qq',
                kind: 'file',
                filename: name,
              }),
            );
          } catch {
            attachments.push({ kind: 'file', filename: name, url, size: fileObj.size ? Number(fileObj.size) : undefined });
          }
        } else {
          attachments.push({ kind: 'file', filename: name, size: fileObj.size ? Number(fileObj.size) : undefined });
        }

        await this.emitInbound({
          platform: 'qq',
          messageId: `ob-file-${ev.time || Date.now()}-${fileObj.id || name}`,
          chatId: isGroup ? `ob-group:${ev.group_id}` : `ob-private:${ev.user_id}`,
          chatType: isGroup ? 'group' : 'dm',
          senderId: String(ev.user_id || ''),
          text: '',
          attachments,
          mentionedBot: !isGroup,
          timestamp: ev.time ? Number(ev.time) * 1000 : Date.now(),
          meta: {
            onebotType: isGroup ? 'group' : 'private',
            targetId: isGroup ? Number(ev.group_id) : Number(ev.user_id),
          },
        });
        return;
      }

      if (ev.post_type !== 'message') return;

      const isGroup = ev.message_type === 'group';
      const selfId = String(ev.self_id || this.botId || '');

      const segments: Array<{ type: string; data: Record<string, any> }> = Array.isArray(ev.message)
        ? ev.message
        : parseCqSegments(typeof ev.raw_message === 'string' ? ev.raw_message : String(ev.message || ''));

      const textParts: string[] = [];
      const attachments: MediaAttachment[] = [];
      let mentionedBot = !isGroup;

      for (const seg of segments) {
        const type = String(seg.type || '').toLowerCase();
        const data = seg.data ?? {};
        if (type === 'text' && data.text) {
          textParts.push(String(data.text));
        } else if (type === 'at') {
          if (selfId && String(data.qq) === selfId) mentionedBot = true;
        } else if (type === 'image' || type === 'record' || type === 'file' || type === 'video') {
          const kind: MediaKind =
            type === 'image' ? 'image' : type === 'record' ? 'voice' : type === 'video' ? 'video' : 'file';
          const mediaUrl = String(data.url || (typeof data.file === 'string' && /^https?:\/\//i.test(data.file) ? data.file : ''));
          const filename = String(data.name || data.file || '').replace(/^https?:\/\/.*\//, '') || undefined;

          if (mediaUrl) {
            try {
              const downloaded = await downloadMediaToFile({
                url: mediaUrl,
                dataDir: this.store.dataDir,
                platform: 'qq',
                kind,
                filename,
              });
              attachments.push(downloaded);
            } catch (err) {
              this.logger.warn(`[dsh-imbot:qq] Failed to download OneBot ${type}:`, err);
              attachments.push({ kind, filename, url: mediaUrl });
            }
          } else if (data.path || data.file) {
            attachments.push({ kind, filename, localPath: data.path ? String(data.path) : undefined });
          }
        }
      }

      const cleanText = textParts.join('').trim();
      if (!cleanText && attachments.length === 0) return;

      const chatId = isGroup ? `ob-group:${ev.group_id}` : `ob-private:${ev.user_id}`;
      await this.emitInbound({
        platform: 'qq',
        messageId: String(ev.message_id || `ob-${Date.now()}`),
        chatId,
        chatType: isGroup ? 'group' : 'dm',
        senderId: String(ev.user_id || ''),
        senderName: ev.sender?.card || ev.sender?.nickname,
        text: cleanText,
        attachments: attachments.length > 0 ? attachments : undefined,
        mentionedBot,
        timestamp: ev.time ? Number(ev.time) * 1000 : Date.now(),
        meta: {
          onebotType: isGroup ? 'group' : 'private',
          targetId: isGroup ? Number(ev.group_id) : Number(ev.user_id),
        },
      });
    } catch (err) {
      this.logger.warn('[dsh-imbot:qq] OneBot event error:', err);
    }
  }

  async sendMessage(message: OutboundMessage): Promise<SentMessageHandle> {
    const cfg = this.getConfig();

    if (cfg.mode === 'onebot11') {
      const sock = cfg.onebotMode === 'reverse' ? this.reverseClient : this.ws;
      if (!sock || sock.readyState !== WebSocket.OPEN) {
        throw new Error('OneBot v11 WebSocket 尚未连接');
      }
      const isGroup = message.chatId.startsWith('ob-group:');
      const targetId = Number(message.chatId.replace(/^ob-(group|private):/, ''));
      const sendAction = isGroup ? 'send_group_msg' : 'send_private_msg';
      const targetKey = isGroup ? 'group_id' : 'user_id';

      const msgSegments: Array<{ type: string; data: Record<string, unknown> }> = [];
      if (message.text.trim()) {
        msgSegments.push({ type: 'text', data: { text: message.text } });
      }

      const fileAttachments: MediaAttachment[] = [];
      for (const att of message.attachments ?? []) {
        if (att.kind === 'file') {
          fileAttachments.push(att);
          continue;
        }
        const resolved = await resolveOutboundMedia(att);
        const fileSpec =
          att.url && !att.localPath && !att.data
            ? att.url
            : `base64://${Buffer.from(resolved.bytes).toString('base64')}`;

        if (resolved.kind === 'image') {
          msgSegments.push({ type: 'image', data: { file: fileSpec } });
        } else if (resolved.kind === 'voice' || resolved.kind === 'audio') {
          // OneBot record segment must be sent on its own message for maximum client compatibility
          sock.send(
            JSON.stringify({
              action: sendAction,
              params: { [targetKey]: targetId, message: [{ type: 'record', data: { file: fileSpec } }] },
              echo: `imbot_rec_${Date.now()}`,
            }),
          );
        } else if (resolved.kind === 'video') {
          sock.send(
            JSON.stringify({
              action: sendAction,
              params: { [targetKey]: targetId, message: [{ type: 'video', data: { file: fileSpec } }] },
              echo: `imbot_vid_${Date.now()}`,
            }),
          );
        }
      }

      if (msgSegments.length > 0) {
        sock.send(
          JSON.stringify({
            action: sendAction,
            params: {
              [targetKey]: targetId,
              message: msgSegments,
            },
            echo: `imbot_${Date.now()}`,
          }),
        );
      }

      // Send generic files via OneBot upload_group_file / upload_private_file
      for (const fileAtt of fileAttachments) {
        const resolved = await resolveOutboundMedia(fileAtt);
        let localPath = resolved.localPath;
        if (!localPath) {
          const saved = await saveMediaFile({
            dataDir: this.store.dataDir,
            platform: 'qq',
            bytes: resolved.bytes,
            filename: resolved.filename,
            mimeType: resolved.mimeType,
            kind: 'file',
          });
          localPath = saved.localPath;
        }
        sock.send(
          JSON.stringify({
            action: isGroup ? 'upload_group_file' : 'upload_private_file',
            params: {
              [targetKey]: targetId,
              file: localPath,
              name: resolved.filename,
            },
            echo: `imbot_file_${Date.now()}`,
          }),
        );
      }

      this.recordOutbound();
      return {};
    }

    // Official QQ Bot API v2
    const token = await this.getOfficialAccessToken(cfg);
    const base = this.officialApiBase(cfg);
    const isProactive = Boolean(message.meta?.proactive);
    const msgId = isProactive
      ? message.replyToMessageId
      : (message.meta?.msgId as string | undefined) || message.replyToMessageId;

    const isGroup = message.chatId.startsWith('group:');
    const isChannel = message.chatId.startsWith('channel:');
    const targetId = message.chatId.replace(/^(group|channel|c2c):/, '');
    const msgUrl = isGroup
      ? `${base}/v2/groups/${encodeURIComponent(targetId)}/messages`
      : isChannel
        ? `${base}/channels/${encodeURIComponent(targetId)}/messages`
        : `${base}/v2/users/${encodeURIComponent(targetId)}/messages`;

    if (message.text.trim()) {
      const res = await fetch(msgUrl, {
        method: 'POST',
        headers: {
          authorization: `QQBot ${token}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          content: message.text,
          msg_type: 0,
          msg_seq: this.msgSeqCounter++,
          ...(msgId ? { msg_id: msgId } : {}),
        }),
      });
      if (!res.ok) {
        throw new Error(`QQ 官方机器人发送文本失败 (${res.status}): ${await res.text()}`);
      }
    }

    for (const att of message.attachments ?? []) {
      if (isChannel) {
        const resolved = await resolveOutboundMedia(att);
        if (resolved.kind === 'image') {
          const form = new FormData();
          if (msgId) form.append('msg_id', msgId);
          if (att.caption) form.append('content', att.caption);
          form.append('file_image', new Blob([Buffer.from(resolved.bytes)], { type: resolved.mimeType }), resolved.filename);
          const res = await fetch(msgUrl, {
            method: 'POST',
            headers: { authorization: `QQBot ${token}` },
            body: form,
          });
          if (!res.ok) {
            throw new Error(`QQ 频道发送图片失败 (${res.status}): ${await res.text()}`);
          }
        }
        continue;
      }

      const fileInfo = await this.uploadOfficialRichMedia({
        base,
        token,
        scope: isGroup ? 'group' : 'c2c',
        targetId,
        attachment: att,
      });
      const res = await fetch(msgUrl, {
        method: 'POST',
        headers: {
          authorization: `QQBot ${token}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          content: att.caption || ' ',
          msg_type: 7,
          media: { file_info: fileInfo },
          msg_seq: this.msgSeqCounter++,
          ...(msgId ? { msg_id: msgId } : {}),
        }),
      });
      if (!res.ok) {
        throw new Error(`QQ 官方机器人发送富媒体失败 (${res.status}): ${await res.text()}`);
      }
    }

    this.recordOutbound();
    return {};
  }
}
