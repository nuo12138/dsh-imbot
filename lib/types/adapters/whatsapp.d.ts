import type { IncomingMessage, ServerResponse } from 'node:http';
import type { OutboundMessage, QrLoginState, SentMessageHandle, WhatsAppChannelConfig } from '../shared/types.js';
import { BaseChannelAdapter } from './base.js';
/**
 * WhatsApp Adapter supporting TWO modes:
 * 1) `cloud_api`: Zero-dependency official WhatsApp Business Cloud API (Meta Graph API + Webhook + interactive approval buttons).
 * 2) `baileys`: Multi-Device personal QR direct login using dynamically loaded optional `@whiskeysockets/baileys`.
 */
export declare class WhatsAppAdapter extends BaseChannelAdapter<WhatsAppChannelConfig> {
    readonly platform: "whatsapp";
    private baileysSock;
    get webhookPath(): string;
    protected onStart(config: WhatsAppChannelConfig, signal: AbortSignal): Promise<void>;
    protected onStop(): Promise<void>;
    startQrLogin(): Promise<QrLoginState>;
    private startBaileys;
    sendMessage(message: OutboundMessage): Promise<SentMessageHandle>;
    handleWebhook(req: IncomingMessage, res: ServerResponse): Promise<void>;
}
