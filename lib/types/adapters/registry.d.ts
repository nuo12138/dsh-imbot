import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Duplex } from 'node:stream';
import { type ChannelStatusSnapshot, type OutboundMessage, type PlatformId, type QrLoginState, type SentMessageHandle } from '../shared/types.js';
import type { ApiChannelController } from '../core/api.js';
import type { OutboundAdapterPort } from '../core/bridge.js';
import type { AdapterContext, BaseChannelAdapter } from './base.js';
/**
 * Manages lifecycle, routing, webhooks, and outbound delivery for all 10 IM platform adapters.
 */
export declare class ChannelRegistry implements OutboundAdapterPort, ApiChannelController {
    private readonly adapters;
    constructor(adapterCtx: AdapterContext);
    getAdapter<K extends PlatformId>(platform: K): BaseChannelAdapter<any>;
    startEnabled(): Promise<void>;
    stopAll(): Promise<void>;
    getStatuses(): Record<PlatformId, ChannelStatusSnapshot>;
    startChannel(platform: PlatformId): Promise<void>;
    stopChannel(platform: PlatformId): Promise<void>;
    restartChannel(platform: PlatformId): Promise<void>;
    startQrLogin(platform: PlatformId): Promise<QrLoginState>;
    sendTestMessage(platform: PlatformId, chatId: string, text: string): Promise<void>;
    sendMediaMessage(platform: PlatformId, chatId: string, attachment: import('../shared/types.js').MediaAttachment, caption?: string): Promise<void>;
    sendMessage(platform: PlatformId, message: OutboundMessage): Promise<SentMessageHandle>;
    editMessage(platform: PlatformId, handle: SentMessageHandle, message: OutboundMessage): Promise<void>;
    sendTyping(platform: PlatformId, chatId: string, meta?: Record<string, unknown>): Promise<void>;
    handleWebhook(platform: PlatformId, req: IncomingMessage, res: ServerResponse): Promise<void>;
    handleUpgrade(path: string, req: IncomingMessage, socket: Duplex, head: Buffer): Promise<void>;
}
