import type { IncomingMessage, ServerResponse } from 'node:http';
import type { OutboundMessage, SentMessageHandle, WeComChannelConfig } from '../shared/types.js';
import { BaseChannelAdapter } from './base.js';
/**
 * WeCom (企业微信) Adapter:
 * 1) `aibot_ws` mode: Official Smart Bot WebSocket (`wss://openws.work.weixin.qq.com`)
 *    - No public IP required, no AES encryption hassle, native streaming (`aibot_respond_msg`)
 * 2) `app_webhook` mode: Self-Built Enterprise App Callback Webhook (`/api/imbot/webhook/wecom`)
 *    - Full WXBizMsgCrypt AES-256-CBC decryption & `cgi-bin/message/send`
 */
export declare class WeComAdapter extends BaseChannelAdapter<WeComChannelConfig> {
    readonly platform: "wecom";
    private ws;
    private pingTimer;
    private readonly latestReqIdByChat;
    private corpAccessToken;
    private corpAccessTokenExp;
    get webhookPath(): string;
    protected onStart(config: WeComChannelConfig, signal: AbortSignal): Promise<void>;
    protected onStop(): Promise<void>;
    private runAiBotWsLoop;
    private handleAiBotFrame;
    private sendAiBotStreamFrame;
    sendMessage(message: OutboundMessage): Promise<SentMessageHandle>;
    editMessage(handle: SentMessageHandle, message: OutboundMessage): Promise<void>;
    private getCorpAccessToken;
    handleWebhook(req: IncomingMessage, res: ServerResponse): Promise<void>;
}
