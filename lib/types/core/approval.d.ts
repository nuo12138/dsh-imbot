import type { ApprovalCallbackEvent, DshContext, PendingApprovalSummary, PlatformId } from '../shared/types.js';
import type { ImBotStore } from './store.js';
export interface ApprovalSender {
    sendApprovalPrompt(params: {
        platform: PlatformId;
        chatId: string;
        approval: PendingApprovalSummary;
        meta?: Record<string, unknown>;
    }): Promise<void>;
    sendNotice(params: {
        platform: PlatformId;
        chatId: string;
        text: string;
        meta?: Record<string, unknown>;
    }): Promise<void>;
}
/**
 * Bridges DSH `approval/request` waterfall events to the owning IM chat.
 * Supports both interactive buttons (Telegram/Slack/Discord/Feishu/WhatsApp)
 * and text commands (`/approve <id>` / `/reject <id>`).
 */
export declare class ApprovalBridge {
    private readonly ctx;
    private readonly store;
    private readonly sender;
    private readonly pending;
    private readonly lastMetaByChat;
    constructor(ctx: DshContext, store: ImBotStore, sender: ApprovalSender);
    /** Remember recent reply metadata (e.g. WeChat context_token, DingTalk sessionWebhook) for proactive approval messages. */
    rememberChatMeta(platform: PlatformId, chatId: string, meta?: Record<string, unknown>): void;
    /** Register Cordis waterfall listener on `approval/request`. */
    install(): () => void;
    /** Resolve a pending approval by ID (or the latest pending approval for a chat when ID is omitted). */
    decide(approvalId: string | undefined, decision: 'approved' | 'rejected', scope?: {
        platform: PlatformId;
        chatId: string;
    }): {
        ok: boolean;
        entry?: PendingApprovalSummary;
        message: string;
    };
    /** Handle interactive button callback from an IM adapter. */
    handleCallback(event: ApprovalCallbackEvent): Promise<string>;
    listPending(): PendingApprovalSummary[];
    dispose(): void;
}
