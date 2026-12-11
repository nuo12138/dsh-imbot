import WebSocket from 'ws';
import type {
  DiscordChannelConfig,
  OutboundMessage,
  SentMessageHandle,
} from '../shared/types.js';
import { backoffMs, sleep, stripMentions } from '../core/utils.js';
import { BaseChannelAdapter } from './base.js';

const DISCORD_API = 'https://discord.com/api/v10';

/**
 * Discord Adapter using pure-JS Gateway v10 WebSocket + REST v10:
 * - Zero heavy SDK dependencies
 * - Automatic heartbeat, session resume, and exponential backoff reconnect
 * - Streaming message edits (`PATCH /channels/:id/messages/:msgId`)
 * - Interactive Message Component buttons for DSH Tool Approvals (`INTERACTION_CREATE`)
 */
export class DiscordAdapter extends BaseChannelAdapter<DiscordChannelConfig> {
  readonly platform = 'discord' as const;

  private ws: WebSocket | null = null;
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private lastSeq: number | null = null;
  private sessionId: string | null = null;
  private resumeGatewayUrl: string | null = null;

  private async discordRest<T = any>(
    token: string,
    method: string,
    path: string,
    body?: Record<string, unknown>,
    signal?: AbortSignal,
  ): Promise<T> {
    const res = await fetch(`${DISCORD_API}${path}`, {
      method,
      headers: {
        authorization: `Bot ${token}`,
        'content-type': 'application/json',
        'user-agent': 'DiscordBot (https://github.com/deepseek-ai/deepseek-harness, 0.1.0)',
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      signal,
    });
    if (!res.ok) {
      throw new Error(`Discord ${method} ${path} failed (${res.status}): ${await res.text()}`);
    }
    if (res.status === 204) return undefined as T;
    return (await res.json()) as T;
  }

  protected async onStart(config: DiscordChannelConfig, signal: AbortSignal): Promise<void> {
    if (!config.botToken) {
      throw new Error('Discord 渠道需要配置 Bot Token');
    }
    const me = await this.discordRest<{ id: string; username: string }>(
      config.botToken,
      'GET',
      '/users/@me',
      undefined,
      signal,
    );
    this.botId = me.id;
    this.botName = me.username;

    void this.runGatewayLoop(config, signal);
  }

  protected async onStop(): Promise<void> {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    if (this.ws) {
      try {
        this.ws.close(1000);
      } catch {
        // ignore
      }
      this.ws = null;
    }
  }

  private async runGatewayLoop(config: DiscordChannelConfig, signal: AbortSignal): Promise<void> {
    let attempt = 0;

    while (!signal.aborted) {
      try {
        let gwUrl = this.resumeGatewayUrl;
        if (!gwUrl) {
          const gw = await this.discordRest<{ url: string }>(
            config.botToken,
            'GET',
            '/gateway/bot',
            undefined,
            signal,
          );
          gwUrl = gw.url;
        }
        const wsUrl = `${gwUrl.replace(/\/+$/, '')}/?v=10&encoding=json`;

        await new Promise<void>((resolve, reject) => {
          const ws = new WebSocket(wsUrl);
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
            ws.close(1000);
            finish();
          };
          signal.addEventListener('abort', onAbort, { once: true });

          ws.on('message', (raw) => {
            try {
              const payload = JSON.parse(raw.toString()) as {
                op: number;
                s?: number | null;
                t?: string | null;
                d?: any;
              };
              if (typeof payload.s === 'number') this.lastSeq = payload.s;

              switch (payload.op) {
                case 10: {
                  // Hello
                  const interval = Number(payload.d?.heartbeat_interval ?? 41_250);
                  this.heartbeatTimer = setInterval(() => {
                    if (ws.readyState === WebSocket.OPEN) {
                      ws.send(JSON.stringify({ op: 1, d: this.lastSeq }));
                    }
                  }, interval);

                  if (this.sessionId && this.lastSeq !== null) {
                    ws.send(
                      JSON.stringify({
                        op: 6,
                        d: {
                          token: config.botToken,
                          session_id: this.sessionId,
                          seq: this.lastSeq,
                        },
                      }),
                    );
                  } else {
                    ws.send(
                      JSON.stringify({
                        op: 2,
                        d: {
                          token: config.botToken,
                          intents: config.intents || ((1 << 0) | (1 << 9) | (1 << 12) | (1 << 15)),
                          properties: {
                            os: process.platform,
                            browser: 'dsh-imbot',
                            device: 'dsh-imbot',
                          },
                        },
                      }),
                    );
                  }
                  break;
                }

                case 1:
                  // Server requested immediate heartbeat
                  ws.send(JSON.stringify({ op: 1, d: this.lastSeq }));
                  break;

                case 7:
                  // Reconnect
                  ws.close(4000);
                  break;

                case 9:
                  // Invalid session
                  if (!payload.d) {
                    this.sessionId = null;
                    this.resumeGatewayUrl = null;
                    this.lastSeq = null;
                  }
                  ws.close(4000);
                  break;

                case 0:
                  if (payload.t === 'READY') {
                    attempt = 0;
                    this.sessionId = payload.d?.session_id || null;
                    this.resumeGatewayUrl = payload.d?.resume_gateway_url || null;
                    this.setState('connected');
                    this.logger.info('[dsh-imbot:discord] Gateway v10 READY.');
                  } else if (payload.t === 'RESUMED') {
                    attempt = 0;
                    this.setState('connected');
                  } else if (payload.t === 'MESSAGE_CREATE') {
                    void this.handleMessageCreate(payload.d);
                  } else if (payload.t === 'INTERACTION_CREATE') {
                    void this.handleInteractionCreate(config, payload.d);
                  }
                  break;
              }
            } catch (err) {
              this.logger.warn('[dsh-imbot:discord] Gateway payload error:', err);
            }
          });

          ws.on('error', (err) => {
            signal.removeEventListener('abort', onAbort);
            finish(err);
          });

          ws.on('close', (code) => {
            signal.removeEventListener('abort', onAbort);
            if (code === 4004 || code === 4013 || code === 4014) {
              finish(new Error(`Discord Gateway fatal close code ${code} (check Bot Token / Message Content Intent)`));
              return;
            }
            finish();
          });
        });
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(`[dsh-imbot:discord] Reconnecting (#${attempt}): ${msg}`);
        this.setState('error', msg);
        await sleep(backoffMs(attempt, 2000, 60_000), signal);
      }
    }
  }

  private async handleMessageCreate(d: any): Promise<void> {
    if (!d || d.author?.bot || d.author?.id === this.botId) return;
    const content = String(d.content || '');
    if (!content.trim()) return;

    const isDm = !d.guild_id;
    const mentionedBot =
      isDm ||
      (Array.isArray(d.mentions) && d.mentions.some((m: any) => String(m.id) === this.botId)) ||
      (this.botId ? content.includes(`<@${this.botId}>`) || content.includes(`<@!${this.botId}>`) : false);

    const text = stripMentions(content.replace(/<@!?\d+>/g, ''));
    if (!text) return;

    await this.emitInbound({
      platform: 'discord',
      messageId: String(d.id),
      chatId: String(d.channel_id),
      chatType: isDm ? 'dm' : 'group',
      senderId: String(d.author?.id || ''),
      senderName: d.author?.global_name || d.author?.username,
      text,
      mentionedBot,
      timestamp: d.timestamp ? Date.parse(d.timestamp) : Date.now(),
    });
  }

  private async handleInteractionCreate(config: DiscordChannelConfig, d: any): Promise<void> {
    if (!d || d.type !== 3) return; // MESSAGE_COMPONENT
    const customId = String(d.data?.custom_id || '');
    const match = customId.match(/^imbot:(approve|reject):([a-z0-9_-]+)$/i);
    if (!match) return;

    const senderId = String(d.member?.user?.id || d.user?.id || '');
    const chatId = String(d.channel_id || '');
    const notice = await this.emitApprovalCallback({
      platform: 'discord',
      chatId,
      senderId,
      approvalId: match[2],
      decision: match[1].toLowerCase() === 'approve' ? 'approved' : 'rejected',
      messageId: d.message?.id ? String(d.message.id) : undefined,
    });

    // Acknowledge interaction
    await this.discordRest(config.botToken, 'POST', `/interactions/${d.id}/${d.token}/callback`, {
      type: 4,
      data: { content: notice, flags: 64 },
    }).catch(() => {});
  }

  async sendTyping(chatId: string): Promise<void> {
    const cfg = this.getConfig();
    if (!cfg.botToken) return;
    await this.discordRest(cfg.botToken, 'POST', `/channels/${encodeURIComponent(chatId)}/typing`).catch(() => {});
  }

  async sendMessage(message: OutboundMessage): Promise<SentMessageHandle> {
    const cfg = this.getConfig();
    // Discord enforces a 2000-char cap per message
    const content = message.text.length > 1990 ? message.text.slice(0, 1987) + '…' : message.text;
    const body: Record<string, unknown> = {
      content,
      ...(message.replyToMessageId
        ? { message_reference: { message_id: message.replyToMessageId, fail_if_not_exists: false } }
        : {}),
    };

    if (message.buttons && message.buttons.length > 0) {
      body.components = [
        {
          type: 1, // ActionRow
          components: message.buttons.slice(0, 5).map((b) => ({
            type: 2, // Button
            style: b.style === 'primary' ? 3 : b.style === 'danger' ? 4 : 2, // Success / Danger / Secondary
            label: b.label.slice(0, 80),
            custom_id: b.id,
          })),
        },
      ];
    }

    const sent = await this.discordRest<{ id: string }>(
      cfg.botToken,
      'POST',
      `/channels/${encodeURIComponent(message.chatId)}/messages`,
      body,
    );
    this.recordOutbound();
    return { messageId: sent.id };
  }

  async editMessage(handle: SentMessageHandle, message: OutboundMessage): Promise<void> {
    if (!handle.messageId) return;
    const cfg = this.getConfig();
    const content = message.text.length > 1990 ? message.text.slice(0, 1987) + '…' : message.text;
    await this.discordRest(
      cfg.botToken,
      'PATCH',
      `/channels/${encodeURIComponent(message.chatId)}/messages/${encodeURIComponent(handle.messageId)}`,
      { content },
    );
  }
}
