import type { IncomingMessage, ServerResponse } from 'node:http';
import type { FeishuChannelConfig, OutboundMessage, SentMessageHandle } from '../shared/types.js';
import { BaseChannelAdapter } from './base.js';
/**
 * Feishu / Lark Adapter:
 * - Zero-SDK pure-JS WebSocket Long Connection using `pbbp2` Protobuf framing (no public IP needed)
 * - Optional Event Callback Webhook mode (`/api/imbot/webhook/feishu`)
 * - Interactive card support for streaming updates & approval buttons
 */
export declare class FeishuAdapter extends BaseChannelAdapter<FeishuChannelConfig> {
    readonly platform: "feishu";
    private ws;
    private pingTimer;
    private tenantToken;
    private tenantTokenExp;
    private seqCounter;
    get webhookPath(): string;
    private apiBase;
    protected onStart(config: FeishuChannelConfig, signal: AbortSignal): Promise<void>;
    protected onStop(): Promise<void>;
    private getTenantAccessToken;
    private fetchWsEndpoint;
    private runWsLoop;
    private handlePbFrame;
    private dispatchFeishuEvent;
    private buildCardContent;
    sendMessage(message: OutboundMessage): Promise<SentMessageHandle>;
    editMessage(handle: SentMessageHandle, message: OutboundMessage): Promise<void>;
    handleWebhook(req: IncomingMessage, res: ServerResponse): Promise<void>;
}
