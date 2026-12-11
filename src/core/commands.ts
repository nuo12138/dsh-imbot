import type { DshContext, InboundMessage } from '../shared/types.js';
import type { ApprovalBridge } from './approval.js';
import type { ImBotStore } from './store.js';
import { getOptionalService } from './utils.js';

export interface CommandHost {
  resetChatSession(msg: InboundMessage): Promise<string>;
  stopChatAgent(msg: InboundMessage): Promise<string>;
  switchWorkspace(msg: InboundMessage, target: string): Promise<string>;
  switchModel(msg: InboundMessage, target: string): Promise<string>;
  switchPreset(msg: InboundMessage, target: string): Promise<string>;
  getChatStatus(msg: InboundMessage): Promise<string>;
  sendLocalMedia(msg: InboundMessage, kind: 'image' | 'voice' | 'audio' | 'file' | 'video', target: string): Promise<string>;
}

export interface CommandResult {
  handled: boolean;
  reply?: string;
}

const HELP_TEXT = [
  '🤖 **DeepSeek Harness IM Bot 指令列表**',
  '• `/help` — 查看帮助',
  '• `/new` 或 `/reset` — 开启全新会话（清空当前上下文）',
  '• `/stop` — 中止当前正在运行的任务',
  '• `/status` — 查看当前会话、工作区、模型与待审批状态',
  '• `/workspace` — 列出可用工作区；`/workspace <序号或路径>` 切换工作区',
  '• `/model` — 查看当前模型；`/model <provider/model>` 切换模型',
  '• `/preset` — 列出预设；`/preset <预设名>` 切换 Agent 预设',
  '• `/send <image|voice|file> <路径或URL>` — 发送图片、语音或文件到当前聊天',
  '• `/approve [审批ID]` — 批准待确认的工具调用',
  '• `/reject [审批ID]` — 拒绝待确认的工具调用',
].join('\n');

export async function tryHandleSlashCommand(
  msg: InboundMessage,
  ctx: DshContext,
  store: ImBotStore,
  approvals: ApprovalBridge,
  host: CommandHost,
): Promise<CommandResult> {
  const raw = msg.text.trim();
  if (!raw.startsWith('/')) {
    return { handled: false };
  }

  const spaceIdx = raw.search(/\s/);
  const head = (spaceIdx === -1 ? raw : raw.slice(0, spaceIdx)).toLowerCase();
  // Strip optional @botname suffix from Telegram commands like /new@my_bot
  const cmd = head.split('@')[0];
  const arg = spaceIdx === -1 ? '' : raw.slice(spaceIdx + 1).trim();

  switch (cmd) {
    case '/help':
    case '/start':
      return { handled: true, reply: HELP_TEXT };

    case '/new':
    case '/reset':
      return { handled: true, reply: await host.resetChatSession(msg) };

    case '/stop':
    case '/cancel':
      return { handled: true, reply: await host.stopChatAgent(msg) };

    case '/status':
      return { handled: true, reply: await host.getChatStatus(msg) };

    case '/workspace':
    case '/ws': {
      if (!arg) {
        const wsSvc = getOptionalService<NonNullable<DshContext['workspace']>>(ctx, 'workspace');
        const list = wsSvc?.list() ?? [];
        const binding = store.getBinding(msg.platform, msg.chatId);
        const lines = ['📁 **工作区列表**'];
        if (binding?.workspacePath) {
          lines.push(`当前绑定：\`${binding.workspacePath}\``);
        }
        if (list.length === 0) {
          lines.push('暂无已注册工作区，可直接发送 `/workspace /绝对/路径` 绑定目录。');
        } else {
          list.forEach((ws, idx) => {
            const label = ws.title ? `${ws.title} (${ws.path})` : ws.path;
            lines.push(`${idx + 1}. \`${label}\``);
          });
          lines.push('发送 `/workspace <序号或路径>` 进行切换。');
        }
        return { handled: true, reply: lines.join('\n') };
      }
      return { handled: true, reply: await host.switchWorkspace(msg, arg) };
    }

    case '/model': {
      if (!arg) {
        const binding = store.getBinding(msg.platform, msg.chatId);
        const defSvc = getOptionalService<NonNullable<DshContext['agentDefaultModel']>>(ctx, 'agentDefaultModel');
        const def = defSvc?.currentSelection();
        const curProvider = binding?.provider || def?.provider || '(DSH默认)';
        const curModel = binding?.model || def?.model || '(DSH默认)';
        return {
          handled: true,
          reply: `🧠 当前模型：\`${curProvider}/${curModel}\`\n发送 \`/model <provider/model>\` 或 \`/model <model>\` 切换（下次新会话或立即生效）。`,
        };
      }
      return { handled: true, reply: await host.switchModel(msg, arg) };
    }

    case '/preset': {
      if (!arg) {
        const presetSvc = getOptionalService<NonNullable<DshContext['agentPresets']>>(ctx, 'agentPresets');
        const presets = (await presetSvc?.list().catch(() => [])) ?? [];
        const lines = ['🧩 **Agent 预设列表**'];
        if (presets.length === 0) {
          lines.push('当前 DSH 未配置预设列表。');
        } else {
          for (const p of presets) {
            lines.push(`• \`${p.id}\`${p.name ? ` — ${p.name}` : ''}`);
          }
          lines.push('发送 `/preset <预设ID>` 切换预设。');
        }
        return { handled: true, reply: lines.join('\n') };
      }
      return { handled: true, reply: await host.switchPreset(msg, arg) };
    }

    case '/send': {
      const m = arg.match(/^(image|voice|audio|file|video)\s+(.+)$/i);
      if (!m) {
        return {
          handled: true,
          reply: '用法：`/send <image|voice|audio|file> <本地绝对路径或URL>`\n示例：`/send image /tmp/chart.png`',
        };
      }
      const kind = m[1].toLowerCase() as 'image' | 'voice' | 'audio' | 'file' | 'video';
      return { handled: true, reply: await host.sendLocalMedia(msg, kind, m[2].trim()) };
    }

    case '/approve':
    case '/allow':
    case '/yes': {
      const res = approvals.decide(arg || undefined, 'approved', {
        platform: msg.platform,
        chatId: msg.chatId,
      });
      return { handled: true, reply: res.message };
    }

    case '/reject':
    case '/deny':
    case '/no': {
      const res = approvals.decide(arg || undefined, 'rejected', {
        platform: msg.platform,
        chatId: msg.chatId,
      });
      return { handled: true, reply: res.message };
    }

    default:
      // Unknown slash commands fall through to DSH agent (e.g. /compact, /plan, /goal)
      return { handled: false };
  }
}
