import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Duplex } from 'node:stream';
import type {
  ApprovalCallbackEvent,
  BaseChannelConfig,
  ChannelStatusSnapshot,
  ConnectionState,
  DshLogger,
  InboundMessage,
  OutboundMessage,
  PlatformId,
  QrLoginState,
  SentMessageHandle,
} from '../shared/types.js';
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
export abstract class BaseChannelAdapter<TConfig extends BaseChannelConfig & { mode: string }> {
  abstract readonly platform: PlatformId;
  protected state: ConnectionState = 'disabled';
  protected connectedAt?: number;
  protected lastError?: string;
  protected lastMessageAt?: number;
  protected botName?: string;
  protected botId?: string;
  protected messagesIn = 0;
  protected messagesOut = 0;
  protected qr?: QrLoginState;
  protected abortController: AbortController | null = null;

  constructor(protected readonly adapterCtx: AdapterContext) {}

  protected get logger(): DshLogger {
    return this.adapterCtx.logger;
  }

  protected get store(): ImBotStore {
    return this.adapterCtx.store;
  }

  protected getConfig(): TConfig {
    return this.store.getChannelConfig(this.platform) as unknown as TConfig;
  }

  get webhookPath(): string | undefined {
    return undefined;
  }

  getStatus(): ChannelStatusSnapshot {
    const cfg = this.getConfig();
    return {
      platform: this.platform,
      enabled: cfg.enabled,
      mode: cfg.mode,
      state: cfg.enabled ? this.state : 'disabled',
      connectedAt: this.connectedAt,
      lastError: this.lastError,
      lastMessageAt: this.lastMessageAt,
      botName: this.botName,
      botId: this.botId,
      messagesIn: this.messagesIn,
      messagesOut: this.messagesOut,
      qr: this.qr ? { ...this.qr } : undefined,
      webhookPath: this.webhookPath,
    };
  }

  protected setState(state: ConnectionState, error?: string): void {
    this.state = state;
    if (state === 'connected') {
      this.connectedAt = Date.now();
      this.lastError = undefined;
    } else if (error !== undefined) {
      this.lastError = error;
    }
  }

  protected setQr(qr: QrLoginState): void {
    this.qr = { ...qr, updatedAt: Date.now() };
    if (qr.status === 'waiting' || qr.status === 'scanned') {
      this.state = 'qr_required';
    }
  }

  protected async emitInbound(msg: InboundMessage): Promise<void> {
    this.messagesIn += 1;
    this.lastMessageAt = Date.now();
    await this.adapterCtx.callbacks.onMessage(msg);
  }

  protected async emitApprovalCallback(event: ApprovalCallbackEvent): Promise<string> {
    this.lastMessageAt = Date.now();
    return this.adapterCtx.callbacks.onApprovalCallback(event);
  }

  protected recordOutbound(): void {
    this.messagesOut += 1;
    this.lastMessageAt = Date.now();
  }

  async start(): Promise<void> {
    await this.stop();
    const cfg = this.getConfig();
    if (!cfg.enabled) {
      this.setState('disabled');
      return;
    }
    this.abortController = new AbortController();
    this.lastError = undefined;
    this.setState('connecting');
    try {
      await this.onStart(cfg, this.abortController.signal);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.logger.error(`[dsh-imbot:${this.platform}] Start failed:`, err);
      this.setState('error', msg);
    }
  }

  async stop(): Promise<void> {
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }
    try {
      await this.onStop();
    } catch (err) {
      this.logger.warn(`[dsh-imbot:${this.platform}] Error during stop:`, err);
    }
    const cfg = this.getConfig();
    this.setState(cfg.enabled ? 'disconnected' : 'disabled');
  }

  async startQrLogin(): Promise<QrLoginState> {
    throw new Error(`${this.platform} does not support QR code login.`);
  }

  async handleWebhook(_req: IncomingMessage, res: ServerResponse): Promise<void> {
    res.writeHead(404, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ ok: false, error: `${this.platform} does not accept webhooks in current mode.` }));
  }

  async handleUpgrade(_req: IncomingMessage, socket: Duplex, _head: Buffer): Promise<void> {
    socket.destroy();
  }

  async editMessage(_handle: SentMessageHandle, _message: OutboundMessage): Promise<void> {
    // Optional: adapters supporting live editing override this.
  }

  async sendTyping(_chatId: string, _meta?: Record<string, unknown>): Promise<void> {
    // Optional: adapters supporting typing indicators override this.
  }

  protected abstract onStart(config: TConfig, signal: AbortSignal): Promise<void>;
  protected abstract onStop(): Promise<void>;
  abstract sendMessage(message: OutboundMessage): Promise<SentMessageHandle>;
}
