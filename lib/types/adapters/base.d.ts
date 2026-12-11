import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Duplex } from 'node:stream';
import type { ApprovalCallbackEvent, BaseChannelConfig, ChannelStatusSnapshot, ConnectionState, DshLogger, InboundMessage, OutboundMessage, PlatformId, QrLoginState, SentMessageHandle } from '../shared/types.js';
import type { ImBotStore } from '../core/store.js';
export interface AdapterCallbacks {
    onMessage: (msg: InboundMessage) => Promise<void>;
    onApprovalCallback: (event: ApprovalCallbackEvent) => Promise<string>;
}
export interface AdapterContext {
    logger: DshLogger;
    store: ImBotStore;
    callbacks: AdapterCallbacks;
}
/**
 * Shared lifecycle, status, QR login state, and metrics base class for all 10 IM adapters.
 */
export declare abstract class BaseChannelAdapter<TConfig extends BaseChannelConfig & {
    mode: string;
}> {
    protected readonly adapterCtx: AdapterContext;
    abstract readonly platform: PlatformId;
    protected state: ConnectionState;
    protected connectedAt?: number;
    protected lastError?: string;
    protected lastMessageAt?: number;
    protected botName?: string;
    protected botId?: string;
    protected messagesIn: number;
    protected messagesOut: number;
    protected qr?: QrLoginState;
    protected abortController: AbortController | null;
    constructor(adapterCtx: AdapterContext);
    protected get logger(): DshLogger;
    protected get store(): ImBotStore;
    protected getConfig(): TConfig;
    get webhookPath(): string | undefined;
    getStatus(): ChannelStatusSnapshot;
    protected setState(state: ConnectionState, error?: string): void;
    protected setQr(qr: QrLoginState): void;
    protected emitInbound(msg: InboundMessage): Promise<void>;
    protected emitApprovalCallback(event: ApprovalCallbackEvent): Promise<string>;
    protected recordOutbound(): void;
    start(): Promise<void>;
    stop(): Promise<void>;
    startQrLogin(): Promise<QrLoginState>;
    handleWebhook(_req: IncomingMessage, res: ServerResponse): Promise<void>;
    handleUpgrade(_req: IncomingMessage, socket: Duplex, _head: Buffer): Promise<void>;
    editMessage(_handle: SentMessageHandle, _message: OutboundMessage): Promise<void>;
    sendTyping(_chatId: string, _meta?: Record<string, unknown>): Promise<void>;
    protected abstract onStart(config: TConfig, signal: AbortSignal): Promise<void>;
    protected abstract onStop(): Promise<void>;
    abstract sendMessage(message: OutboundMessage): Promise<SentMessageHandle>;
}
