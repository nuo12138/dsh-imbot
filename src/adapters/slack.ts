import WebSocket from 'ws';
import type {
  OutboundMessage,
  SentMessageHandle,
  SlackChannelConfig,
} from '../shared/types.js';
import { backoffMs, sleep, stripMentions } from '../core/utils.js';
import { BaseChannelAdapter } from './base.js';

/**
 * Slack Adapter using pure-JS Socket Mode WebSocket (no public IP needed):
 * - Opens WS via `apps.connections.open` (App Token `xapp-...`)
 * - Sends/edits messages via `chat.postMessage` / `chat.update` (Bot Token `xoxb-...`)
 * - Interactive Block Kit buttons for remote DSH tool approvals
 */
export class SlackAdapter extends BaseChannelAdapter<SlackChannelConfig> {
  readonly platform = 'slack' as const;
  private ws: WebSocket | null = null;
  private botUserId = '';

  private async slackApi<T = any>(
    token: string,
    method: string,
    payload?: Record<string, unknown>,
    signal?: AbortSignal,
  ): Promise<T> {
    const res = await fetch(`https://slack.com/api/${method}`, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${token}`,
        'content-type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify(payload ?? {}),
      signal,
    });
    const data = (await res.json()) as { ok: boolean; error?: string } & T;
    if (!data.ok) {
      throw new Error(`Slack ${method} failed: ${data.error || res.status}`);
    }
    return data;
  }

  protected async onStart(config: SlackChannelConfig, signal: AbortSignal): Promise<void> {
    if (!config.botToken || !config.appToken) {
      throw new Error('Slack Socket Mode 需要配置 Bot Token (xoxb-...) 和 App Token (xapp-...)');
    }
    const auth = await this.slackApi<{ user_id?: string; user?: string; team?: string }>(
      config.botToken,
      'auth.test',
      {},
      signal,
    );
    this.botUserId = auth.user_id || '';
    this.botId = this.botUserId;
    this.botName = auth.user ? `${auth.user} (${auth.team || 'Slack'})` : 'Slack Bot';

    void this.runSocketLoop(config, signal);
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

  private async runSocketLoop(config: SlackChannelConfig, signal: AbortSignal): Promise<void> {
    let attempt = 0;
    while (!signal.aborted) {
      try {
        const opened = await this.slackApi<{ url: string }>(
          config.appToken,
          'apps.connections.open',
          {},
          signal,
        );
        await new Promise<void>((resolve, reject) => {
          const ws = new WebSocket(opened.url);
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
            this.logger.info('[dsh-imbot:slack] Socket Mode connected.');
          });

          ws.on('message', (raw) => {
            try {
              const envelope = JSON.parse(raw.toString()) as {
                envelope_id?: string;
                type?: string;
                payload?: any;
              };
              if (envelope.envelope_id && ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({ envelope_id: envelope.envelope_id }));
              }
              if (envelope.type === 'disconnect') {
                ws.close();
                return;
              }
              if (envelope.type === 'events_api') {
                void this.handleEvent(envelope.payload?.event);
              } else if (envelope.type === 'interactive') {
                void this.handleInteractive(envelope.payload);
              }
            } catch (err) {
              this.logger.warn('[dsh-imbot:slack] Envelope parse error:', err);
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
        this.logger.warn(`[dsh-imbot:slack] Reconnecting (#${attempt}): ${msg}`);
        this.setState('error', msg);
        await sleep(backoffMs(attempt, 1500, 60_000), signal);
      }
    }
  }

  private async handleEvent(ev: any): Promise<void> {
    if (!ev) return;
    if (ev.bot_id || ev.subtype || ev.user === this.botUserId) return;
    if (ev.type !== 'message' && ev.type !== 'app_mention') return;

    const channel = String(ev.channel || '');
    const user = String(ev.user || '');
    const rawText = String(ev.text || '');
    if (!channel || !user || !rawText) return;

    const isDm = ev.channel_type === 'im' || channel.startsWith('D');
    const mentionedBot =
      isDm ||
      ev.type === 'app_mention' ||
      (this.botUserId !== '' && rawText.includes(`<@${this.botUserId}>`));

    const text = stripMentions(rawText);
    if (!text) return;

    await this.emitInbound({
      platform: 'slack',
      messageId: String(ev.ts || `slk-${Date.now()}`),
      chatId: channel,
      chatType: isDm ? 'dm' : 'group',
      senderId: user,
      text,
      mentionedBot,
      timestamp: ev.ts ? Math.round(Number(ev.ts) * 1000) : Date.now(),
      meta: { threadTs: ev.thread_ts || (isDm ? undefined : ev.ts) },
    });
  }

  private async handleInteractive(payload: any): Promise<void> {
    if (!payload || payload.type !== 'block_actions') return;
    const action = payload.actions?.[0];
    const value = String(action?.value || action?.action_id || '');
    const match = value.match(/^imbot:(approve|reject):([a-z0-9_-]+)$/i);
    if (!match) return;

    await this.emitApprovalCallback({
      platform: 'slack',
      chatId: String(payload.channel?.id || ''),
      senderId: String(payload.user?.id || ''),
      approvalId: match[2],
      decision: match[1].toLowerCase() === 'approve' ? 'approved' : 'rejected',
      messageId: payload.message?.ts ? String(payload.message.ts) : undefined,
      meta: { threadTs: payload.message?.thread_ts },
    });
  }

  async sendMessage(message: OutboundMessage): Promise<SentMessageHandle> {
    const cfg = this.getConfig();
    const payload: Record<string, unknown> = {
      channel: message.chatId,
      text: message.text,
      ...(message.meta?.threadTs ? { thread_ts: message.meta.threadTs } : {}),
    };

    if (message.buttons && message.buttons.length > 0) {
      payload.blocks = [
        {
          type: 'section',
          text: { type: 'mrkdwn', text: message.text },
        },
        {
          type: 'actions',
          elements: message.buttons.map((b) => ({
            type: 'button',
            text: { type: 'plain_text', text: b.label },
            action_id: b.id,
            value: b.id,
            ...(b.style === 'primary' ? { style: 'primary' } : b.style === 'danger' ? { style: 'danger' } : {}),
          })),
        },
      ];
    }

    const res = await this.slackApi<{ ts?: string }>(cfg.botToken, 'chat.postMessage', payload);
    this.recordOutbound();
    return { messageId: res.ts, meta: { threadTs: message.meta?.threadTs } };
  }

  async editMessage(handle: SentMessageHandle, message: OutboundMessage): Promise<void> {
    if (!handle.messageId) return;
    const cfg = this.getConfig();
    await this.slackApi(cfg.botToken, 'chat.update', {
      channel: message.chatId,
      ts: handle.messageId,
      text: message.text,
    });
  }
}
