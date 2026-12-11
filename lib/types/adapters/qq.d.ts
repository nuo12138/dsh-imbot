import type { IncomingMessage } from 'node:http';
import type { Duplex } from 'node:stream';
import type { OutboundMessage, QQChannelConfig, SentMessageHandle } from '../shared/types.js';
import { BaseChannelAdapter } from './base.js';
/**
 * QQ Adapter with full text + multimedia (image / voice / file / video) support:
 * 1) `official`: Official QQ Open Platform Bot Gateway v2 (files upload + msg_type 7 rich media + inbound attachments).
 * 2) `onebot11`: OneBot v11 (NapCat / Lagrange / LLOneBot) via Forward WS OR Reverse WS (`/api/imbot/onebot`),
 *    supporting image/record/video segments and private/group file uploads.
 */
export declare class QQAdapter extends BaseChannelAdapter<QQChannelConfig> {
    readonly platform: "qq";
    private ws;
    private reverseWss;
    private reverseClient;
    private heartbeatTimer;
    private accessToken;
    private accessTokenExp;
    private lastSeq;
    private msgSeqCounter;
    get webhookPath(): string;
    private officialApiBase;
    protected onStart(config: QQChannelConfig, signal: AbortSignal): Promise<void>;
    protected onStop(): Promise<void>;
    private getOfficialAccessToken;
    private runOfficialGatewayLoop;
    private downloadOfficialAttachments;
    private handleOfficialDispatch;
    private uploadOfficialRichMedia;
    private runOneBotForwardLoop;
    handleUpgrade(req: IncomingMessage, socket: Duplex, head: Buffer): Promise<void>;
    private handleOneBotPayload;
    sendMessage(message: OutboundMessage): Promise<SentMessageHandle>;
}
