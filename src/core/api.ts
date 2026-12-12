import type { IncomingMessage, ServerResponse } from 'node:http';
import { PLATFORM_DESCRIPTORS } from '../shared/defaults.js';
import { PLATFORMS, type DshContext, type ImBotConfig, type PlatformId } from '../shared/types.js';
import type { ApprovalBridge } from './approval.js';
import type { ImBotStore } from './store.js';
import { getOptionalService, getWorkspaceService, readHttpBody, safeStringEqual } from './utils.js';

export interface ApiChannelController {
  getStatuses(): Record<PlatformId, import('../shared/types.js').ChannelStatusSnapshot>;
  startChannel(platform: PlatformId): Promise<void>;
  stopChannel(platform: PlatformId): Promise<void>;
  restartChannel(platform: PlatformId): Promise<void>;
  startQrLogin(platform: PlatformId): Promise<import('../shared/types.js').QrLoginState>;
  sendTestMessage(platform: PlatformId, chatId: string, text: string): Promise<void>;
  sendMediaMessage(
    platform: PlatformId,
    chatId: string,
    attachment: import('../shared/types.js').MediaAttachment,
    caption?: string,
  ): Promise<void>;
  handleWebhook(platform: PlatformId, req: IncomingMessage, res: ServerResponse): Promise<void>;
  handleUpgrade?(path: string, req: IncomingMessage, socket: import('node:stream').Duplex, head: Buffer): Promise<void>;
}

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  });
  res.end(payload);
}

function isPlatformId(value: string): value is PlatformId {
  return (PLATFORMS as readonly string[]).includes(value);
}

/**
 * Mounts `/api/imbot/*` REST management API + `/api/imbot/webhook/:platform` callbacks
 * onto DSH's `ctx.httpServer`.
 */
export function registerImBotHttpRoutes(params: {
  ctx: DshContext;
  prefix: string;
  store: ImBotStore;
  approvals: ApprovalBridge;
  controller: ApiChannelController;
  getLogs?: () => import('../shared/types.js').ImBotLogEntry[];
  ensureReady?: () => Promise<void>;
}): () => void {
  const { ctx, store, approvals, controller, getLogs, ensureReady } = params;
  const prefix = params.prefix.replace(/\/+$/, '') || '/api/imbot';
  const httpServer =
    getOptionalService<NonNullable<DshContext['webServer']>>(ctx, 'webServer') ??
    getOptionalService<NonNullable<DshContext['httpServer']>>(ctx, 'httpServer');

  if (!httpServer) {
    ctx.logger.warn('[dsh-imbot] ctx.webServer / ctx.httpServer unavailable; Web UI API and Webhook routes disabled.');
    return () => {};
  }

  const disposers: Array<() => void> = [];

  const checkAdminAuth = (req: IncomingMessage): boolean => {
    const adminToken = store.getConfig().global.adminToken.trim();
    if (adminToken) {
      const auth = String(req.headers.authorization ?? '');
      const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : String(req.headers['x-imbot-token'] ?? '');
      if (!token || !safeStringEqual(token, adminToken)) return false;
    }
    // Same-origin fence against cross-site browser CSRF
    const secFetchSite = String(req.headers['sec-fetch-site'] ?? '');
    if (secFetchSite === 'cross-site') return false;
    return true;
  };

  disposers.push(
    httpServer.register({
      kind: 'prefix',
      path: prefix,
      // On DSH 0.3.0+, WebServer defaults to `required` auth; allow external IM platforms to hit signed webhooks
      auth: (req) => (req.url.pathname.startsWith(`${prefix}/webhook/`) ? 'anonymous' : 'required'),
      handler: async (req, res) => {
        if (ensureReady) {
          await ensureReady();
        }
        const url = new URL(req.url ?? '/', 'http://127.0.0.1');
        const subPath = url.pathname.slice(prefix.length) || '/';
        const method = (req.method ?? 'GET').toUpperCase();

        // 1. Public webhook routes: /api/imbot/webhook/:platform (verified by each platform's own crypto/token)
        const webhookMatch = subPath.match(/^\/webhook\/([a-z0-9_-]+)\/?$/i);
        if (webhookMatch) {
          const platform = webhookMatch[1].toLowerCase();
          if (!isPlatformId(platform)) {
            sendJson(res, 404, { ok: false, error: `Unknown platform: ${platform}` });
            return;
          }
          try {
            await controller.handleWebhook(platform, req, res);
          } catch (err) {
            ctx.logger.error(`[dsh-imbot] Webhook error (${platform}):`, err);
            if (!res.headersSent) {
              sendJson(res, 500, { ok: false, error: err instanceof Error ? err.message : String(err) });
            }
          }
          return;
        }

        // 2. Protected management routes for DSH Web UI
        if (!checkAdminAuth(req)) {
          sendJson(res, 403, { ok: false, error: 'Forbidden' });
          return;
        }

        try {
          // GET /api/imbot/state
          if (method === 'GET' && subPath === '/state') {
            const agentPresetsSvc = getOptionalService<NonNullable<DshContext['agentPresets']>>(ctx, 'agentPresets');
            const workspaceSvc = getWorkspaceService(ctx);
            const defaultModelSvc = getOptionalService<NonNullable<DshContext['agentDefaultModel']>>(ctx, 'agentDefaultModel');
            const presets = (await agentPresetsSvc?.list().catch(() => [])) ?? [];
            const workspaces = workspaceSvc?.list() ?? [];
            const defaultModel = defaultModelSvc?.currentSelection();
            sendJson(res, 200, {
              ok: true,
              data: {
                config: store.getConfig(),
                statuses: controller.getStatuses(),
                bindings: store.listBindings(),
                approvals: approvals.listPending(),
                descriptors: PLATFORM_DESCRIPTORS,
                workspaces,
                presets,
                defaultModel,
                logs: getLogs ? getLogs() : [],
              },
            });
            return;
          }

          // GET /api/imbot/logs
          if (method === 'GET' && subPath === '/logs') {
            sendJson(res, 200, { ok: true, data: getLogs ? getLogs() : [] });
            return;
          }

          // PUT /api/imbot/config/global
          if (method === 'PUT' && subPath === '/config/global') {
            const raw = await readHttpBody(req);
            const body = JSON.parse(raw.toString('utf8')) as Partial<ImBotConfig['global']>;
            const updated = await store.updateConfig({ global: body as ImBotConfig['global'] });
            sendJson(res, 200, { ok: true, data: updated.global });
            return;
          }

          // Channel routes: /channels/:platform[/action]
          const chanMatch = subPath.match(/^\/channels\/([a-z0-9_-]+)(?:\/([a-z0-9_-]+))?\/?$/i);
          if (chanMatch) {
            const platform = chanMatch[1].toLowerCase();
            const action = chanMatch[2]?.toLowerCase();
            if (!isPlatformId(platform)) {
              sendJson(res, 404, { ok: false, error: `Unknown platform: ${platform}` });
              return;
            }

            if (method === 'PUT' && !action) {
              const raw = await readHttpBody(req);
              const patch = JSON.parse(raw.toString('utf8')) as Record<string, unknown>;
              const saved = await store.updateChannelConfig(platform, patch as never);
              if (saved.enabled) {
                await controller.restartChannel(platform);
              } else {
                await controller.stopChannel(platform);
              }
              sendJson(res, 200, {
                ok: true,
                data: {
                  config: saved,
                  status: controller.getStatuses()[platform],
                },
              });
              return;
            }

            if (method === 'POST' && action === 'start') {
              await store.updateChannelConfig(platform, { enabled: true } as never);
              await controller.startChannel(platform);
              sendJson(res, 200, { ok: true, data: controller.getStatuses()[platform] });
              return;
            }

            if (method === 'POST' && action === 'stop') {
              await store.updateChannelConfig(platform, { enabled: false } as never);
              await controller.stopChannel(platform);
              sendJson(res, 200, { ok: true, data: controller.getStatuses()[platform] });
              return;
            }

            if (method === 'POST' && action === 'qr') {
              const qr = await controller.startQrLogin(platform);
              sendJson(res, 200, { ok: true, data: qr });
              return;
            }

            if (method === 'POST' && action === 'test') {
              const raw = await readHttpBody(req);
              const body = JSON.parse(raw.toString('utf8')) as { chatId?: string; text?: string };
              if (!body.chatId) {
                sendJson(res, 400, { ok: false, error: 'chatId is required' });
                return;
              }
              await controller.sendTestMessage(
                platform,
                body.chatId,
                body.text || '👋 Hello from DeepSeek Harness (dsh-imbot)!',
              );
              sendJson(res, 200, { ok: true });
              return;
            }

            if (method === 'POST' && action === 'media') {
              const raw = await readHttpBody(req, 30 * 1024 * 1024);
              const body = JSON.parse(raw.toString('utf8')) as {
                chatId?: string;
                kind?: import('../shared/types.js').MediaKind;
                localPath?: string;
                url?: string;
                base64?: string;
                filename?: string;
                mimeType?: string;
                caption?: string;
              };
              if (!body.chatId || (!body.localPath && !body.url && !body.base64)) {
                sendJson(res, 400, { ok: false, error: 'chatId and one of localPath/url/base64 are required' });
                return;
              }
              await controller.sendMediaMessage(
                platform,
                body.chatId,
                {
                  kind: body.kind || 'file',
                  localPath: body.localPath,
                  url: body.url,
                  data: body.base64 ? new Uint8Array(Buffer.from(body.base64, 'base64')) : undefined,
                  filename: body.filename,
                  mimeType: body.mimeType,
                  caption: body.caption,
                },
                body.caption,
              );
              sendJson(res, 200, { ok: true });
              return;
            }
          }

          // DELETE /api/imbot/bindings/:platform/:chatId
          const bindMatch = subPath.match(/^\/bindings\/([a-z0-9_-]+)\/(.+)$/i);
          if (method === 'DELETE' && bindMatch) {
            const platform = bindMatch[1].toLowerCase();
            const chatId = decodeURIComponent(bindMatch[2]);
            if (!isPlatformId(platform)) {
              sendJson(res, 404, { ok: false, error: `Unknown platform: ${platform}` });
              return;
            }
            const deleted = await store.deleteBinding(platform, chatId);
            sendJson(res, 200, { ok: true, data: { deleted } });
            return;
          }

          // POST /api/imbot/approvals/:id/decide
          const approveMatch = subPath.match(/^\/approvals\/([a-z0-9_-]+)\/decide\/?$/i);
          if (method === 'POST' && approveMatch) {
            const raw = await readHttpBody(req);
            const body = JSON.parse(raw.toString('utf8')) as { decision?: 'approved' | 'rejected' };
            if (body.decision !== 'approved' && body.decision !== 'rejected') {
              sendJson(res, 400, { ok: false, error: 'decision must be approved or rejected' });
              return;
            }
            const result = approvals.decide(approveMatch[1], body.decision);
            sendJson(res, result.ok ? 200 : 404, { ok: result.ok, message: result.message });
            return;
          }

          sendJson(res, 404, { ok: false, error: `Not found: ${method} ${subPath}` });
        } catch (err) {
          ctx.logger.error(`[dsh-imbot] API error (${method} ${subPath}):`, err);
          sendJson(res, 500, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
      },
    }),
  );

  // Register OneBot v11 Reverse WebSocket upgrade path on DSH httpServer if available
  if (httpServer.registerUpgrade && controller.handleUpgrade) {
    const onebotPath = `${prefix}/onebot`;
    disposers.push(
      httpServer.registerUpgrade({
        path: onebotPath,
        auth: 'anonymous',
        handler: async (req, socket, head) => {
          await controller.handleUpgrade!(onebotPath, req, socket, head);
        },
      }),
    );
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
