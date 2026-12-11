import type { OutboundMessage, SentMessageHandle, SlackChannelConfig } from '../shared/types.js';
import { BaseChannelAdapter } from './base.js';
/**
 * Slack Adapter using pure-JS Socket Mode WebSocket (no public IP needed):
 * - Opens WS via `apps.connections.open` (App Token `xapp-...`)
 * - Sends/edits messages via `chat.postMessage` / `chat.update` (Bot Token `xoxb-...`)
 * - Interactive Block Kit buttons for remote DSH tool approvals
 */
export declare class SlackAdapter extends BaseChannelAdapter<SlackChannelConfig> {
    readonly platform: "slack";
    private ws;
    private botUserId;
    private slackApi;
    protected onStart(config: SlackChannelConfig, signal: AbortSignal): Promise<void>;
    protected onStop(): Promise<void>;
    private runSocketLoop;
    private handleEvent;
    private handleInteractive;
    sendMessage(message: OutboundMessage): Promise<SentMessageHandle>;
    editMessage(handle: SentMessageHandle, message: OutboundMessage): Promise<void>;
}
