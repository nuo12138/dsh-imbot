import type { IncomingMessage, ServerResponse } from 'node:http';
import type { OutboundMessage, SentMessageHandle, TelegramChannelConfig } from '../shared/types.js';
import { BaseChannelAdapter } from './base.js';
/**
 * Telegram Adapter with full text + multimedia (photo / voice / audio / document / video) support:
 * - Pure-JS Bot API client (Long Polling OR Webhook)
 * - Inbound `getFile` download for photos, voice notes, audio, documents, and videos
 * - Outbound multipart `sendPhoto`, `sendVoice`, `sendAudio`, `sendDocument`, `sendVideo`
 * - Streaming edits via `editMessageText` & Inline Keyboard approval buttons
 */
export declare class TelegramAdapter extends BaseChannelAdapter<TelegramChannelConfig> {
    readonly platform: "telegram";
    private botUsername;
    get webhookPath(): string;
    private apiBase;
    private apiUrl;
    private createRequestSignal;
    private parseTelegramResponse;
    private callApi;
    private callMultipartApi;
    protected onStart(config: TelegramChannelConfig, signal: AbortSignal): Promise<void>;
    protected onStop(): Promise<void>;
    private runPollingLoop;
    private downloadTelegramFile;
    private extractInboundAttachments;
    private handleUpdate;
    sendTyping(chatId: string): Promise<void>;
    private buildReplyMarkup;
    private sendSingleMedia;
    sendMessage(message: OutboundMessage): Promise<SentMessageHandle>;
    editMessage(handle: SentMessageHandle, message: OutboundMessage): Promise<void>;
    handleWebhook(req: IncomingMessage, res: ServerResponse): Promise<void>;
}
