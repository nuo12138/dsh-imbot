import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { DshImBridge, type OutboundAdapterPort } from '../src/core/bridge.js';
import { ImBotStore } from '../src/core/store.js';
import type {
  DshAgent,
  DshApprovalOutcome,
  DshApprovalRequest,
  DshContext,
  DshSessionEvent,
  DshUserMessage,
  OutboundMessage,
  PlatformId,
  SentMessageHandle,
} from '../src/shared/types.js';

function createMockDshContext(workspacePath: string) {
  const listeners = new Map<string, Array<(...args: any[]) => any>>();
  const agentsMap = new Map<string, DshAgent>();
  const sentPrompts: Array<{ sessionId: string; message: DshUserMessage }> = [];
  const attachedSessions: string[] = [];

  const emit = (event: string, ...args: any[]) => {
    for (const fn of listeners.get(event) ?? []) {
      fn(...args);
    }
  };

  const runApprovalWaterfall = async (req: DshApprovalRequest): Promise<DshApprovalOutcome> => {
    const fns = listeners.get('approval/request') ?? [];
    let idx = 0;
    const next = async (): Promise<DshApprovalOutcome> => {
      if (idx >= fns.length) return 'unavailable';
      const fn = fns[idx++];
      return fn(req, next);
    };
    return next();
  };

  const ctx: DshContext = {
    logger: {
      info() {},
      warn() {},
      error() {},
      debug() {},
    },
    workspaceRegistry: {
      list: () => [{ id: 'ws-1', path: workspacePath, title: 'Demo Workspace' }],
      get: (id) => (id === 'ws-1' ? { id: 'ws-1', path: workspacePath, title: 'Demo Workspace' } : undefined),
      create: async (p) => ({
        id: 'ws-1',
        path: p,
        async attachSession(sid: string) {
          assert.ok(agentsMap.has(sid), 'attachSession must run after agents.create publishes the live session');
          attachedSessions.push(sid);
        },
      }),
    },
    agentDefaultModel: {
      currentSelection: () => ({ provider: 'deepseek', model: 'deepseek-chat' }),
    },
    agents: {
      get: (id) => agentsMap.get(id),
      list: () => [...agentsMap.values()],
      create: async ({ sessionId, meta, agentOptions, setup }) => {
        if (setup) await setup(ctx);
        const session = { id: sessionId, header: { cwd: meta?.cwd, agentPreset: meta?.agentPreset } };
        let status: 'idle' | 'running' = 'idle';
        const agent: DshAgent = {
          id: sessionId,
          get status() {
            return status;
          },
          session,
          ctx,
          options: agentOptions,
          cancel() {
            status = 'idle';
            emit('session/event', session, { type: 'turn/end', reason: { kind: 'aborted', reason: { kind: 'user' } } });
          },
          async whenIdle() {},
          followup(message) {
            status = 'running';
            sentPrompts.push({ sessionId, message });
          },
          steer(message) {
            sentPrompts.push({ sessionId, message });
          },
        };
        agentsMap.set(sessionId, agent);
        return {
          agent,
          async dispose() {
            agentsMap.delete(sessionId);
          },
        };
      },
      resume: async () => {
        throw new Error('no persisted session in mock');
      },
    },
    effect(cb) {
      const d = cb();
      return () => {
        if (typeof d === 'function') d();
      };
    },
    on(event, fn) {
      const arr = listeners.get(event) ?? [];
      arr.push(fn);
      listeners.set(event, arr);
      return () => {
        const list = listeners.get(event);
        if (!list) return;
        const i = list.indexOf(fn);
        if (i >= 0) list.splice(i, 1);
      };
    },
  };

  const emitSessionEvent = (sessionId: string, ev: DshSessionEvent) => {
    const ag = agentsMap.get(sessionId);
    if (!ag) throw new Error(`No mock agent ${sessionId}`);
    emit('session/event', ag.session, ev);
  };

  return { ctx, sentPrompts, attachedSessions, emitSessionEvent, runApprovalWaterfall, emit };
}

test('DshImBridge: slash commands, streaming delivery, access policy, and remote tool approvals', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-bridge-'));
  try {
    const store = new ImBotStore(join(dir, 'store'));
    await store.load();
    await store.updateChannelConfig('telegram', {
      enabled: true,
      botToken: 'dummy',
      streaming: true,
      streamIntervalMs: 50,
      dmPolicy: 'allowlist',
      allowUsers: ['u1'],
      groupPolicy: 'mention',
    });

    const sent: Array<{ platform: PlatformId; message: OutboundMessage; edited?: boolean }> = [];
    let msgSeq = 1;
    const port: OutboundAdapterPort = {
      async sendMessage(platform, message): Promise<SentMessageHandle> {
        sent.push({ platform, message });
        return { messageId: `m-${msgSeq++}` };
      },
      async editMessage(platform, _handle, message) {
        sent.push({ platform, message, edited: true });
      },
    };

    const { ctx, sentPrompts, attachedSessions, emitSessionEvent, runApprovalWaterfall } = createMockDshContext(dir);
    const bridge = new DshImBridge(ctx, store, port);
    bridge.install();

    // 1. Unauthorized user is dropped by allowlist
    await bridge.handleInboundMessage({
      platform: 'telegram',
      messageId: 'in-blocked',
      chatId: 'c-blocked',
      chatType: 'dm',
      senderId: 'intruder',
      text: 'hello',
      timestamp: Date.now(),
    });
    assert.equal(sent.length, 0);

    // 2. Slash command /help responds without creating a session
    await bridge.handleInboundMessage({
      platform: 'telegram',
      messageId: 'in-help',
      chatId: 'c1',
      chatType: 'dm',
      senderId: 'u1',
      text: '/help',
      timestamp: Date.now(),
    });
    assert.equal(sent.length, 1);
    assert.match(sent[0].message.text, /DeepSeek Harness IM Bot/);

    // 3. Normal prompt creates session and streams response
    await bridge.handleInboundMessage({
      platform: 'telegram',
      messageId: 'in-1',
      chatId: 'c1',
      chatType: 'dm',
      senderId: 'u1',
      text: '帮我写个脚本',
      timestamp: Date.now(),
    });
    assert.equal(sentPrompts.length, 1);
    const sessionId = sentPrompts[0].sessionId;
    assert.deepEqual(attachedSessions, [sessionId]);

    emitSessionEvent(sessionId, {
      type: 'step/start',
      seq: 1,
      time: Date.now(),
      data: { turn: 1, step: 1 },
    });
    emitSessionEvent(sessionId, {
      type: 'assistant/chunk',
      seq: 2,
      time: Date.now(),
      data: { turn: 1, step: 1, chunk: { type: 'text-delta', text: '好的，' } },
    });
    emitSessionEvent(sessionId, {
      type: 'tool/call',
      seq: 3,
      time: Date.now(),
      data: { turn: 1, step: 1, name: 'bash', arguments: '{"cmd":"ls"}' },
    });
    emitSessionEvent(sessionId, {
      type: 'assistant/chunk',
      seq: 4,
      time: Date.now(),
      data: { turn: 1, step: 1, chunk: { type: 'text-delta', text: '已经完成。' } },
    });
    emitSessionEvent(sessionId, {
      type: 'turn/end',
      seq: 5,
      time: Date.now(),
      data: { turn: 1, reason: { kind: 'completed' } },
    });

    // Wait briefly for flushChain promise to settle
    await new Promise((r) => setTimeout(r, 80));
    const finalMsg = sent[sent.length - 1];
    assert.equal(finalMsg.message.text, '好的，已经完成。');
    assert.ok(!finalMsg.message.text.includes('bash'), 'Final reply must clear temporary tool progress lines');

    // 4. Remote Tool Approval via IM button callback
    const agent = ctx.agents!.get(sessionId)!;
    const approvalPromise = runApprovalWaterfall({
      agent,
      toolName: 'run_shell',
      reason: 'Execute deployment script',
    });

    await new Promise((r) => setTimeout(r, 20));
    const pending = bridge.approvals.listPending();
    assert.equal(pending.length, 1);
    assert.equal(pending[0].toolName, 'run_shell');

    // Verify prompt with approve/reject buttons was sent to Telegram
    const promptSent = sent.find((x) => x.message.buttons && x.message.buttons.length === 2);
    assert.ok(promptSent);

    // Approve via button callback
    await bridge.handleApprovalCallback({
      platform: 'telegram',
      chatId: 'c1',
      senderId: 'u1',
      approvalId: pending[0].id,
      decision: 'approved',
    });

    const outcome = await approvalPromise;
    assert.equal(outcome, 'allowed-once');

    // 5. /status and /new commands
    await bridge.handleInboundMessage({
      platform: 'telegram',
      messageId: 'in-status',
      chatId: 'c1',
      chatType: 'dm',
      senderId: 'u1',
      text: '/status',
      timestamp: Date.now(),
    });
    assert.match(sent[sent.length - 1].message.text, new RegExp(sessionId));

    await bridge.handleInboundMessage({
      platform: 'telegram',
      messageId: 'in-new',
      chatId: 'c1',
      chatType: 'dm',
      senderId: 'u1',
      text: '/new',
      timestamp: Date.now(),
    });
    assert.equal(store.getBinding('telegram', 'c1'), undefined);

    await bridge.dispose();
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('DSH 0.2.2-rc.5 event flow: agent/assistant-stream + assistant/message tool-call + turn/end + logs', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-022-'));
  try {
    const store = new ImBotStore(join(dir, 'store'));
    await store.load();
    await store.updateChannelConfig('telegram', {
      enabled: true,
      botToken: 'dummy',
      streaming: true,
      streamIntervalMs: 30,
    });

    const sent: Array<{ text: string; edited?: boolean }> = [];
    const port: OutboundAdapterPort = {
      async sendMessage(_p, message) {
        sent.push({ text: message.text });
        return { messageId: 'm-1' };
      },
      async editMessage(_p, _h, message) {
        sent.push({ text: message.text, edited: true });
      },
    };

    const { ctx, sentPrompts, emitSessionEvent, emit } = createMockDshContext(dir);
    const bridge = new DshImBridge(ctx, store, port);
    bridge.install();

    await bridge.handleInboundMessage({
      platform: 'telegram',
      messageId: 'tg-022-1',
      chatId: 'c22',
      chatType: 'dm',
      senderId: 'u22',
      text: '你好 DeepSeek',
      timestamp: Date.now(),
    });
    assert.equal(sentPrompts.length, 1);
    assert.deepEqual(sentPrompts[0].message.source, { kind: 'user' });
    const sid = sentPrompts[0].sessionId;

    // Emit DSH 0.2.2-rc.5 live streaming frames via `agent/assistant-stream`
    emit('agent/assistant-stream', {
      frame: {
        type: 'chunk',
        attemptId: `${sid}:1`,
        revision: 1,
        chunk: { type: 'text-delta', text: '你好！' },
      },
    });
    emit('agent/assistant-stream', {
      frame: {
        type: 'chunk',
        attemptId: `${sid}:1`,
        revision: 2,
        chunk: { type: 'text-delta', text: '我是 DeepSeek Harness。' },
      },
    });
    emitSessionEvent(sid, {
      type: 'assistant/message',
      seq: 10,
      time: Date.now(),
      data: {
        turn: 1,
        step: 1,
        message: {
          role: 'assistant',
          content: [
            { type: 'text', text: '你好！我是 DeepSeek Harness。' },
            { type: 'tool-call', name: 'read_file', arguments: '{}' },
          ],
        },
      },
    });
    // Wait for throttled stream flush (min 400ms) to capture temporary tool progress before turn/end
    await new Promise((r) => setTimeout(r, 460));
    assert.ok(
      sent.some((s) => s.text.includes('read_file') && s.text.includes('正在执行工具')),
      'Intermediate streaming update should display temporary tool progress',
    );

    emitSessionEvent(sid, {
      type: 'turn/end',
      seq: 11,
      time: Date.now(),
      data: { turn: 1, reason: { kind: 'completed' } },
    });

    await new Promise((r) => setTimeout(r, 80));
    const last = sent[sent.length - 1];
    assert.equal(last.text, '你好！我是 DeepSeek Harness。');
    assert.ok(!last.text.includes('read_file'), 'Final reply should clear tool progress and keep clean answer only');
    assert.ok(bridge.getLogs().length >= 3);

    await bridge.dispose();
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('Cordis v4 strict proxy safety: /api/imbot.rpc never reads ctx.<service> directly when ctx.get exists', async () => {
  const { apply } = await import('../src/host/index.js');
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-strict-cordis-'));
  try {
    let fetchHandler: ((req: Request) => Promise<Response>) | null = null;
    const fakeConn = {
      fetch: {
        register(route: { path: string; fetch: (req: Request) => Promise<Response> }) {
          if (route.path === '/api/imbot.rpc') fetchHandler = route.fetch;
          return () => {};
        },
      },
    };
    const strictServices = new Set([
      'workspace',
      'agents',
      'agentPresets',
      'agentDefaultModel',
      'attachments',
      'httpServer',
      'connection',
    ]);
    const baseCtx: any = {
      logger: { info() {}, warn() {}, error() {}, debug() {} },
      effect(fn: () => any) {
        fn();
        return () => {};
      },
      on() {
        return () => {};
      },
      get(name: string) {
        return name === 'connection' ? fakeConn : undefined;
      },
      inject(deps: string[], cb: (c: any) => void) {
        if (deps.length === 1 && deps[0] === 'connection') cb(strictProxy);
      },
    };
    const strictProxy: DshContext = new Proxy(baseCtx, {
      get(target, prop, receiver) {
        if (typeof prop === 'string' && strictServices.has(prop)) {
          throw new Error(`cannot get property "${prop}" without inject`);
        }
        return Reflect.get(target, prop, receiver);
      },
    });

    apply(strictProxy, { dataDir: dir, autoStart: false });
    assert.ok(fetchHandler, '/api/imbot.rpc must register cleanly under strict Cordis v4 proxy');

    const res = await fetchHandler!(
      new Request('http://127.0.0.1/api/imbot.rpc', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ endpoint: 'state', payload: {} }),
      }),
    );
    assert.equal(res.status, 200);
    const json = (await res.json()) as { ok: boolean; value: { descriptors: unknown[]; workspaces: unknown[] } };
    assert.equal(json.ok, true);
    assert.equal(json.value.descriptors.length, 10);
    assert.deepEqual(json.value.workspaces, []);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('Proactive delivery: scheduled / Web UI turns on bound sessions auto-create delivery and push to Telegram', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-proactive-'));
  try {
    const store = new ImBotStore(join(dir, 'store'));
    await store.load();
    await store.updateChannelConfig('telegram', {
      enabled: true,
      botToken: 'dummy',
      streaming: false,
    });

    // Pre-existing persisted binding (simulates a Telegram session after DSH restart with NO inbound message)
    const boundSessionId = 'imbot-telegram-cron01';
    await store.upsertBinding({
      platform: 'telegram',
      chatId: '998877',
      chatType: 'dm',
      sessionId: boundSessionId,
      workspacePath: dir,
    });

    const sent: Array<{ platform: PlatformId; chatId: string; text: string; replyToMessageId?: string }> = [];
    const port: OutboundAdapterPort = {
      async sendMessage(platform, message) {
        sent.push({
          platform,
          chatId: message.chatId,
          text: message.text,
          replyToMessageId: message.replyToMessageId,
        });
        return { messageId: `pm-${sent.length}` };
      },
    };

    const { ctx, emit } = createMockDshContext(dir);
    const bridge = new DshImBridge(ctx, store, port);
    bridge.install();

    // 1. Unbound Web UI session must NEVER push to Telegram
    const unboundSession = { id: 'web-only-session-1' };
    emit('session/event', unboundSession, { type: 'step/start', seq: 1, data: { turn: 1, step: 1 } });
    emit('session/event', unboundSession, {
      type: 'assistant/message',
      seq: 2,
      data: { message: { role: 'assistant', content: [{ type: 'text', text: '不应该推送' }] } },
    });
    emit('session/event', unboundSession, { type: 'turn/end', seq: 3, data: { reason: { kind: 'completed' } } });
    await new Promise((r) => setTimeout(r, 40));
    assert.equal(sent.length, 0);

    // 2. Scheduled task runs in the bound Telegram session (via streaming + assistant/message + turn/end)
    const boundSession = { id: boundSessionId };
    emit('session/event', boundSession, { type: 'step/start', seq: 10, data: { turn: 2, step: 1 } });
    emit('agent/assistant-stream', {
      frame: {
        type: 'chunk',
        attemptId: `${boundSessionId}:2`,
        revision: 1,
        chunk: { type: 'text-delta', text: '**定时任务报告**：' },
      },
    });
    // Duplicate stream frame with same attemptId & revision must be ignored
    emit('agent/assistant-stream', {
      frame: {
        type: 'chunk',
        attemptId: `${boundSessionId}:2`,
        revision: 1,
        chunk: { type: 'text-delta', text: '**定时任务报告**：' },
      },
    });
    emit('agent/assistant-stream', {
      frame: {
        type: 'chunk',
        attemptId: `${boundSessionId}:2`,
        revision: 2,
        chunk: { type: 'text-delta', text: 'R4S 运行正常，CPU 35°C。' },
      },
    });
    emit('session/event', boundSession, {
      type: 'assistant/message',
      seq: 11,
      data: {
        turn: 2,
        step: 1,
        message: { role: 'assistant', content: [{ type: 'text', text: '**定时任务报告**：R4S 运行正常，CPU 35°C。' }] },
      },
    });
    emit('session/event', boundSession, {
      type: 'turn/end',
      seq: 12,
      data: { turn: 2, reason: { kind: 'completed' } },
    });
    // Delayed duplicate events with old seq after turn/end must NEVER trigger a second delivery
    emit('session/event', boundSession, {
      type: 'assistant/message',
      seq: 11,
      data: {
        turn: 2,
        step: 1,
        message: { role: 'assistant', content: [{ type: 'text', text: 'duplicate' }] },
      },
    });
    emit('session/event', boundSession, {
      type: 'turn/end',
      seq: 12,
      data: { turn: 2, reason: { kind: 'completed' } },
    });

    await new Promise((r) => setTimeout(r, 60));
    assert.equal(sent.length, 1);
    assert.equal(sent[0].platform, 'telegram');
    assert.equal(sent[0].chatId, '998877');
    assert.equal(sent[0].replyToMessageId, undefined);
    assert.equal(sent[0].text, '**定时任务报告**：R4S 运行正常，CPU 35°C。');

    // 3. Silent / empty proactive turn must NOT spam "✅ 已完成。"
    emit('session/event', boundSession, { type: 'step/start', seq: 20, data: { turn: 3, step: 1 } });
    emit('session/event', boundSession, { type: 'turn/end', seq: 21, data: { turn: 3, reason: { kind: 'completed' } } });
    await new Promise((r) => setTimeout(r, 40));
    assert.equal(sent.length, 1);

    // 4. Subsequent non-streaming scheduled turn (assistant/message only, no stream deltas) also delivers cleanly
    emit('session/event', boundSession, { type: 'step/start', seq: 30, data: { turn: 4, step: 1 } });
    emit('session/event', boundSession, {
      type: 'assistant/message',
      seq: 31,
      data: {
        turn: 4,
        step: 1,
        message: { role: 'assistant', content: [{ type: 'text', text: '第二轮定时推送' }] },
      },
    });
    emit('session/event', boundSession, { type: 'turn/end', seq: 32, data: { turn: 4, reason: { kind: 'completed' } } });
    await new Promise((r) => setTimeout(r, 60));
    assert.equal(sent.length, 2);
    assert.equal(sent[1].text, '第二轮定时推送');

    await bridge.dispose();
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('Cordis v4 webServer compatibility: injects webServer alongside connection so /imbot RPC and /api/imbot routes mount cleanly', async () => {
  const { apply } = await import('../src/host/index.js');
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-webserver-'));
  try {
    let rpcMounted = false;
    let rpcHandler: ((endpoint: string, payload: unknown, signal: AbortSignal) => Promise<any>) | null = null;
    let httpPrefixMounted = '';
    let registeredAuthRule: any = null;
    const warnings: string[] = [];

    const fakeWebServer = {
      register(route: { path: string; auth?: unknown }) {
        httpPrefixMounted = route.path;
        registeredAuthRule = route.auth;
        return () => {};
      },
    };
    const fakeWorkspaceRegistry = {
      list: () => [{ id: 'ws-r4s', path: '/root/work', title: '工作' }],
      get: () => undefined,
      create: async (p: string) => ({ id: 'ws-r4s', path: p }),
    };

    const makeScopedCtx = (injected: Set<string>): DshContext => {
      const base: any = {
        logger: {
          info() {},
          warn(msg: string) {
            warnings.push(String(msg));
          },
          error() {},
          debug() {},
        },
        effect(fn: () => any) {
          fn();
          return () => {};
        },
        on() {
          return () => {};
        },
        get(name: string) {
          if (name === 'connection') return fakeConn;
          if (name === 'webServer') return fakeWebServer;
          if (name === 'workspaceRegistry') return fakeWorkspaceRegistry;
          return undefined;
        },
        inject(deps: string[], cb: (c: DshContext) => void) {
          const allAvailable = deps.every((d) => d === 'connection' || d === 'webServer');
          if (allAvailable) {
            cb(makeScopedCtx(new Set([...injected, ...deps])));
          }
          return () => {};
        },
      };
      const proxy: DshContext = new Proxy(base, {
        get(target, prop, receiver) {
          if (typeof prop === 'string' && (prop === 'webServer' || prop === 'httpServer' || prop === 'connection')) {
            if (!injected.has(prop)) {
              throw new Error(`cannot get property "${prop}" without inject`);
            }
            return base.get(prop);
          }
          return Reflect.get(target, prop, receiver);
        },
      });
      return proxy;
    };

    // Simulate newer DSH HostConnectionService.rpc.handle accessing owner.webServer
    let activeOwner: DshContext | null = null;
    const fakeConn = {
      rpc: {
        handle(channel: string, handler: (endpoint: string, payload: unknown, signal: AbortSignal) => Promise<any>) {
          // Newer DSH accesses owner.webServer synchronously during rpc.handle
          const ws = (activeOwner as any)?.webServer;
          assert.ok(ws, 'owner.webServer must be accessible without throwing');
          if (channel === '/imbot') {
            rpcMounted = true;
            rpcHandler = handler;
          }
          return () => {};
        },
      },
      fetch: {
        register() {
          return () => {};
        },
      },
    };

    // Capture the exact context passed into ctx.inject(['connection', 'webServer'], ...)
    const rootBase = makeScopedCtx(new Set());
    const origInject = rootBase.inject!;
    rootBase.inject = (deps: string[], cb: (c: DshContext) => void) =>
      origInject(deps, (scoped) => {
        activeOwner = scoped;
        cb(scoped);
      });

    apply(rootBase, { dataDir: dir, autoStart: false });
    assert.equal(rpcMounted, true, 'Connection RPC /imbot must mount cleanly under webServer');
    assert.equal(httpPrefixMounted, '/api/imbot', 'Direct HTTP routes must mount on webServer');
    assert.equal(warnings.length, 0, `Unexpected mount warnings: ${warnings.join('; ')}`);

    // Verify DSH 0.3.0+ auth rule allows public signed webhooks while protecting management routes
    assert.equal(typeof registeredAuthRule, 'function');
    assert.equal(registeredAuthRule({ url: new URL('http://127.0.0.1/api/imbot/webhook/telegram') }), 'anonymous');
    assert.equal(registeredAuthRule({ url: new URL('http://127.0.0.1/api/imbot/state') }), 'required');

    // Verify workspaceRegistry (DSH 0.2.2-rc.5+ / 0.3.0+) is surfaced by RPC state
    const stateRes = await rpcHandler!('state', {}, new AbortController().signal);
    assert.equal(stateRes.ok, true);
    assert.equal(stateRes.value.workspaces.length, 1);
    assert.equal(stateRes.value.workspaces[0].path, '/root/work');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
