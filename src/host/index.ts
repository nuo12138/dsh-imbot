import type { DshContext } from '../shared/types.js';
import { registerImBotHttpRoutes } from '../core/api.js';
import { DshImBridge } from '../core/bridge.js';
import { dispatchImBotRpc, type ImBotRpcResult } from '../core/rpc.js';
import { ImBotStore } from '../core/store.js';
import { getOptionalService } from '../core/utils.js';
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

export const inject: string[] = [];

interface DshHostConnection {
  rpc?: {
    handle?(
      channel: string,
      handler: (endpoint: string, payload: unknown, signal: AbortSignal) => Promise<ImBotRpcResult>,
      options: { authority: 'trusted-host' | 'loopback' },
    ): (() => Promise<void> | void) | void;
  };
  fetch?: {
    register?(route: {
      path: string;
      methods?: string[];
      requestBody?: 'buffered' | 'stream';
      fetch: (request: Request) => Promise<Response>;
    }): (() => void) | void;
  };
}

/**
 * Runtime controller exposed on ctx for programmatic inspection and testing.
 */
export class ImBotRuntime {
  readonly store: ImBotStore;
  readonly registry: ChannelRegistry;
  readonly bridge: DshImBridge;
  private started = false;
  private startPromise: Promise<void> | null = null;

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

  async ensureLoaded(): Promise<void> {
    if (this.started) return;
    if (!this.startPromise) {
      this.startPromise = this.start();
    }
    return this.startPromise;
  }

  async start(): Promise<void> {
    if (this.started) return;
    await this.store.load();
    this.bridge.install();

    if (this.config.autoStart !== false) {
      await this.registry.startEnabled();
    }
    this.started = true;

    this.ctx.logger.info(
      `[dsh-imbot] Ready (dataDir=${this.store.dataDir}, apiPrefix=${this.config.apiPrefix || '/api/imbot'}).`,
    );
  }

  handleRpc(endpoint: string, payload: unknown): Promise<ImBotRpcResult> {
    return dispatchImBotRpc({
      ctx: this.ctx,
      store: this.store,
      approvals: this.bridge.approvals,
      controller: this.registry,
      getLogs: () => this.bridge.getLogs(),
      ensureReady: () => this.ensureLoaded(),
      endpoint,
      payload,
    });
  }

  mountConnectionRpc(connCtx: DshContext): () => void {
    const conn = getOptionalService<DshHostConnection>(connCtx, 'connection');
    if (!conn) return () => {};

    const disposers: Array<() => void> = [];

    // 1. Official DSH Connection RPC channel `/imbot` (works on BOTH Web & Electron Desktop)
    if (typeof conn.rpc?.handle === 'function') {
      try {
        const dispose = conn.rpc.handle(
          '/imbot',
          async (endpoint, payload) => this.handleRpc(endpoint, payload),
          { authority: 'trusted-host' },
        );
        if (typeof dispose === 'function') {
          disposers.push(() => {
            void Promise.resolve(dispose()).catch(() => {});
          });
        }
        this.ctx.logger.info('[dsh-imbot] Mounted Connection RPC channel /imbot');
      } catch (err) {
        this.ctx.logger.warn('[dsh-imbot] Failed to mount Connection RPC /imbot:', err);
      }
    }

    // 2. DSH 0.2.2+ Connection Fetch route `/api/imbot.rpc` (works on Desktop & Web)
    if (typeof conn.fetch?.register === 'function') {
      try {
        const dispose = conn.fetch.register({
          path: '/api/imbot.rpc',
          methods: ['POST'],
          requestBody: 'buffered',
          fetch: async (request: Request) => {
            try {
              const body = (await request.json()) as { endpoint?: string; payload?: unknown };
              const res = await this.handleRpc(String(body.endpoint || ''), body.payload);
              return Response.json(res);
            } catch (err) {
              return Response.json(
                { ok: false, error: { code: 'bad-request', message: String(err), details: {} } },
                { status: 400 },
              );
            }
          },
        });
        if (typeof dispose === 'function') disposers.push(dispose);
        this.ctx.logger.info('[dsh-imbot] Mounted Connection Fetch route /api/imbot.rpc');
      } catch (err) {
        this.ctx.logger.warn('[dsh-imbot] Failed to mount Connection Fetch /api/imbot.rpc:', err);
      }
    }

    return () => {
      for (const d of disposers) {
        try {
          d();
        } catch {
          // ignore
        }
      }
    };
  }

  mountHttpRoutes(httpCtx: DshContext): () => void {
    return registerImBotHttpRoutes({
      ctx: httpCtx,
      prefix: this.config.apiPrefix || '/api/imbot',
      store: this.store,
      approvals: this.bridge.approvals,
      controller: this.registry,
      getLogs: () => this.bridge.getLogs(),
      ensureReady: () => this.ensureLoaded(),
    });
  }

  async dispose(): Promise<void> {
    await this.registry.stopAll();
    await this.bridge.dispose();
    this.started = false;
    this.startPromise = null;
    this.ctx.logger.info('[dsh-imbot] Stopped.');
  }
}

/**
 * DeepSeek Harness Cordis plugin entry point.
 */
export function apply(ctx: DshContext, config: PluginConfig = {}): void {
  const runtime = new ImBotRuntime(ctx, config);
  let connectionMounted = false;
  let httpRoutesMounted = false;

  ctx.effect(() => {
    void runtime.ensureLoaded().catch((err) => {
      ctx.logger.error('[dsh-imbot] Initialization failed:', err);
    });
    return () => {
      void runtime.dispose();
    };
  }, 'dsh-imbot: runtime');

  if (typeof ctx.inject === 'function') {
    const mountWebConnection = (webConnCtx: DshContext, label: string) => {
      if (connectionMounted) return;
      connectionMounted = true;
      webConnCtx.effect(() => {
        const dispose = runtime.mountConnectionRpc(webConnCtx);
        return () => {
          connectionMounted = false;
          dispose();
        };
      }, `dsh-imbot: connection rpc (${label})`);
    };

    const mountWebHttpRoutes = (httpCtx: DshContext, label: string) => {
      if (httpRoutesMounted) return;
      httpRoutesMounted = true;
      httpCtx.effect(() => {
        const dispose = runtime.mountHttpRoutes(httpCtx);
        return () => {
          httpRoutesMounted = false;
          dispose();
        };
      }, `dsh-imbot: http routes (${label})`);
    };

    // Newer DSH Web mode: `connection.rpc.handle` reads `owner.webServer`
    ctx.inject(['connection', 'webServer'], (webConnCtx) => mountWebConnection(webConnCtx, 'webServer'));

    // DSH 0.2.2-rc.5 Web mode: `connection.rpc.handle` reads `owner.httpServer`
    ctx.inject(['connection', 'httpServer'], (webConnCtx) => mountWebConnection(webConnCtx, 'httpServer'));

    // Desktop / non-webserver mode: mount on `connection` directly when neither `webServer` nor `httpServer` is present
    ctx.inject(['connection'], (connCtx) => {
      if (connectionMounted) return;
      if (connCtx.get?.('webServer') !== undefined || connCtx.get?.('httpServer') !== undefined) return;
      mountWebConnection(connCtx, 'desktop');
    });

    // Direct webServer/httpServer routes for IM Webhooks (`/api/imbot/webhook/*`), OneBot Reverse WS, `/api/imbot/logs`, and REST fallback
    ctx.inject(['webServer'], (httpCtx) => mountWebHttpRoutes(httpCtx, 'webServer'));
    ctx.inject(['httpServer'], (httpCtx) => mountWebHttpRoutes(httpCtx, 'httpServer'));
  } else if (getOptionalService(ctx, 'webServer') || getOptionalService(ctx, 'httpServer')) {
    ctx.effect(() => runtime.mountHttpRoutes(ctx), 'dsh-imbot: http routes');
  }
}

export * from '../shared/types.js';
export * from '../shared/defaults.js';
export { ImBotStore } from '../core/store.js';
export { DshImBridge } from '../core/bridge.js';
export { ApprovalBridge } from '../core/approval.js';
export { ChannelRegistry } from '../adapters/registry.js';
export default { name, inject, apply };
