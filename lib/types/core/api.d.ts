import type { IncomingMessage, ServerResponse } from 'node:http';
import { type DshContext, type PlatformId } from '../shared/types.js';
import type { ApprovalBridge } from './approval.js';
import type { ImBotStore } from './store.js';
export interface ApiChannelController {
    getStatuses(): Record<PlatformId, import('../shared/types.js').ChannelStatusSnapshot>;
    startChannel(platform: PlatformId): Promise<void>;
    stopChannel(platform: PlatformId): Promise<void>;
    restartChannel(platform: PlatformId): Promise<void>;
    startQrLogin(platform: PlatformId): Promise<import('../shared/types.js').QrLoginState>;
    sendTestMessage(platform: PlatformId, chatId: string, text: string): Promise<void>;
    sendMediaMessage(platform: PlatformId, chatId: string, attachment: import('../shared/types.js').MediaAttachment, caption?: string): Promise<void>;
    handleWebhook(platform: PlatformId, req: IncomingMessage, res: ServerResponse): Promise<void>;
    handleUpgrade?(path: string, req: IncomingMessage, socket: import('node:stream').Duplex, head: Buffer): Promise<void>;
}
/**
 * Mounts `/api/imbot/*` REST management API + `/api/imbot/webhook/:platform` callbacks
 * onto DSH's `ctx.httpServer`.
 */
export declare function registerImBotHttpRoutes(params: {
    ctx: DshContext;
    prefix: string;
    store: ImBotStore;
    approvals: ApprovalBridge;
    controller: ApiChannelController;
    getLogs?: () => import('../shared/types.js').ImBotLogEntry[];
    ensureReady?: () => Promise<void>;
}): () => void;
