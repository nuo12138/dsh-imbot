import type { MatrixChannelConfig, OutboundMessage, SentMessageHandle } from '../shared/types.js';
import { BaseChannelAdapter } from './base.js';
/**
 * Matrix Adapter using pure-JS Client-Server API v3 (`/sync` long polling):
 * - Compatible with matrix.org and any self-hosted Synapse / Conduit / Dendrite homeserver
 * - Zero heavy SDK dependencies
 * - Automatic room invite join (`autoJoin`)
 * - Streaming updates via MSC2676 `m.replace` edits
 * - Typing indicators & HTML formatted replies
 */
export declare class MatrixAdapter extends BaseChannelAdapter<MatrixChannelConfig> {
    readonly platform: "matrix";
    private readonly roomMemberCounts;
    private apiBase;
    private matrixApi;
    protected onStart(config: MatrixChannelConfig, signal: AbortSignal): Promise<void>;
    protected onStop(): Promise<void>;
    private runSyncLoop;
    sendTyping(chatId: string): Promise<void>;
    sendMessage(message: OutboundMessage): Promise<SentMessageHandle>;
    editMessage(handle: SentMessageHandle, message: OutboundMessage): Promise<void>;
}
