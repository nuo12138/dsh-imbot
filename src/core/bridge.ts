import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import type {
  ApprovalCallbackEvent,
  BaseChannelConfig,
  ChatBinding,
  DshAgent,
  DshAgentHandle,
  DshContentBlock,
  DshContext,
  DshSession,
  DshSessionEvent,
  DshUserMessage,
  ImBotLogEntry,
  InboundMessage,
  MediaAttachment,
  MediaKind,
  OutboundMessage,
  PendingApprovalSummary,
  PlatformId,
  SentMessageHandle,
} from '../shared/types.js';
import { evaluateAccess } from './access.js';
import { ApprovalBridge } from './approval.js';
import { tryHandleSlashCommand, type CommandHost } from './commands.js';
import { detectMimeType, extractOutboundMediaDirectives } from './media.js';
import type { ImBotStore } from './store.js';
import { getOptionalService, getWorkspaceService, splitMessageChunks } from './utils.js';

export interface OutboundAdapterPort {
  sendMessage(platform: PlatformId, message: OutboundMessage): Promise<SentMessageHandle>;
  editMessage?(platform: PlatformId, handle: SentMessageHandle, message: OutboundMessage): Promise<void>;
  sendTyping?(platform: PlatformId, chatId: string, meta?: Record<string, unknown>): Promise<void>;
}

interface ActiveTurnDelivery {
  platform: PlatformId;
  chatId: string;
  replyToMessageId?: string;
  meta?: Record<string, unknown>;
  proactive: boolean;
  streaming: boolean;
  streamIntervalMs: number;
  showReasoning: boolean;
  showToolCalls: boolean;
  textBuffer: string;
  stepReceivedDelta: boolean;
  reasoningBuffer: string;
  toolNotes: string[];
  seenSeqs: Set<number>;
  handle?: SentMessageHandle;
  lastFlushAt: number;
  flushTimer?: ReturnType<typeof setTimeout>;
  flushChain: Promise<void>;
  finished: boolean;
}

/**
 * Core bridge between all 10 IM channels and DeepSeek Harness agents/sessions.
 */
export class DshImBridge implements CommandHost {
  readonly approvals: ApprovalBridge;
  private readonly ownedHandles = new Map<string, DshAgentHandle>();
  private readonly agentListenerDisposers = new Map<string, Array<() => void>>();
  private readonly activeDeliveries = new Map<string, ActiveTurnDelivery>();
  private readonly lastMetaByChat = new Map<string, Record<string, unknown>>();
  private readonly lastHandledSeqBySession = new Map<string, number>();
  private readonly lastStreamRevision = new Map<string, number>();
  private readonly seenMessageIds = new Map<string, number>();
  private readonly disposers: Array<() => void> = [];
  private readonly logs: ImBotLogEntry[] = [];

  constructor(
    private readonly ctx: DshContext,
    private readonly store: ImBotStore,
    private readonly port: OutboundAdapterPort,
  ) {
    this.approvals = new ApprovalBridge(ctx, store, {
      sendApprovalPrompt: async ({ platform, chatId, approval, meta }) => {
        await this.deliverApprovalPrompt(platform, chatId, approval, meta);
      },
      sendNotice: async ({ platform, chatId, text, meta }) => {
        await this.port.sendMessage(platform, { chatId, text, format: 'markdown', meta });
      },
    });
  }

  recordLog(level: 'info' | 'warn' | 'error', scope: string, message: string): void {
    this.logs.push({ time: Date.now(), level, scope, message });
    if (this.logs.length > 120) {
      this.logs.splice(0, this.logs.length - 120);
    }
    if (level === 'error') this.ctx.logger.error(`[dsh-imbot:${scope}] ${message}`);
    else if (level === 'warn') this.ctx.logger.warn(`[dsh-imbot:${scope}] ${message}`);
    else this.ctx.logger.info(`[dsh-imbot:${scope}] ${message}`);
  }

  getLogs(): ImBotLogEntry[] {
    return [...this.logs].reverse();
  }

  install(): void {
    this.disposers.push(this.approvals.install());
    this.disposers.push(
      this.ctx.on('session/event', (session: DshSession, event: DshSessionEvent) => {
        this.onSessionEvent(session, event);
      }),
    );
    this.disposers.push(
      this.ctx.on('agent/assistant-stream', (payload: { frame?: any }) => {
        this.onAssistantStreamFrame(undefined, payload?.frame);
      }),
    );
    this.disposers.push(
      this.ctx.on('agent/error', (payload: { agent?: DshAgent; error?: unknown }) => {
        const sid = payload?.agent?.id ?? payload?.agent?.session?.id;
        if (sid) this.onAgentError(sid, payload?.error);
      }),
    );
    this.disposers.push(
      this.ctx.on('agent/created', (payload: { agent?: DshAgent }) => {
        const agent = payload?.agent;
        if (agent && this.store.findBindingBySessionId(agent.id)) {
          this.attachAgentListeners(agent);
        }
      }),
    );
    this.disposers.push(
      this.ctx.on('agent/disposed', (payload: { agent?: DshAgent }) => {
        const sid = payload?.agent?.id;
        if (sid) this.detachAgentListeners(sid);
      }),
    );

    const attachExistingBoundAgents = () => {
      const agents = this.getAgents();
      if (!agents || typeof agents.list !== 'function') return;
      for (const agent of agents.list()) {
        if (this.store.findBindingBySessionId(agent.id)) {
          this.attachAgentListeners(agent);
        }
      }
    };
    attachExistingBoundAgents();
    if (typeof this.ctx.inject === 'function') {
      const injectDisposer = this.ctx.inject(['agents'], () => {
        attachExistingBoundAgents();
      });
      if (typeof injectDisposer === 'function') {
        this.disposers.push(injectDisposer);
      }
    }
  }

  private attachAgentListeners(agent: DshAgent): void {
    if (this.agentListenerDisposers.has(agent.id)) return;
    const agentCtx = agent.ctx;
    if (!agentCtx || typeof agentCtx.on !== 'function' || agentCtx === this.ctx) return;

    const list: Array<() => void> = [];
    try {
      list.push(
        agentCtx.on('session/event', (session: DshSession, event: DshSessionEvent) => {
          this.onSessionEvent(session, event);
        }),
      );
      list.push(
        agentCtx.on('agent/assistant-stream', (payload: { frame?: any }) => {
          this.onAssistantStreamFrame(agent.id, payload?.frame);
        }),
      );
      list.push(
        agentCtx.on('agent/error', (payload: { error?: unknown }) => {
          this.onAgentError(agent.id, payload?.error);
        }),
      );
    } catch {
      // ignore if agentCtx rejects registration
    }
    this.agentListenerDisposers.set(agent.id, list);
  }

  private detachAgentListeners(sessionId: string): void {
    const list = this.agentListenerDisposers.get(sessionId);
    if (!list) return;
    this.agentListenerDisposers.delete(sessionId);
    for (const d of list) {
      try {
        d();
      } catch {
        // ignore
      }
    }
  }

  async dispose(): Promise<void> {
    this.approvals.dispose();
    for (const d of this.disposers.splice(0)) {
      try {
        d();
      } catch {
        // ignore cleanup error
      }
    }
    for (const sid of [...this.agentListenerDisposers.keys()]) {
      this.detachAgentListeners(sid);
    }
    for (const delivery of this.activeDeliveries.values()) {
      if (delivery.flushTimer) clearTimeout(delivery.flushTimer);
    }
    this.activeDeliveries.clear();
    this.lastHandledSeqBySession.clear();
    this.lastStreamRevision.clear();

    const handles = [...this.ownedHandles.values()];
    this.ownedHandles.clear();
    await Promise.allSettled(handles.map((h) => h.dispose()));
  }

  /** Deduplicate redelivered IM webhook/socket events using a bounded sliding window. */
  private isDuplicate(msg: InboundMessage): boolean {
    if (!msg.messageId) return false;
    const key = `${msg.platform}:${msg.messageId}`;
    const now = Date.now();
    if (this.seenMessageIds.has(key)) return true;
    this.seenMessageIds.set(key, now);
    if (this.seenMessageIds.size > 4000) {
      const cutoff = now - 10 * 60_000;
      for (const [k, ts] of this.seenMessageIds) {
        if (ts < cutoff) this.seenMessageIds.delete(k);
      }
    }
    return false;
  }

  async handleInboundMessage(msg: InboundMessage): Promise<void> {
    if (this.isDuplicate(msg)) return;
    const text = msg.text.trim();
    const hasAttachments = Array.isArray(msg.attachments) && msg.attachments.length > 0;
    if (!text && !hasAttachments) return;

    const channelCfg = this.store.getChannelConfig(msg.platform) as BaseChannelConfig;
    if (!channelCfg.enabled) return;

    const access = evaluateAccess(msg, channelCfg);
    if (!access.allowed) {
      this.recordLog('warn', msg.platform, `已拦截消息 chat=${msg.chatId} sender=${msg.senderId}: ${access.reason}`);
      return;
    }

    this.recordLog(
      'info',
      msg.platform,
      `收到消息 chat=${msg.chatId} sender=${msg.senderId} len=${text.length} attachments=${msg.attachments?.length ?? 0}`,
    );

    this.approvals.rememberChatMeta(msg.platform, msg.chatId, msg.meta);
    if (msg.meta) {
      this.lastMetaByChat.set(`${msg.platform}:${msg.chatId}`, msg.meta);
    }

    // 1. Check built-in slash commands first
    const cmdResult = await tryHandleSlashCommand(msg, this.ctx, this.store, this.approvals, this);
    if (cmdResult.handled) {
      if (cmdResult.reply) {
        await this.sendChunked(msg.platform, msg.chatId, cmdResult.reply, msg.messageId, msg.meta);
      }
      return;
    }

    // 2. Ensure DSH agent & session exist for this chat
    try {
      void this.port.sendTyping?.(msg.platform, msg.chatId, msg.meta).catch(() => {});
      const { agent, binding } = await this.ensureAgentForChat(msg, channelCfg);
      this.attachAgentListeners(agent);

      // Prepare live delivery tracker for this session
      const delivery = this.createDelivery(msg, channelCfg);
      this.activeDeliveries.set(binding.sessionId, delivery);

      const userMessage = await this.buildUserMessage(msg);
      this.recordLog('info', msg.platform, `派发至 DSH session=${binding.sessionId} status=${agent.status}`);
      if (agent.status === 'running') {
        agent.steer(userMessage);
      } else {
        agent.followup(userMessage);
      }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err);
      this.recordLog('error', msg.platform, `派发 DSH 会话失败: ${errMsg}`);
      await this.sendChunked(
        msg.platform,
        msg.chatId,
        `⚠️ DeepSeek Harness 处理失败：${errMsg}`,
        msg.messageId,
        msg.meta,
      ).catch((sendErr) => {
        this.recordLog('error', msg.platform, `错误提示回传失败: ${String(sendErr)}`);
      });
    }
  }

  async handleApprovalCallback(event: ApprovalCallbackEvent): Promise<string> {
    const channelCfg = this.store.getChannelConfig(event.platform) as BaseChannelConfig;
    if (channelCfg.dmPolicy === 'allowlist' && channelCfg.allowUsers.length > 0) {
      if (!channelCfg.allowUsers.includes(event.senderId)) {
        return '⛔ 你没有权限执行此审批操作。';
      }
    }
    const text = await this.approvals.handleCallback(event);
    await this.port
      .sendMessage(event.platform, {
        chatId: event.chatId,
        text,
        format: 'markdown',
        meta: event.meta,
      })
      .catch(() => {});
    return text;
  }

  private async deliverApprovalPrompt(
    platform: PlatformId,
    chatId: string,
    approval: PendingApprovalSummary,
    meta?: Record<string, unknown>,
  ): Promise<void> {
    const reasonLine = approval.reason ? `\n说明：${approval.reason}` : '';
    const text = [
      `🔐 **工具执行审批请求** (#${approval.id})`,
      `工具：\`${approval.toolName}\`${reasonLine}`,
      `请点击下方按钮，或回复 \`/approve ${approval.id}\` / \`/reject ${approval.id}\`。`,
    ].join('\n');

    await this.port.sendMessage(platform, {
      chatId,
      text,
      format: 'markdown',
      meta,
      buttons: [
        { id: `imbot:approve:${approval.id}`, label: '✅ 批准执行', style: 'primary' },
        { id: `imbot:reject:${approval.id}`, label: '❌ 拒绝执行', style: 'danger' },
      ],
    });
  }

  private createDelivery(msg: InboundMessage, cfg: BaseChannelConfig): ActiveTurnDelivery {
    return {
      platform: msg.platform,
      chatId: msg.chatId,
      replyToMessageId: msg.messageId,
      meta: msg.meta,
      proactive: false,
      streaming: cfg.streaming,
      streamIntervalMs: Math.max(400, cfg.streamIntervalMs || 1200),
      showReasoning: cfg.showReasoning,
      showToolCalls: cfg.showToolCalls,
      textBuffer: '',
      stepReceivedDelta: false,
      reasoningBuffer: '',
      toolNotes: [],
      seenSeqs: new Set<number>(),
      lastFlushAt: 0,
      flushChain: Promise.resolve(),
      finished: false,
    };
  }

  private createProactiveDelivery(binding: ChatBinding, cfg: BaseChannelConfig): ActiveTurnDelivery {
    const cachedMeta = this.lastMetaByChat.get(binding.key);
    return {
      platform: binding.platform,
      chatId: binding.chatId,
      meta: cachedMeta ? { ...cachedMeta, proactive: true } : { proactive: true },
      proactive: true,
      streaming: cfg.streaming,
      streamIntervalMs: Math.max(400, cfg.streamIntervalMs || 1200),
      showReasoning: cfg.showReasoning,
      showToolCalls: cfg.showToolCalls,
      textBuffer: '',
      stepReceivedDelta: false,
      reasoningBuffer: '',
      toolNotes: [],
      seenSeqs: new Set<number>(),
      lastFlushAt: 0,
      flushChain: Promise.resolve(),
      finished: false,
    };
  }

  /**
   * Return the active delivery for a session, or lazily create a proactive delivery
   * when a bound IM session produces output without an inbound IM message (e.g. cron / scheduled tasks / Web UI).
   */
  private ensureDeliveryForSession(sessionId: string): ActiveTurnDelivery | undefined {
    const existing = this.activeDeliveries.get(sessionId);
    if (existing) {
      return existing.finished ? undefined : existing;
    }

    const binding = this.store.findBindingBySessionId(sessionId);
    if (!binding) return undefined;

    const channelCfg = this.store.getChannelConfig(binding.platform) as BaseChannelConfig;
    if (!channelCfg?.enabled) return undefined;

    const delivery = this.createProactiveDelivery(binding, channelCfg);
    this.activeDeliveries.set(sessionId, delivery);
    this.recordLog(
      'info',
      binding.platform,
      `检测到会话主动输出 session=${sessionId}，自动建立投递 chat=${binding.chatId}`,
    );
    return delivery;
  }

  /** Handle DSH 0.2.2+ live streaming deltas emitted on `agent/assistant-stream`. */
  private onAssistantStreamFrame(scopedSessionId: string | undefined, frame: any): void {
    if (!frame || frame.type !== 'chunk' || !frame.chunk) return;
    let sessionId = scopedSessionId;
    if (!sessionId && typeof frame.attemptId === 'string') {
      const colon = frame.attemptId.lastIndexOf(':');
      sessionId = colon > 0 ? frame.attemptId.slice(0, colon) : frame.attemptId;
    }
    if (!sessionId) return;

    const chunk = frame.chunk;
    if (
      (chunk.type !== 'text-delta' && chunk.type !== 'reasoning-delta') ||
      typeof chunk.text !== 'string'
    ) {
      return;
    }

    // Deduplicate across root ctx + agent.ctx BEFORE lazily creating any proactive delivery
    if (typeof frame.attemptId === 'string' && typeof frame.revision === 'number') {
      const prevRev = this.lastStreamRevision.get(frame.attemptId);
      if (prevRev !== undefined && frame.revision <= prevRev) return;
      this.lastStreamRevision.set(frame.attemptId, frame.revision);
      if (this.lastStreamRevision.size > 500) {
        const oldestKey = this.lastStreamRevision.keys().next().value;
        if (oldestKey !== undefined) this.lastStreamRevision.delete(oldestKey);
      }
    }

    const delivery = this.ensureDeliveryForSession(sessionId);
    if (!delivery || delivery.finished) return;

    if (chunk.type === 'text-delta') {
      delivery.stepReceivedDelta = true;
      delivery.textBuffer += chunk.text;
      this.scheduleStreamFlush(delivery);
    } else if (chunk.type === 'reasoning-delta') {
      delivery.reasoningBuffer += chunk.text;
      if (delivery.showReasoning) {
        this.scheduleStreamFlush(delivery);
      }
    }
  }

  private onAgentError(sessionId: string, error: unknown): void {
    const delivery = this.activeDeliveries.get(sessionId);
    if (!delivery || delivery.finished) return;
    const msg = error instanceof Error ? error.message : String(error ?? '未知错误');
    this.recordLog('error', delivery.platform, `DSH agent/error (${sessionId}): ${msg}`);
    delivery.finished = true;
    if (delivery.flushTimer) {
      clearTimeout(delivery.flushTimer);
      delivery.flushTimer = undefined;
    }
    this.activeDeliveries.delete(sessionId);
    delivery.flushChain = delivery.flushChain
      .then(() => this.finalizeDelivery(delivery, `⚠️ DeepSeek Harness 执行异常：${msg}`))
      .catch((err) => {
        this.recordLog('error', delivery.platform, `发送异常提示失败: ${String(err)}`);
      });
  }

  private onSessionEvent(session: DshSession, event: DshSessionEvent): void {
    const hasActive = this.activeDeliveries.has(session.id);
    if (!hasActive && !this.store.findBindingBySessionId(session.id)) {
      return;
    }

    // Deduplicate durable session events across root ctx + agent.ctx BEFORE creating proactive deliveries
    if (typeof event.seq === 'number') {
      const prevSeq = this.lastHandledSeqBySession.get(session.id);
      if (prevSeq !== undefined && event.seq <= prevSeq) return;
      this.lastHandledSeqBySession.set(session.id, event.seq);
    }

    // Never auto-create a brand new delivery on turn/end; only active turns finalize
    const delivery =
      event.type === 'turn/end'
        ? this.activeDeliveries.get(session.id)
        : event.type === 'step/start' ||
            event.type === 'assistant/chunk' ||
            event.type === 'tool/call' ||
            event.type === 'assistant/message'
          ? this.ensureDeliveryForSession(session.id)
          : this.activeDeliveries.get(session.id);

    if (!delivery || delivery.finished) return;

    // `@deepseek-ai/dsh-session` stores event payloads inside `event.data`; fall back to `event` for flat test fixtures.
    const data = event.data ?? event;

    switch (event.type) {
      case 'step/start': {
        delivery.stepReceivedDelta = false;
        if (delivery.textBuffer.length > 0 && !delivery.textBuffer.endsWith('\n\n')) {
          delivery.textBuffer += '\n\n';
        }
        break;
      }

      case 'assistant/chunk': {
        const chunk = data.chunk;
        if (!chunk) return;
        if (chunk.type === 'text-delta' && typeof chunk.text === 'string') {
          delivery.stepReceivedDelta = true;
          delivery.textBuffer += chunk.text;
          this.scheduleStreamFlush(delivery);
        } else if (chunk.type === 'reasoning-delta' && typeof chunk.text === 'string') {
          delivery.reasoningBuffer += chunk.text;
          if (delivery.showReasoning) {
            this.scheduleStreamFlush(delivery);
          }
        }
        break;
      }

      case 'tool/call': {
        if (delivery.showToolCalls && data.name) {
          delivery.toolNotes.push(data.name);
          this.scheduleStreamFlush(delivery);
        }
        break;
      }

      case 'assistant/message': {
        const blocks = data.message?.content ?? [];
        // In DSH 0.2.2+, tool calls are `tool-call` blocks inside `assistant/message`
        if (delivery.showToolCalls) {
          let added = false;
          for (const b of blocks) {
            if (b.type === 'tool-call' && typeof b.name === 'string') {
              delivery.toolNotes.push(b.name);
              added = true;
            }
          }
          if (added) {
            this.scheduleStreamFlush(delivery);
          }
        }
        // Fallback when live streaming deltas were not received for this step
        if (!delivery.stepReceivedDelta) {
          const texts = blocks
            .filter((b) => b.type === 'text' && typeof b.text === 'string')
            .map((b) => b.text as string)
            .filter(Boolean);
          if (texts.length > 0) {
            if (delivery.textBuffer.length > 0 && !delivery.textBuffer.endsWith('\n\n')) {
              delivery.textBuffer += '\n\n';
            }
            delivery.textBuffer += texts.join('\n');
          }
        }
        break;
      }

      case 'turn/end': {
        delivery.finished = true;
        if (delivery.flushTimer) {
          clearTimeout(delivery.flushTimer);
          delivery.flushTimer = undefined;
        }
        this.activeDeliveries.delete(session.id);

        const reason = data.reason;
        let suffix = '';
        if (reason?.kind === 'error') {
          const code = reason.error?.code ? ` [${reason.error.code}]` : '';
          suffix = `\n\n⚠️ 模型调用失败${code}：${reason.error?.message || '未知错误'}`;
        } else if (reason?.kind === 'aborted') {
          suffix = '\n\n⏹️ 任务已中止。';
        } else if (reason?.kind === 'max-tokens') {
          suffix = '\n\n⚠️ 已达到最大输出长度限制。';
        } else if (reason?.kind === 'blocked') {
          suffix = '\n\n⚠️ 请求被拦截或拒绝。';
        }

        const finalText = this.renderDeliveryContent(delivery, true) + suffix;
        if (delivery.proactive && !finalText.trim() && !delivery.handle && reason?.kind === 'completed') {
          this.recordLog('info', delivery.platform, `主动回合无输出内容，跳过推送 session=${session.id}`);
          break;
        }
        const output = finalText.trim() || (reason?.kind === 'completed' ? '✅ 已完成。' : suffix.trim() || '✅ 已结束。');

        this.recordLog(
          'info',
          delivery.platform,
          `回合结束 session=${session.id} reason=${reason?.kind ?? 'unknown'} replyLen=${output.length}`,
        );

        delivery.flushChain = delivery.flushChain
          .then(async () => {
            await this.finalizeDelivery(delivery, output);
            this.recordLog('info', delivery.platform, `回复已送达 chat=${delivery.chatId} len=${output.length}`);
          })
          .catch((err) => {
            this.recordLog('error', delivery.platform, `回传最终消息失败: ${err instanceof Error ? err.message : String(err)}`);
          });
        break;
      }
    }
  }

  private formatToolProgress(toolNames: string[]): string {
    const counts = new Map<string, number>();
    for (const name of toolNames) {
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
    const items = [...counts.entries()].map(([name, n]) => (n > 1 ? `\`${name}\` ×${n}` : `\`${name}\``));
    return `⏳ 正在执行工具：${items.join('、')}`;
  }

  private renderDeliveryContent(delivery: ActiveTurnDelivery, isFinal: boolean): string {
    // Final reply: keep clean answer text only (clear temporary thinking & tool progress lines)
    if (isFinal) {
      return delivery.textBuffer.trim();
    }

    const parts: string[] = [];
    if (delivery.showReasoning && delivery.reasoningBuffer.trim()) {
      const r = delivery.reasoningBuffer.trim();
      const preview = r.length > 500 ? '…' + r.slice(-500) : r;
      parts.push(`> 💭 思考中：\n> ${preview.replaceAll('\n', '\n> ')}`);
    }
    if (delivery.showToolCalls && delivery.toolNotes.length > 0) {
      parts.push(this.formatToolProgress(delivery.toolNotes));
    }
    if (delivery.textBuffer.trim()) {
      parts.push(delivery.textBuffer.trim());
    } else if (parts.length === 0) {
      parts.push('⏳ 正在思考处理中…');
    }
    return parts.join('\n\n');
  }

  private scheduleStreamFlush(delivery: ActiveTurnDelivery): void {
    if (!delivery.streaming || !this.port.editMessage) return;
    const elapsed = Date.now() - delivery.lastFlushAt;
    if (elapsed >= delivery.streamIntervalMs) {
      if (delivery.flushTimer) {
        clearTimeout(delivery.flushTimer);
        delivery.flushTimer = undefined;
      }
      this.enqueueStreamFlush(delivery);
      return;
    }
    if (!delivery.flushTimer) {
      delivery.flushTimer = setTimeout(() => {
        delivery.flushTimer = undefined;
        if (!delivery.finished) {
          this.enqueueStreamFlush(delivery);
        }
      }, delivery.streamIntervalMs - elapsed);
    }
  }

  private enqueueStreamFlush(delivery: ActiveTurnDelivery): void {
    delivery.lastFlushAt = Date.now();
    const preview = this.renderDeliveryContent(delivery, false);
    const maxLen = Math.min(this.store.getConfig().global.maxChunkChars, 3500);
    const clipped = preview.length > maxLen ? preview.slice(0, maxLen - 20) + '\n…(生成中)' : preview;

    delivery.flushChain = delivery.flushChain.then(async () => {
      if (delivery.finished) return;
      try {
        if (!delivery.handle) {
          delivery.handle = await this.port.sendMessage(delivery.platform, {
            chatId: delivery.chatId,
            text: clipped,
            replyToMessageId: delivery.replyToMessageId,
            format: 'markdown',
            meta: { ...delivery.meta, streaming: true, streamFinish: false },
          });
        } else if (this.port.editMessage) {
          await this.port.editMessage(delivery.platform, delivery.handle, {
            chatId: delivery.chatId,
            text: clipped,
            replyToMessageId: delivery.replyToMessageId,
            format: 'markdown',
            meta: { ...delivery.meta, ...delivery.handle.meta, streaming: true, streamFinish: false },
          });
        }
      } catch (err) {
        this.ctx.logger.debug?.(`[dsh-imbot] Stream update ignored on ${delivery.platform}:`, err);
      }
    });
  }

  private async finalizeDelivery(delivery: ActiveTurnDelivery, finalText: string): Promise<void> {
    const { cleanText, attachments } = extractOutboundMediaDirectives(finalText);
    const maxChars = this.store.getConfig().global.maxChunkChars;
    const textToSend = cleanText || (attachments.length > 0 ? '' : finalText);
    const chunks = textToSend ? splitMessageChunks(textToSend, maxChars) : [];

    try {
      if (delivery.handle && this.port.editMessage) {
        await this.port.editMessage(delivery.platform, delivery.handle, {
          chatId: delivery.chatId,
          text: chunks[0] || (attachments.length > 0 ? `📎 已发送 ${attachments.length} 个附件` : '✅ 已完成。'),
          replyToMessageId: delivery.replyToMessageId,
          format: 'markdown',
          meta: { ...delivery.meta, ...delivery.handle.meta, streaming: false, streamFinish: true },
        });
        for (let i = 1; i < chunks.length; i++) {
          await this.port.sendMessage(delivery.platform, {
            chatId: delivery.chatId,
            text: chunks[i],
            format: 'markdown',
            meta: { ...delivery.meta, streaming: false, streamFinish: true },
          });
        }
        if (attachments.length > 0) {
          await this.port.sendMessage(delivery.platform, {
            chatId: delivery.chatId,
            text: '',
            attachments,
            replyToMessageId: delivery.replyToMessageId,
            format: 'markdown',
            meta: { ...delivery.meta, streaming: false, streamFinish: true },
          });
        }
        return;
      }
    } catch (err) {
      this.ctx.logger.warn(`[dsh-imbot] Failed final edit on ${delivery.platform}, falling back to send:`, err);
    }

    if (chunks.length > 0) {
      await this.sendChunked(delivery.platform, delivery.chatId, textToSend, delivery.replyToMessageId, {
        ...delivery.meta,
        streaming: false,
        streamFinish: true,
      });
    }
    if (attachments.length > 0) {
      await this.port.sendMessage(delivery.platform, {
        chatId: delivery.chatId,
        text: '',
        attachments,
        replyToMessageId: delivery.replyToMessageId,
        format: 'markdown',
        meta: { ...delivery.meta, streaming: false, streamFinish: true },
      });
    }
  }

  private async sendChunked(
    platform: PlatformId,
    chatId: string,
    text: string,
    replyToMessageId?: string,
    meta?: Record<string, unknown>,
  ): Promise<void> {
    const maxChars = this.store.getConfig().global.maxChunkChars;
    const chunks = splitMessageChunks(text, maxChars);
    for (let i = 0; i < chunks.length; i++) {
      await this.port.sendMessage(platform, {
        chatId,
        text: chunks[i],
        replyToMessageId: i === 0 ? replyToMessageId : undefined,
        format: 'markdown',
        meta,
      });
    }
  }

  private async buildUserMessage(msg: InboundMessage): Promise<DshUserMessage> {
    const prefix =
      msg.chatType === 'group' && msg.senderName ? `[${msg.senderName}]: ` : '';
    const content: DshContentBlock[] = [];
    const textLines: string[] = [];

    if (msg.text.trim()) {
      textLines.push(`${prefix}${msg.text.trim()}`);
    }

    const attachmentStore = this.getAttachments();
    const supportedRaster = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);

    if (msg.attachments && msg.attachments.length > 0) {
      const summaryLines: string[] = [];
      for (const att of msg.attachments) {
        const mime = att.mimeType || detectMimeType(att.data, att.filename || att.localPath);
        const parts = [`[${att.kind.toUpperCase()}]`];
        if (att.filename) parts.push(`文件名: ${att.filename}`);
        if (mime) parts.push(`类型: ${mime}`);
        if (att.size) parts.push(`大小: ${att.size}B`);
        if (att.durationSec) parts.push(`时长: ${att.durationSec}s`);
        if (att.localPath) parts.push(`本地路径: ${att.localPath}`);
        if (att.url && !att.localPath) parts.push(`URL: ${att.url}`);
        if (att.transcript) parts.push(`语音转文字: ${att.transcript}`);
        summaryLines.push(parts.join(' | '));

        // Attach raster images natively to DSH AttachmentStore so multimodal LLMs can see them directly
        if (att.kind === 'image' && attachmentStore && supportedRaster.has(mime)) {
          try {
            const bytes =
              att.data ?? (att.localPath && existsSync(att.localPath) ? new Uint8Array(await readFile(att.localPath)) : undefined);
            if (bytes && bytes.byteLength > 0) {
              const ref = await attachmentStore.saveImage({
                data: bytes,
                mediaType: mime as 'image/png' | 'image/jpeg' | 'image/webp' | 'image/gif',
                name: att.filename,
              });
              content.push({ type: 'image', attachment: ref });
            }
          } catch (err) {
            this.ctx.logger.warn('[dsh-imbot] Failed to commit inbound image to ctx.attachments:', err);
          }
        }
      }

      if (!msg.text.trim()) {
        textLines.push(`${prefix}用户发送了 ${msg.attachments.length} 个多媒体附件：`);
      } else {
        textLines.push('\n附带多媒体文件：');
      }
      textLines.push(...summaryLines);
    }

    const finalPrompt = textLines.join('\n').trim() || '(空消息)';
    content.unshift({ type: 'text', text: finalPrompt });

    return Object.freeze({
      id: `im-${randomUUID()}`,
      role: 'user' as const,
      content,
      source: {
        kind: 'user',
      },
    });
  }

  private getAgents() {
    return getOptionalService<NonNullable<DshContext['agents']>>(this.ctx, 'agents');
  }

  private getWorkspace() {
    return getWorkspaceService(this.ctx);
  }

  private getAgentPresets() {
    return getOptionalService<NonNullable<DshContext['agentPresets']>>(this.ctx, 'agentPresets');
  }

  private getDefaultModel() {
    return getOptionalService<NonNullable<DshContext['agentDefaultModel']>>(this.ctx, 'agentDefaultModel');
  }

  private getAttachments() {
    return getOptionalService<NonNullable<DshContext['attachments']>>(this.ctx, 'attachments');
  }

  private resolveWorkspacePath(binding?: ChatBinding, channelCfg?: BaseChannelConfig): string {
    const candidates = [
      binding?.workspacePath,
      channelCfg?.defaultWorkspace,
      this.store.getConfig().global.defaultWorkspace,
      this.getWorkspace()?.list()?.[0]?.path,
      process.cwd(),
    ];
    for (const c of candidates) {
      if (c && c.trim()) return resolve(c.trim());
    }
    return process.cwd();
  }

  private async composePresetSetup(presetId?: string): Promise<{
    agentPreset?: string;
    setup?: (agentCtx: DshContext) => Promise<void>;
  }> {
    const presets = this.getAgentPresets();
    if (!presets) return {};
    try {
      const resolved = await presets.resolve(presetId || undefined);
      return {
        agentPreset: resolved.id,
        setup: async (agentCtx) => {
          await presets.mount(agentCtx, resolved.id);
        },
      };
    } catch (err) {
      this.ctx.logger.warn('[dsh-imbot] Failed to resolve agent preset, continuing with host composition:', err);
      return {};
    }
  }

  private async ensureAgentForChat(
    msg: InboundMessage,
    channelCfg: BaseChannelConfig,
  ): Promise<{ agent: DshAgent; binding: ChatBinding }> {
    const agents = this.getAgents();
    if (!agents) {
      throw new Error('DSH agents 服务不可用（ctx.agents 未挂载）');
    }

    let binding = this.store.getBinding(msg.platform, msg.chatId);
    const cwd = this.resolveWorkspacePath(binding, channelCfg);
    const presetId = binding?.presetId || channelCfg.defaultPreset || this.store.getConfig().global.defaultPreset || undefined;

    const defaultSelection = this.getDefaultModel()?.currentSelection();
    const provider = binding?.provider || defaultSelection?.provider;
    const model = binding?.model || defaultSelection?.model;
    const agentOptions = {
      ...(provider ? { provider } : {}),
      ...(model ? { model } : {}),
    };

    if (binding) {
      const live = agents.get(binding.sessionId);
      if (live) {
        return { agent: live, binding };
      }
      // Try resuming persisted session
      try {
        const composed = await this.composePresetSetup(presetId);
        const handle = await agents.resume({
          resumeSessionId: binding.sessionId,
          agentOptions,
          setup: composed.setup,
        });
        this.ownedHandles.set(binding.sessionId, handle);
        return { agent: handle.agent, binding };
      } catch (err) {
        this.ctx.logger.warn(
          `[dsh-imbot] Could not resume session ${binding.sessionId}, creating fresh session:`,
          err,
        );
      }
    }

    // Create a fresh session & register workspace if available
    if (!existsSync(cwd)) {
      await mkdir(cwd, { recursive: true });
    }
    const wsSvc = this.getWorkspace();
    let workspaceEntity: import('../shared/types.js').DshWorkspace | undefined;
    if (wsSvc) {
      try {
        workspaceEntity = await wsSvc.create(cwd);
      } catch {
        // workspace creation failure is non-fatal
      }
    }
    const effectiveCwd = workspaceEntity?.path || cwd;

    const sessionId = `imbot-${msg.platform}-${randomUUID().slice(0, 12)}`;
    const composed = await this.composePresetSetup(presetId);
    const handle = await agents.create({
      sessionId,
      meta: {
        cwd: effectiveCwd,
        ...(composed.agentPreset ? { agentPreset: composed.agentPreset } : {}),
      },
      agentOptions,
      setup: composed.setup,
    });
    this.ownedHandles.set(sessionId, handle);

    // Explicitly attach the published session to its Workspace entity so DSH sidebar groups it under the workspace instead of "未分组"
    if (workspaceEntity && typeof workspaceEntity.attachSession === 'function') {
      try {
        await workspaceEntity.attachSession(sessionId);
      } catch (err) {
        this.ctx.logger.warn(
          `[dsh-imbot] Failed to attach session ${sessionId} to workspace ${workspaceEntity.id}:`,
          err,
        );
      }
    }

    binding = await this.store.upsertBinding({
      platform: msg.platform,
      chatId: msg.chatId,
      chatType: msg.chatType,
      sessionId,
      workspacePath: effectiveCwd,
      presetId: composed.agentPreset ?? presetId,
      provider: binding?.provider,
      model: binding?.model,
    });

    return { agent: handle.agent, binding };
  }

  // ── CommandHost implementation ─────────────────────────────────────────────

  async resetChatSession(msg: InboundMessage): Promise<string> {
    const existing = this.store.getBinding(msg.platform, msg.chatId);
    if (existing) {
      const handle = this.ownedHandles.get(existing.sessionId);
      this.ownedHandles.delete(existing.sessionId);
      this.detachAgentListeners(existing.sessionId);
      this.activeDeliveries.delete(existing.sessionId);
      this.lastHandledSeqBySession.delete(existing.sessionId);
      if (handle) {
        await handle.dispose().catch(() => {});
      }
      await this.store.deleteBinding(msg.platform, msg.chatId);
    }
    return '🆕 已重置当前对话会话，下一条消息将在全新上下文中开始。';
  }

  async stopChatAgent(msg: InboundMessage): Promise<string> {
    const binding = this.store.getBinding(msg.platform, msg.chatId);
    if (!binding) return '当前没有正在运行的会话。';
    const live = this.getAgents()?.get(binding.sessionId);
    if (!live || live.status !== 'running') {
      return '当前会话处于空闲状态，无需中止。';
    }
    live.cancel({ kind: 'user' });
    return '⏹️ 已发送中止信号。';
  }

  async switchWorkspace(msg: InboundMessage, target: string): Promise<string> {
    const wsSvc = this.getWorkspace();
    const list = wsSvc?.list() ?? [];
    let resolvedPath = target;
    const num = Number(target);
    if (Number.isInteger(num) && num >= 1 && num <= list.length) {
      resolvedPath = list[num - 1].path;
    } else {
      resolvedPath = resolve(target);
    }
    if (!existsSync(resolvedPath)) {
      return `❌ 目录不存在：\`${resolvedPath}\``;
    }
    if (wsSvc) {
      await wsSvc.create(resolvedPath).catch(() => {});
    }

    const prev = this.store.getBinding(msg.platform, msg.chatId);
    if (prev) {
      const handle = this.ownedHandles.get(prev.sessionId);
      this.ownedHandles.delete(prev.sessionId);
      if (handle) await handle.dispose().catch(() => {});
    }

    await this.store.upsertBinding({
      platform: msg.platform,
      chatId: msg.chatId,
      chatType: msg.chatType,
      sessionId: `imbot-${msg.platform}-${randomUUID().slice(0, 12)}`,
      workspacePath: resolvedPath,
      presetId: prev?.presetId,
      provider: prev?.provider,
      model: prev?.model,
    });
    return `📁 工作区已切换为 \`${resolvedPath}\`（新对话将在此目录运行）。`;
  }

  async switchModel(msg: InboundMessage, target: string): Promise<string> {
    const prev = this.store.getBinding(msg.platform, msg.chatId);
    const channelCfg = this.store.getChannelConfig(msg.platform) as BaseChannelConfig;
    const def = this.getDefaultModel()?.currentSelection();

    let provider = prev?.provider || def?.provider;
    let model = target.trim();
    if (target.includes('/')) {
      const idx = target.indexOf('/');
      provider = target.slice(0, idx).trim();
      model = target.slice(idx + 1).trim();
    }
    if (!model) return '❌ 请提供模型名称，例如 `/model deepseek/deepseek-chat`。';

    if (prev) {
      const handle = this.ownedHandles.get(prev.sessionId);
      this.ownedHandles.delete(prev.sessionId);
      if (handle) await handle.dispose().catch(() => {});
    }

    await this.store.upsertBinding({
      platform: msg.platform,
      chatId: msg.chatId,
      chatType: msg.chatType,
      sessionId: prev?.sessionId || `imbot-${msg.platform}-${randomUUID().slice(0, 12)}`,
      workspacePath: this.resolveWorkspacePath(prev, channelCfg),
      presetId: prev?.presetId,
      provider,
      model,
    });
    return `🧠 模型已切换为 \`${provider ? `${provider}/` : ''}${model}\`。`;
  }

  async switchPreset(msg: InboundMessage, target: string): Promise<string> {
    const prev = this.store.getBinding(msg.platform, msg.chatId);
    const channelCfg = this.store.getChannelConfig(msg.platform) as BaseChannelConfig;
    if (prev) {
      const handle = this.ownedHandles.get(prev.sessionId);
      this.ownedHandles.delete(prev.sessionId);
      if (handle) await handle.dispose().catch(() => {});
    }
    await this.store.upsertBinding({
      platform: msg.platform,
      chatId: msg.chatId,
      chatType: msg.chatType,
      sessionId: `imbot-${msg.platform}-${randomUUID().slice(0, 12)}`,
      workspacePath: this.resolveWorkspacePath(prev, channelCfg),
      presetId: target.trim(),
      provider: prev?.provider,
      model: prev?.model,
    });
    return `🧩 Agent 预设已切换为 \`${target.trim()}\`。`;
  }

  async sendLocalMedia(msg: InboundMessage, kind: MediaKind, target: string): Promise<string> {
    const isUrl = /^https?:\/\//i.test(target);
    let attachment: MediaAttachment;
    if (isUrl) {
      attachment = { kind, url: target };
    } else {
      const abs = resolve(target);
      if (!existsSync(abs)) {
        return `❌ 文件不存在：\`${abs}\``;
      }
      attachment = {
        kind,
        localPath: abs,
        filename: basename(abs),
        mimeType: detectMimeType(undefined, abs),
      };
    }

    await this.port.sendMessage(msg.platform, {
      chatId: msg.chatId,
      text: '',
      attachments: [attachment],
      replyToMessageId: msg.messageId,
      meta: msg.meta,
    });
    return `✅ 已发送 ${kind} 附件：\`${attachment.filename || target}\``;
  }

  async getChatStatus(msg: InboundMessage): Promise<string> {
    const binding = this.store.getBinding(msg.platform, msg.chatId);
    const live = binding ? this.getAgents()?.get(binding.sessionId) : undefined;
    const def = this.getDefaultModel()?.currentSelection();
    const pending = this.approvals
      .listPending()
      .filter((a) => a.platform === msg.platform && a.chatId === msg.chatId);

    return [
      '📊 **DeepSeek Harness 会话状态**',
      `• 渠道：\`${msg.platform}\` | 会话键：\`${msg.chatId}\``,
      `• Session ID：\`${binding?.sessionId ?? '(尚未创建)'}\``,
      `• 运行状态：\`${live ? live.status : '未激活'}\``,
      `• 工作区：\`${binding?.workspacePath ?? this.resolveWorkspacePath(binding, this.store.getChannelConfig(msg.platform))}\``,
      `• 模型：\`${binding?.provider ?? def?.provider ?? '默认'}/${binding?.model ?? def?.model ?? '默认'}\``,
      `• 预设：\`${binding?.presetId ?? '默认'}\``,
      `• 待审批工具：${pending.length === 0 ? '无' : pending.map((p) => `#${p.id}(${p.toolName})`).join(', ')}`,
    ].join('\n');
  }
}
