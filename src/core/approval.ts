import { randomBytes } from 'node:crypto';
import type {
  ApprovalCallbackEvent,
  DshApprovalOutcome,
  DshApprovalRequest,
  DshContext,
  PendingApprovalSummary,
  PlatformId,
} from '../shared/types.js';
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

interface PendingEntry {
  summary: PendingApprovalSummary;
  resolve: (outcome: DshApprovalOutcome) => void;
  timer: ReturnType<typeof setTimeout>;
  meta?: Record<string, unknown>;
}

/**
 * Bridges DSH `approval/request` waterfall events to the owning IM chat.
 * Supports both interactive buttons (Telegram/Slack/Discord/Feishu/WhatsApp)
 * and text commands (`/approve <id>` / `/reject <id>`).
 */
export class ApprovalBridge {
  private readonly pending = new Map<string, PendingEntry>();
  private readonly lastMetaByChat = new Map<string, Record<string, unknown>>();

  constructor(
    private readonly ctx: DshContext,
    private readonly store: ImBotStore,
    private readonly sender: ApprovalSender,
  ) {}

  /** Remember recent reply metadata (e.g. WeChat context_token, DingTalk sessionWebhook) for proactive approval messages. */
  rememberChatMeta(platform: PlatformId, chatId: string, meta?: Record<string, unknown>): void {
    if (!meta) return;
    this.lastMetaByChat.set(`${platform}:${chatId}`, meta);
  }

  /** Register Cordis waterfall listener on `approval/request`. */
  install(): () => void {
    return this.ctx.on(
      'approval/request',
      async (req: DshApprovalRequest, next: () => Promise<DshApprovalOutcome>) => {
        const cfg = this.store.getConfig().global;
        if (!cfg.remoteApprovalEnabled) {
          return next();
        }
        const sessionId = req.agent?.id ?? req.agent?.session?.id;
        if (!sessionId) return next();

        const binding = this.store.findBindingBySessionId(sessionId);
        if (!binding) {
          // Session is not owned by an IM chat; let Web UI / other answerers handle it
          return next();
        }

        const id = randomBytes(4).toString('hex');
        const timeoutMs = Math.max(15, cfg.approvalTimeoutSec) * 1000;
        const now = Date.now();
        const summary: PendingApprovalSummary = {
          id,
          platform: binding.platform,
          chatId: binding.chatId,
          sessionId,
          toolName: req.toolName,
          reason: req.reason,
          createdAt: now,
          expiresAt: now + timeoutMs,
        };

        const meta = this.lastMetaByChat.get(`${binding.platform}:${binding.chatId}`);

        return new Promise<DshApprovalOutcome>((resolve) => {
          const cleanup = () => {
            const entry = this.pending.get(id);
            if (!entry) return;
            clearTimeout(entry.timer);
            this.pending.delete(id);
            req.signal?.removeEventListener('abort', onAbort);
          };

          const finish = (outcome: DshApprovalOutcome) => {
            cleanup();
            resolve(outcome);
          };

          const onAbort = () => {
            finish('cancelled');
          };

          const timer = setTimeout(() => {
            this.ctx.logger.warn(`[dsh-imbot] Approval ${id} timed out (${req.toolName})`);
            void this.sender
              .sendNotice({
                platform: binding.platform,
                chatId: binding.chatId,
                text: `⏱️ 审批 #${id}（工具 \`${req.toolName}\`）已超时，已自动拒绝。`,
                meta,
              })
              .catch(() => {});
            finish('rejected');
          }, timeoutMs);

          this.pending.set(id, { summary, resolve: finish, timer, meta });
          req.signal?.addEventListener('abort', onAbort, { once: true });

          void this.sender
            .sendApprovalPrompt({
              platform: binding.platform,
              chatId: binding.chatId,
              approval: summary,
              meta,
            })
            .catch((err) => {
              this.ctx.logger.error(`[dsh-imbot] Failed to deliver approval prompt ${id}:`, err);
              finish('unavailable');
            });
        });
      },
    );
  }

  /** Resolve a pending approval by ID (or the latest pending approval for a chat when ID is omitted). */
  decide(
    approvalId: string | undefined,
    decision: 'approved' | 'rejected',
    scope?: { platform: PlatformId; chatId: string },
  ): { ok: boolean; entry?: PendingApprovalSummary; message: string } {
    let target: PendingEntry | undefined;

    if (approvalId) {
      target = this.pending.get(approvalId.trim());
      if (target && scope && (target.summary.platform !== scope.platform || target.summary.chatId !== scope.chatId)) {
        return { ok: false, message: `审批 #${approvalId} 不属于当前会话。` };
      }
    } else if (scope) {
      // Pick the latest pending approval for this chat
      const matches = [...this.pending.values()]
        .filter((e) => e.summary.platform === scope.platform && e.summary.chatId === scope.chatId)
        .sort((a, b) => b.summary.createdAt - a.summary.createdAt);
      target = matches[0];
    }

    if (!target) {
      return {
        ok: false,
        message: approvalId ? `未找到待处理的审批 #${approvalId}（可能已处理或已超时）。` : '当前会话没有待处理的工具审批请求。',
      };
    }

    const summary = target.summary;
    const outcome: DshApprovalOutcome = decision === 'approved' ? 'allowed-once' : 'rejected';
    target.resolve(outcome);
    return {
      ok: true,
      entry: summary,
      message:
        decision === 'approved'
          ? `✅ 已批准工具调用 \`${summary.toolName}\`（#${summary.id}）。`
          : `❌ 已拒绝工具调用 \`${summary.toolName}\`（#${summary.id}）。`,
    };
  }

  /** Handle interactive button callback from an IM adapter. */
  async handleCallback(event: ApprovalCallbackEvent): Promise<string> {
    const res = this.decide(event.approvalId, event.decision, {
      platform: event.platform,
      chatId: event.chatId,
    });
    return res.message;
  }

  listPending(): PendingApprovalSummary[] {
    return [...this.pending.values()]
      .map((e) => ({ ...e.summary }))
      .sort((a, b) => b.createdAt - a.createdAt);
  }

  dispose(): void {
    for (const entry of this.pending.values()) {
      clearTimeout(entry.timer);
      entry.resolve('cancelled');
    }
    this.pending.clear();
  }
}
