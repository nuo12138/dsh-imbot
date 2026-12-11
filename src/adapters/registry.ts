import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Duplex } from 'node:stream';
import {
  PLATFORMS,
  type ChannelStatusSnapshot,
  type OutboundMessage,
  type PlatformId,
  type QrLoginState,
  type SentMessageHandle,
} from '../shared/types.js';
import type { ApiChannelController } from '../core/api.js';
import type { OutboundAdapterPort } from '../core/bridge.js';
import type { AdapterContext, BaseChannelAdapter } from './base.js';
import { DingTalkAdapter } from './dingtalk.js';
import { DiscordAdapter } from './discord.js';
import { FeishuAdapter } from './feishu.js';
import { MatrixAdapter } from './matrix.js';
import { QQAdapter } from './qq.js';
import { SlackAdapter } from './slack.js';
import { TelegramAdapter } from './telegram.js';
import { WeChatAdapter } from './wechat.js';
import { WeComAdapter } from './wecom.js';
import { WhatsAppAdapter } from './whatsapp.js';

/**
 * Manages lifecycle, routing, webhooks, and outbound delivery for all 10 IM platform adapters.
 */
export class ChannelRegistry implements OutboundAdapterPort, ApiChannelController {
  private readonly adapters: Record<PlatformId, BaseChannelAdapter<any>>;

  constructor(adapterCtx: AdapterContext) {
    this.adapters = {
      wechat: new WeChatAdapter(adapterCtx),
      feishu: new FeishuAdapter(adapterCtx),
      wecom: new WeComAdapter(adapterCtx),
      dingtalk: new DingTalkAdapter(adapterCtx),
      qq: new QQAdapter(adapterCtx),
      telegram: new TelegramAdapter(adapterCtx),
      whatsapp: new WhatsAppAdapter(adapterCtx),
      slack: new SlackAdapter(adapterCtx),
      discord: new DiscordAdapter(adapterCtx),
      matrix: new MatrixAdapter(adapterCtx),
    };
  }

  getAdapter<K extends PlatformId>(platform: K): BaseChannelAdapter<any> {
    return this.adapters[platform];
  }

  async startEnabled(): Promise<void> {
    await Promise.allSettled(
      PLATFORMS.map(async (p) => {
        const status = this.adapters[p].getStatus();
        if (status.enabled) {
          await this.adapters[p].start();
        }
      }),
    );
  }

  async stopAll(): Promise<void> {
    await Promise.allSettled(PLATFORMS.map((p) => this.adapters[p].stop()));
  }

  getStatuses(): Record<PlatformId, ChannelStatusSnapshot> {
    const out = {} as Record<PlatformId, ChannelStatusSnapshot>;
    for (const p of PLATFORMS) {
      out[p] = this.adapters[p].getStatus();
    }
    return out;
  }

  async startChannel(platform: PlatformId): Promise<void> {
    await this.adapters[platform].start();
  }

  async stopChannel(platform: PlatformId): Promise<void> {
    await this.adapters[platform].stop();
  }

  async restartChannel(platform: PlatformId): Promise<void> {
    await this.adapters[platform].stop();
    await this.adapters[platform].start();
  }

  async startQrLogin(platform: PlatformId): Promise<QrLoginState> {
    return this.adapters[platform].startQrLogin();
  }

  async sendTestMessage(platform: PlatformId, chatId: string, text: string): Promise<void> {
    await this.adapters[platform].sendMessage({
      chatId,
      text,
      format: 'markdown',
    });
  }

  async sendMediaMessage(
    platform: PlatformId,
    chatId: string,
    attachment: import('../shared/types.js').MediaAttachment,
    caption?: string,
  ): Promise<void> {
    await this.adapters[platform].sendMessage({
      chatId,
      text: caption || '',
      attachments: [attachment],
      format: 'markdown',
    });
  }

  async sendMessage(platform: PlatformId, message: OutboundMessage): Promise<SentMessageHandle> {
    return this.adapters[platform].sendMessage(message);
  }

  async editMessage(platform: PlatformId, handle: SentMessageHandle, message: OutboundMessage): Promise<void> {
    return this.adapters[platform].editMessage(handle, message);
  }

  async sendTyping(platform: PlatformId, chatId: string, meta?: Record<string, unknown>): Promise<void> {
    return this.adapters[platform].sendTyping(chatId, meta);
  }

  async handleWebhook(platform: PlatformId, req: IncomingMessage, res: ServerResponse): Promise<void> {
    return this.adapters[platform].handleWebhook(req, res);
  }

  async handleUpgrade(path: string, req: IncomingMessage, socket: Duplex, head: Buffer): Promise<void> {
    if (path.endsWith('/onebot')) {
      return this.adapters.qq.handleUpgrade(req, socket, head);
    }
    socket.destroy();
  }
}
