import { randomUUID } from 'node:crypto';
import type {
  MatrixChannelConfig,
  OutboundMessage,
  SentMessageHandle,
} from '../shared/types.js';
import { backoffMs, escapeHtml, sleep } from '../core/utils.js';
import { BaseChannelAdapter } from './base.js';

/**
 * Matrix Adapter using pure-JS Client-Server API v3 (`/sync` long polling):
 * - Compatible with matrix.org and any self-hosted Synapse / Conduit / Dendrite homeserver
 * - Zero heavy SDK dependencies
 * - Automatic room invite join (`autoJoin`)
 * - Streaming updates via MSC2676 `m.replace` edits
 * - Typing indicators & HTML formatted replies
 */
export class MatrixAdapter extends BaseChannelAdapter<MatrixChannelConfig> {
  readonly platform = 'matrix' as const;
  private readonly roomMemberCounts = new Map<string, number>();

  private apiBase(cfg: MatrixChannelConfig): string {
    return (cfg.homeserverUrl || 'https://matrix.org').replace(/\/+$/, '');
  }

  private async matrixApi<T = any>(
    cfg: MatrixChannelConfig,
    method: string,
    path: string,
    body?: Record<string, unknown>,
    signal?: AbortSignal,
  ): Promise<T> {
    const res = await fetch(`${this.apiBase(cfg)}${path}`, {
      method,
      headers: {
        authorization: `Bearer ${cfg.accessToken}`,
        'content-type': 'application/json',
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      signal,
    });
    if (!res.ok) {
      throw new Error(`Matrix ${method} ${path} failed (${res.status}): ${await res.text()}`);
    }
    return (await res.json()) as T;
  }

  protected async onStart(config: MatrixChannelConfig, signal: AbortSignal): Promise<void> {
    if (!config.homeserverUrl || !config.accessToken) {
      throw new Error('Matrix 渠道需要配置 Homeserver URL 和 Access Token');
    }
    const whoami = await this.matrixApi<{ user_id: string }>(
      config,
      'GET',
      '/_matrix/client/v3/account/whoami',
      undefined,
      signal,
    );
    this.botId = whoami.user_id || config.userId;
    this.botName = this.botId || 'Matrix Bot';
    this.setState('connected');
    void this.runSyncLoop(config, signal);
  }

  protected async onStop(): Promise<void> {
    // Sync loop stops cleanly via AbortSignal
  }

  private async runSyncLoop(config: MatrixChannelConfig, signal: AbortSignal): Promise<void> {
    let since = this.store.getCursor('matrix:since') || '';
    const initialBoot = !since;
    let skipInitialBacklog = initialBoot;
    let attempt = 0;

    while (!signal.aborted) {
      try {
        const qs = new URLSearchParams({ timeout: '30000' });
        if (since) qs.set('since', since);

        const data = await this.matrixApi<any>(
          config,
          'GET',
          `/_matrix/client/v3/sync?${qs.toString()}`,
          undefined,
          signal,
        );
        attempt = 0;
        if (this.state !== 'connected') this.setState('connected');

        if (typeof data.next_batch === 'string' && data.next_batch !== since) {
          since = data.next_batch;
          await this.store.setCursor('matrix:since', since);
        }

        // Auto-join invited rooms
        if (config.autoJoin && data.rooms?.invite) {
          for (const roomId of Object.keys(data.rooms.invite)) {
            await this.matrixApi(
              config,
              'POST',
              `/_matrix/client/v3/join/${encodeURIComponent(roomId)}`,
              {},
              signal,
            ).catch((err) => {
              this.logger.warn(`[dsh-imbot:matrix] Failed to auto-join ${roomId}:`, err);
            });
          }
        }

        // Skip historical events on very first sync so we don't reply to old messages
        if (skipInitialBacklog) {
          skipInitialBacklog = false;
          continue;
        }

        const joined = data.rooms?.join ?? {};
        for (const [roomId, roomData] of Object.entries<any>(joined)) {
          const joinedCount = roomData.summary?.['m.joined_member_count'];
          if (typeof joinedCount === 'number') {
            this.roomMemberCounts.set(roomId, joinedCount);
          }

          for (const ev of roomData.timeline?.events ?? []) {
            if (ev.type !== 'm.room.message') continue;
            if (ev.sender === this.botId || ev.sender === config.userId) continue;
            const body = String(ev.content?.body || '').trim();
            if (!body) continue;
            // Ignore edit events (`m.replace`)
            if (ev.content?.['m.relates_to']?.rel_type === 'm.replace') continue;

            const memberCount = this.roomMemberCounts.get(roomId) ?? 2;
            const isDm = memberCount <= 2;
            const localpart = (this.botId || config.userId || '').split(':')[0].replace(/^@/, '');
            const mentionedBot =
              isDm ||
              (this.botId ? body.includes(this.botId) : false) ||
              (localpart ? body.toLowerCase().includes(localpart.toLowerCase()) : false);

            const cleanText = this.botId ? body.replaceAll(this.botId, '').trim() : body;
            if (!cleanText) continue;

            await this.emitInbound({
              platform: 'matrix',
              messageId: String(ev.event_id || `mx-${Date.now()}`),
              chatId: roomId,
              chatType: isDm ? 'dm' : 'group',
              senderId: String(ev.sender || ''),
              text: cleanText,
              mentionedBot,
              timestamp: ev.origin_server_ts ? Number(ev.origin_server_ts) : Date.now(),
            });
          }
        }
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(`[dsh-imbot:matrix] Sync retry #${attempt}: ${msg}`);
        this.setState('error', msg);
        await sleep(backoffMs(attempt, 1500, 30_000), signal);
      }
    }
  }

  async sendTyping(chatId: string): Promise<void> {
    const cfg = this.getConfig();
    const userId = this.botId || cfg.userId;
    if (!userId || !cfg.accessToken) return;
    await this.matrixApi(
      cfg,
      'PUT',
      `/_matrix/client/v3/rooms/${encodeURIComponent(chatId)}/typing/${encodeURIComponent(userId)}`,
      { typing: true, timeout: 15_000 },
    ).catch(() => {});
  }

  async sendMessage(message: OutboundMessage): Promise<SentMessageHandle> {
    const cfg = this.getConfig();
    const txnId = `imbot-${randomUUID()}`;
    const res = await this.matrixApi<{ event_id?: string }>(
      cfg,
      'PUT',
      `/_matrix/client/v3/rooms/${encodeURIComponent(message.chatId)}/send/m.room.message/${encodeURIComponent(txnId)}`,
      {
        msgtype: 'm.text',
        body: message.text,
        format: 'org.matrix.custom.html',
        formatted_body: escapeHtml(message.text).replaceAll('\n', '<br/>'),
      },
    );
    this.recordOutbound();
    return { messageId: res.event_id };
  }

  async editMessage(handle: SentMessageHandle, message: OutboundMessage): Promise<void> {
    if (!handle.messageId) return;
    const cfg = this.getConfig();
    const txnId = `imbot-edit-${randomUUID()}`;
    await this.matrixApi(
      cfg,
      'PUT',
      `/_matrix/client/v3/rooms/${encodeURIComponent(message.chatId)}/send/m.room.message/${encodeURIComponent(txnId)}`,
      {
        msgtype: 'm.text',
        body: `* ${message.text}`,
        'm.new_content': {
          msgtype: 'm.text',
          body: message.text,
          format: 'org.matrix.custom.html',
          formatted_body: escapeHtml(message.text).replaceAll('\n', '<br/>'),
        },
        'm.relates_to': {
          rel_type: 'm.replace',
          event_id: handle.messageId,
        },
      },
    );
  }
}
