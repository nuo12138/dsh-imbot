import type { DingTalkChannelConfig, OutboundMessage, SentMessageHandle } from '../shared/types.js';
import { BaseChannelAdapter } from './base.js';
/**
 * DingTalk (钉钉) Adapter using official Stream Mode WebSocket (zero public IP required).
 * Replies via `sessionWebhook` (rich Markdown) with automatic fallback to DingTalk OpenAPI.
 */
export declare class DingTalkAdapter extends BaseChannelAdapter<DingTalkChannelConfig> {
    readonly platform: "dingtalk";
    private ws;
    private readonly sessionWebhooks;
    private accessToken;
    private accessTokenExp;
    protected onStart(config: DingTalkChannelConfig, signal: AbortSignal): Promise<void>;
    protected onStop(): Promise<void>;
    private openStreamConnection;
    private runStreamLoop;
    private sendAck;
    private handleStreamFrame;
    private getAccessToken;
    sendMessage(message: OutboundMessage): Promise<SentMessageHandle>;
}
