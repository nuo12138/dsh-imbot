import type { DshContext } from '../shared/types.js';
import { DshImBridge } from '../core/bridge.js';
import { type ImBotRpcResult } from '../core/rpc.js';
import { ImBotStore } from '../core/store.js';
import { ChannelRegistry } from '../adapters/registry.js';
export declare const name = "dsh-imbot";
export interface PluginConfig {
    /** HTTP API mount prefix on ctx.httpServer (default: /api/imbot) */
    apiPrefix?: string;
    /** Custom data directory override (default: $DSH_HOME/storages/imbot) */
    dataDir?: string;
    /** Automatically start enabled IM channels on plugin mount (default: true) */
    autoStart?: boolean;
}
export declare const inject: string[];
/**
 * Runtime controller exposed on ctx for programmatic inspection and testing.
 */
export declare class ImBotRuntime {
    private readonly ctx;
    private readonly config;
    readonly store: ImBotStore;
    readonly registry: ChannelRegistry;
    readonly bridge: DshImBridge;
    private started;
    private startPromise;
    constructor(ctx: DshContext, config?: PluginConfig);
    ensureLoaded(): Promise<void>;
    start(): Promise<void>;
    handleRpc(endpoint: string, payload: unknown): Promise<ImBotRpcResult>;
    mountConnectionRpc(connCtx: DshContext): () => void;
    mountHttpRoutes(httpCtx: DshContext): () => void;
    dispose(): Promise<void>;
}
/**
 * DeepSeek Harness Cordis plugin entry point.
 */
export declare function apply(ctx: DshContext, config?: PluginConfig): void;
export * from '../shared/types.js';
export * from '../shared/defaults.js';
export { ImBotStore } from '../core/store.js';
export { DshImBridge } from '../core/bridge.js';
export { ApprovalBridge } from '../core/approval.js';
export { ChannelRegistry } from '../adapters/registry.js';
declare const _default: {
    name: string;
    inject: string[];
    apply: typeof apply;
};
export default _default;
