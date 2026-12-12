import type { ApprovalCallbackEvent, DshContext, ImBotLogEntry, InboundMessage, MediaKind, OutboundMessage, PlatformId, SentMessageHandle } from '../shared/types.js';
import { ApprovalBridge } from './approval.js';
import { type CommandHost } from './commands.js';
import type { ImBotStore } from './store.js';
export interface OutboundAdapterPort {
    sendMessage(platform: PlatformId, message: OutboundMessage): Promise<SentMessageHandle>;
    editMessage?(platform: PlatformId, handle: SentMessageHandle, message: OutboundMessage): Promise<void>;
    sendTyping?(platform: PlatformId, chatId: string, meta?: Record<string, unknown>): Promise<void>;
}
/**
 * Core bridge between all 10 IM channels and DeepSeek Harness agents/sessions.
 */
export declare class DshImBridge implements CommandHost {
    private readonly ctx;
    private readonly store;
    private readonly port;
    readonly approvals: ApprovalBridge;
    private readonly ownedHandles;
    private readonly agentListenerDisposers;
    private readonly activeDeliveries;
    private readonly lastMetaByChat;
    private readonly lastHandledSeqBySession;
    private readonly lastStreamRevision;
    private readonly seenMessageIds;
    private readonly disposers;
    private readonly logs;
    constructor(ctx: DshContext, store: ImBotStore, port: OutboundAdapterPort);
    recordLog(level: 'info' | 'warn' | 'error', scope: string, message: string): void;
    getLogs(): ImBotLogEntry[];
    install(): void;
    private attachAgentListeners;
    private detachAgentListeners;
    dispose(): Promise<void>;
    /** Deduplicate redelivered IM webhook/socket events using a bounded sliding window. */
    private isDuplicate;
    handleInboundMessage(msg: InboundMessage): Promise<void>;
    handleApprovalCallback(event: ApprovalCallbackEvent): Promise<string>;
    private deliverApprovalPrompt;
    private createDelivery;
    private createProactiveDelivery;
    /**
     * Return the active delivery for a session, or lazily create a proactive delivery
     * when a bound IM session produces output without an inbound IM message (e.g. cron / scheduled tasks / Web UI).
     */
    private ensureDeliveryForSession;
    /** Handle DSH 0.2.2+ live streaming deltas emitted on `agent/assistant-stream`. */
    private onAssistantStreamFrame;
    private onAgentError;
    private onSessionEvent;
    private formatToolProgress;
    private renderDeliveryContent;
    private scheduleStreamFlush;
    private enqueueStreamFlush;
    private finalizeDelivery;
    private sendChunked;
    private buildUserMessage;
    private getAgents;
    private getWorkspace;
    private getAgentPresets;
    private getDefaultModel;
    private getAttachments;
    private resolveWorkspacePath;
    private composePresetSetup;
    private ensureAgentForChat;
    resetChatSession(msg: InboundMessage): Promise<string>;
    stopChatAgent(msg: InboundMessage): Promise<string>;
    switchWorkspace(msg: InboundMessage, target: string): Promise<string>;
    switchModel(msg: InboundMessage, target: string): Promise<string>;
    switchPreset(msg: InboundMessage, target: string): Promise<string>;
    sendLocalMedia(msg: InboundMessage, kind: MediaKind, target: string): Promise<string>;
    getChatStatus(msg: InboundMessage): Promise<string>;
}
