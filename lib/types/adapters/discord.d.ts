import type { DiscordChannelConfig, OutboundMessage, SentMessageHandle } from '../shared/types.js';
import { BaseChannelAdapter } from './base.js';
/**
 * Discord Adapter using pure-JS Gateway v10 WebSocket + REST v10:
 * - Zero heavy SDK dependencies
 * - Automatic heartbeat, session resume, and exponential backoff reconnect
 * - Streaming message edits (`PATCH /channels/:id/messages/:msgId`)
 * - Interactive Message Component buttons for DSH Tool Approvals (`INTERACTION_CREATE`)
 */
export declare class DiscordAdapter extends BaseChannelAdapter<DiscordChannelConfig> {
    readonly platform: "discord";
    private ws;
    private heartbeatTimer;
    private lastSeq;
    private sessionId;
    private resumeGatewayUrl;
    private discordRest;
    protected onStart(config: DiscordChannelConfig, signal: AbortSignal): Promise<void>;
    protected onStop(): Promise<void>;
    private runGatewayLoop;
    private handleMessageCreate;
    private handleInteractionCreate;
    sendTyping(chatId: string): Promise<void>;
    sendMessage(message: OutboundMessage): Promise<SentMessageHandle>;
    editMessage(handle: SentMessageHandle, message: OutboundMessage): Promise<void>;
}
