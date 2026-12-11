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
    workspace: {
      list: () => [{ id: 'ws-1', path: workspacePath, title: 'Demo Workspace' }],
      get: (id) => (id === 'ws-1' ? { id: 'ws-1', path: workspacePath, title: 'Demo Workspace' } : undefined),
      create: async (p) => ({ id: 'ws-1', path: p }),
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

  return { ctx, sentPrompts, emitSessionEvent, runApprovalWaterfall };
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

    const { ctx, sentPrompts, emitSessionEvent, runApprovalWaterfall } = createMockDshContext(dir);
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

    emitSessionEvent(sessionId, { type: 'assistant/chunk', chunk: { type: 'text-delta', text: '好的，' } });
    emitSessionEvent(sessionId, { type: 'tool/call', name: 'bash', arguments: '{"cmd":"ls"}' });
    emitSessionEvent(sessionId, { type: 'assistant/chunk', chunk: { type: 'text-delta', text: '已经完成。' } });
    emitSessionEvent(sessionId, { type: 'turn/end', reason: { kind: 'completed' } });

    // Wait briefly for flushChain promise to settle
    await new Promise((r) => setTimeout(r, 80));
    const finalMsg = sent[sent.length - 1];
    assert.match(finalMsg.message.text, /好的，已经完成。/);
    assert.match(finalMsg.message.text, /bash/);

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
    assert.equal(outcome, 'approved');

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
