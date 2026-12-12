import type { IncomingMessage, ServerResponse } from 'node:http';
import type { OutboundMessage, QrLoginState, SentMessageHandle, WeChatChannelConfig } from '../shared/types.js';
import { BaseChannelAdapter } from './base.js';
/**
 * WeChat Adapter supporting full text + multimedia (image / voice / file / video):
 * 1) `ilink` mode: Official Personal WeChat iLink/ClawBot HTTP Long Polling + QR login + AES-128-ECB CDN media.
 * 2) `webhook` mode: WeChat Official Account / Customer Service HTTP Callback + Temporary Media API.
 */
export declare class WeChatAdapter extends BaseChannelAdapter<WeChatChannelConfig> {
    readonly platform: "wechat";
    private readonly contextTokens;
    private qrPollAbort;
    private oaAccessToken;
    private oaAccessTokenExp;
    get webhookPath(): string;
    private randomUinHeader;
    private ilinkHeaders;
    private ilinkBaseUrl;
    private ilinkCdnBaseUrl;
    private contextTokenKey;
    private resolveContextToken;
    protected onStart(config: WeChatChannelConfig, signal: AbortSignal): Promise<void>;
    protected onStop(): Promise<void>;
    startQrLogin(): Promise<QrLoginState>;
    private pollIlinkQrStatus;
    private runIlinkPollLoop;
    /** Download and AES-128-ECB decrypt an inbound WeChat iLink CDN media object. */
    private downloadIlinkMedia;
    /** Encrypt and upload an outbound attachment to WeChat iLink CDN via `/ilink/bot/getuploadurl`. */
    private uploadIlinkMedia;
    private handleIlinkMessage;
    sendTyping(chatId: string, meta?: Record<string, unknown>): Promise<void>;
    private sendIlinkItem;
    sendMessage(message: OutboundMessage): Promise<SentMessageHandle>;
    private getOfficialAccountToken;
    private sendOfficialAccountKfMessage;
    private sendOfficialAccountMedia;
    handleWebhook(req: IncomingMessage, res: ServerResponse): Promise<void>;
    private processOfficialAccountXml;
}
