import { PLATFORM_DESCRIPTORS } from '../shared/defaults.js';
import {
  PLATFORMS,
  type DshContext,
  type ImBotConfig,
  type MediaKind,
  type PlatformId,
} from '../shared/types.js';
import type { ApiChannelController } from './api.js';
import type { ApprovalBridge } from './approval.js';
import type { ImBotStore } from './store.js';
import { getOptionalService } from './utils.js';

export type ImBotRpcResult =
  | { ok: true; value: unknown }
  | { ok: false; error: { code: 'internal' | 'bad-request'; message: string; details: Record<string, unknown> } };

function isPlatformId(value: unknown): value is PlatformId {
  return typeof value === 'string' && (PLATFORMS as readonly string[]).includes(value);
}

function ok(value: unknown): ImBotRpcResult {
  return { ok: true, value };
}

function fail(message: string, code: 'internal' | 'bad-request' = 'internal'): ImBotRpcResult {
  return { ok: false, error: { code, message, details: {} } };
}

/**
 * Transport-agnostic RPC dispatcher shared by:
 * - `ctx.connection.rpc.handle('/imbot', ...)` (DSH Web + Desktop Electron)
 * - `ctx.connection.fetch.register('/api/imbot.rpc', ...)` (DSH 0.2.2+ fetch router)
 */
export async function dispatchImBotRpc(params: {
  ctx: DshContext;
  store: ImBotStore;
  approvals: ApprovalBridge;
  controller: ApiChannelController;
  getLogs?: () => import('../shared/types.js').ImBotLogEntry[];
  ensureReady: () => Promise<void>;
  endpoint: string;
  payload: unknown;
}): Promise<ImBotRpcResult> {
  const { ctx, store, approvals, controller, getLogs, ensureReady, endpoint } = params;
  const body = (params.payload && typeof params.payload === 'object' ? params.payload : {}) as Record<string, any>;

  try {
    await ensureReady();

    switch (endpoint) {
      case 'state': {
        const agentPresetsSvc = getOptionalService<NonNullable<DshContext['agentPresets']>>(ctx, 'agentPresets');
        const workspaceSvc = getOptionalService<NonNullable<DshContext['workspace']>>(ctx, 'workspace');
        const defaultModelSvc = getOptionalService<NonNullable<DshContext['agentDefaultModel']>>(ctx, 'agentDefaultModel');
        const presets = (await agentPresetsSvc?.list().catch(() => [])) ?? [];
        const workspaces = workspaceSvc?.list() ?? [];
        const defaultModel = defaultModelSvc?.currentSelection();
        return ok({
          config: store.getConfig(),
          statuses: controller.getStatuses(),
          bindings: store.listBindings(),
          approvals: approvals.listPending(),
          descriptors: PLATFORM_DESCRIPTORS,
          workspaces,
          presets,
          defaultModel,
          logs: getLogs?.() ?? [],
        });
      }

      case 'config.global.update': {
        const updated = await store.updateConfig({ global: body as ImBotConfig['global'] });
        return ok(updated.global);
      }

      case 'channel.update': {
        if (!isPlatformId(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, 'bad-request');
        const patch = (body.patch && typeof body.patch === 'object' ? body.patch : {}) as Record<string, unknown>;
        const saved = await store.updateChannelConfig(body.platform, patch as never);
        if (saved.enabled) {
          await controller.restartChannel(body.platform);
        } else {
          await controller.stopChannel(body.platform);
        }
        return ok({
          config: saved,
          status: controller.getStatuses()[body.platform],
        });
      }

      case 'channel.start': {
        if (!isPlatformId(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, 'bad-request');
        await store.updateChannelConfig(body.platform, { enabled: true } as never);
        await controller.startChannel(body.platform);
        return ok(controller.getStatuses()[body.platform]);
      }

      case 'channel.stop': {
        if (!isPlatformId(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, 'bad-request');
        await store.updateChannelConfig(body.platform, { enabled: false } as never);
        await controller.stopChannel(body.platform);
        return ok(controller.getStatuses()[body.platform]);
      }

      case 'channel.qr': {
        if (!isPlatformId(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, 'bad-request');
        const qr = await controller.startQrLogin(body.platform);
        return ok(qr);
      }

      case 'channel.test': {
        if (!isPlatformId(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, 'bad-request');
        if (!body.chatId) return fail('chatId is required', 'bad-request');
        await controller.sendTestMessage(
          body.platform,
          String(body.chatId),
          String(body.text || '👋 Hello from DeepSeek Harness (dsh-imbot)!'),
        );
        return ok({ sent: true });
      }

      case 'channel.media': {
        if (!isPlatformId(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, 'bad-request');
        if (!body.chatId || (!body.localPath && !body.url && !body.base64)) {
          return fail('chatId and one of localPath/url/base64 are required', 'bad-request');
        }
        await controller.sendMediaMessage(
          body.platform,
          String(body.chatId),
          {
            kind: (body.kind || 'file') as MediaKind,
            localPath: body.localPath ? String(body.localPath) : undefined,
            url: body.url ? String(body.url) : undefined,
            data: body.base64 ? new Uint8Array(Buffer.from(String(body.base64), 'base64')) : undefined,
            filename: body.filename ? String(body.filename) : undefined,
            mimeType: body.mimeType ? String(body.mimeType) : undefined,
            caption: body.caption ? String(body.caption) : undefined,
          },
          body.caption ? String(body.caption) : undefined,
        );
        return ok({ sent: true });
      }

      case 'binding.delete': {
        if (!isPlatformId(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, 'bad-request');
        if (!body.chatId) return fail('chatId is required', 'bad-request');
        const deleted = await store.deleteBinding(body.platform, String(body.chatId));
        return ok({ deleted });
      }

      case 'approval.decide': {
        if (!body.id || (body.decision !== 'approved' && body.decision !== 'rejected')) {
          return fail('id and decision (approved|rejected) are required', 'bad-request');
        }
        const res = approvals.decide(String(body.id), body.decision);
        if (!res.ok) return fail(res.message, 'bad-request');
        return ok({ message: res.message });
      }

      default:
        return fail(`Unknown RPC endpoint: ${endpoint}`, 'bad-request');
    }
  } catch (err) {
    ctx.logger.error(`[dsh-imbot] RPC error (${endpoint}):`, err);
    return fail(err instanceof Error ? err.message : String(err), 'internal');
  }
}
