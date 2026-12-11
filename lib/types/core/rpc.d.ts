import { type DshContext } from '../shared/types.js';
import type { ApiChannelController } from './api.js';
import type { ApprovalBridge } from './approval.js';
import type { ImBotStore } from './store.js';
export type ImBotRpcResult = {
    ok: true;
    value: unknown;
} | {
    ok: false;
    error: {
        code: 'internal' | 'bad-request';
        message: string;
        details: Record<string, unknown>;
    };
};
/**
 * Transport-agnostic RPC dispatcher shared by:
 * - `ctx.connection.rpc.handle('/imbot', ...)` (DSH Web + Desktop Electron)
 * - `ctx.connection.fetch.register('/api/imbot.rpc', ...)` (DSH 0.2.2+ fetch router)
 */
export declare function dispatchImBotRpc(params: {
    ctx: DshContext;
    store: ImBotStore;
    approvals: ApprovalBridge;
    controller: ApiChannelController;
    getLogs?: () => import('../shared/types.js').ImBotLogEntry[];
    ensureReady: () => Promise<void>;
    endpoint: string;
    payload: unknown;
}): Promise<ImBotRpcResult>;
