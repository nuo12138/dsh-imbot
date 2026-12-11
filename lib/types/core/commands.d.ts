import type { DshContext, InboundMessage } from '../shared/types.js';
import type { ApprovalBridge } from './approval.js';
import type { ImBotStore } from './store.js';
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
export declare function tryHandleSlashCommand(msg: InboundMessage, ctx: DshContext, store: ImBotStore, approvals: ApprovalBridge, host: CommandHost): Promise<CommandResult>;
