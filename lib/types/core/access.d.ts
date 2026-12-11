import type { BaseChannelConfig, InboundMessage } from '../shared/types.js';
export interface AccessDecision {
    allowed: boolean;
    reason?: string;
}
/**
 * Enforce DM policy, group policy, allowlists, and @mention requirements.
 */
export declare function evaluateAccess(msg: InboundMessage, config: BaseChannelConfig): AccessDecision;
