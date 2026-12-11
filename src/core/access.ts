import type { BaseChannelConfig, InboundMessage } from '../shared/types.js';

export interface AccessDecision {
  allowed: boolean;
  reason?: string;
}

/**
 * Enforce DM policy, group policy, allowlists, and @mention requirements.
 */
export function evaluateAccess(msg: InboundMessage, config: BaseChannelConfig): AccessDecision {
  const allowUsers = new Set(config.allowUsers.map((x) => x.trim()).filter(Boolean));
  const allowGroups = new Set(config.allowGroups.map((x) => x.trim()).filter(Boolean));

  if (msg.chatType === 'dm') {
    if (config.dmPolicy === 'disabled') {
      return { allowed: false, reason: 'dm-disabled' };
    }
    if (config.dmPolicy === 'allowlist') {
      if (allowUsers.size === 0 || !allowUsers.has(msg.senderId)) {
        return { allowed: false, reason: 'user-not-in-allowlist' };
      }
    }
    return { allowed: true };
  }

  // Group chat policy
  if (config.groupPolicy === 'disabled') {
    return { allowed: false, reason: 'group-disabled' };
  }
  if (config.groupPolicy === 'allowlist') {
    if (allowGroups.size === 0 || !allowGroups.has(msg.chatId)) {
      return { allowed: false, reason: 'group-not-in-allowlist' };
    }
  }
  if (config.groupPolicy === 'mention') {
    // Slash commands explicitly prefixed with /imbot or /dsh or /approve /reject also pass in groups
    const isDirectCommand = /^\/(approve|reject|dsh|imbot|stop|status|new|reset|workspace|model|help)\b/i.test(
      msg.text.trim(),
    );
    if (!msg.mentionedBot && !isDirectCommand) {
      return { allowed: false, reason: 'group-mention-required' };
    }
  }

  if (allowUsers.size > 0 && config.dmPolicy === 'allowlist' && !allowUsers.has(msg.senderId)) {
    return { allowed: false, reason: 'sender-not-in-allowlist' };
  }

  return { allowed: true };
}
