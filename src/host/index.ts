import type { DshContext } from '../shared/types.js';
import { registerImBotHttpRoutes } from '../core/api.js';
import { DshImBridge } from '../core/bridge.js';
import { ImBotStore } from '../core/store.js';
import { ChannelRegistry } from '../adapters/registry.js';

export const name = 'dsh-imbot';

export interface PluginConfig {
  /** HTTP API mount prefix on ctx.httpServer (default: /api/imbot) */
  apiPrefix?: string;
  /** Custom data directory override (default: $DSH_HOME/storages/imbot) */
  dataDir?: string;
  /** Automatically start enabled IM channels on plugin mount (default: true) */
  autoStart?: boolean;
}

export const inject = {
  optional: ['agents', 'sessions', 'httpServer', 'workspace', 'agentPresets', 'agentDefaultModel', 'approval', 'attachments'],
};

/**
 * Runtime controller exposed on ctx for programmatic inspection and testing.
 */
export class ImBotRuntime {
  readonly store: ImBotStore;
  readonly registry: ChannelRegistry;
  readonly bridge: DshImBridge;
  private disposeHttp?: () => void;

  constructor(
    private readonly ctx: DshContext,
    private readonly config: PluginConfig = {},
  ) {
    this.store = new ImBotStore(config.dataDir);
    this.registry = new ChannelRegistry({
      logger: ctx.logger,
      store: this.store,
      callbacks: {
        onMessage: (msg) => this.bridge.handleInboundMessage(msg),
        onApprovalCallback: (ev) => this.bridge.handleApprovalCallback(ev),
      },
    });
    this.bridge = new DshImBridge(ctx, this.store, this.registry);
  }

  async start(): Promise<void> {
    await this.store.load();
    this.bridge.install();
    this.disposeHttp = registerImBotHttpRoutes({
      ctx: this.ctx,
      prefix: this.config.apiPrefix || '/api/imbot',
      store: this.store,
      approvals: this.bridge.approvals,
      controller: this.registry,
    });

    if (this.config.autoStart !== false) {
      await this.registry.startEnabled();
    }

    this.ctx.logger.info(
      `[dsh-imbot] Ready (dataDir=${this.store.dataDir}, apiPrefix=${this.config.apiPrefix || '/api/imbot'}).`,
    );
  }

  async dispose(): Promise<void> {
    this.disposeHttp?.();
    this.disposeHttp = undefined;
    await this.registry.stopAll();
    await this.bridge.dispose();
    this.ctx.logger.info('[dsh-imbot] Stopped.');
  }
}

/**
 * DeepSeek Harness Cordis plugin entry point.
 */
export function apply(ctx: DshContext, config: PluginConfig = {}): void {
  const runtime = new ImBotRuntime(ctx, config);

  ctx.effect(() => {
    void runtime.start().catch((err) => {
      ctx.logger.error('[dsh-imbot] Initialization failed:', err);
    });
    return () => {
      void runtime.dispose();
    };
  }, 'dsh-imbot: runtime');
}

export * from '../shared/types.js';
export * from '../shared/defaults.js';
export { ImBotStore } from '../core/store.js';
export { DshImBridge } from '../core/bridge.js';
export { ApprovalBridge } from '../core/approval.js';
export { ChannelRegistry } from '../adapters/registry.js';
export default { name, inject, apply };
