/**
 * Shared types for dsh-imbot (Host + Web UI + Adapters).
 */
export declare const PLATFORMS: readonly ["wechat", "feishu", "wecom", "dingtalk", "qq", "telegram", "whatsapp", "slack", "discord", "matrix"];
export type PlatformId = (typeof PLATFORMS)[number];
export type DmPolicy = 'open' | 'allowlist' | 'disabled';
export type GroupPolicy = 'mention' | 'open' | 'allowlist' | 'disabled';
export type ConnectionState = 'disabled' | 'disconnected' | 'connecting' | 'qr_required' | 'connected' | 'error';
export interface BaseChannelConfig {
    enabled: boolean;
    dmPolicy: DmPolicy;
    groupPolicy: GroupPolicy;
    allowUsers: string[];
    allowGroups: string[];
    defaultWorkspace?: string;
    defaultPreset?: string;
    streaming: boolean;
    streamIntervalMs: number;
    showReasoning: boolean;
    showToolCalls: boolean;
}
export interface WeChatChannelConfig extends BaseChannelConfig {
    mode: 'ilink' | 'webhook';
    /** iLink / ClawBot API base URL (default: https://ilinkai.weixin.qq.com) */
    ilinkBaseUrl: string;
    /** iLink CDN base URL for encrypted media upload/download (default: https://novac2c.cdn.weixin.qq.com/c2c) */
    ilinkCdnBaseUrl: string;
    /** Obtained automatically after scanning QR code in iLink mode */
    botToken: string;
    /** Optional bot UIN / account id saved from QR confirmation */
    botAccountId: string;
    /** Official Account / Customer Service AppID (webhook mode) */
    appId: string;
    /** Official Account / Customer Service AppSecret (webhook mode) */
    appSecret: string;
    /** Webhook verification token (webhook mode) */
    webhookToken: string;
    /** Optional 43-char EncodingAESKey for encrypted Official Account callbacks */
    encodingAesKey: string;
}
export interface FeishuChannelConfig extends BaseChannelConfig {
    mode: 'ws' | 'webhook';
    /** 'feishu' (China) or 'lark' (International) */
    domain: 'feishu' | 'lark';
    appId: string;
    appSecret: string;
    verificationToken: string;
    encryptKey: string;
}
export interface WeComChannelConfig extends BaseChannelConfig {
    mode: 'aibot_ws' | 'app_webhook';
    /** Smart Bot WebSocket URL (default: wss://openws.work.weixin.qq.com) */
    wsUrl: string;
    /** Smart Bot ID (aibot_ws mode) */
    botId: string;
    /** Smart Bot Secret (aibot_ws mode) */
    botSecret: string;
    /** Enterprise CorpID (app_webhook mode) */
    corpId: string;
    /** Self-built App AgentID (app_webhook mode) */
    agentId: string;
    /** Self-built App Secret (app_webhook mode) */
    corpSecret: string;
    /** Callback Token (app_webhook mode) */
    callbackToken: string;
    /** Callback 43-char EncodingAESKey (app_webhook mode) */
    encodingAesKey: string;
}
export interface DingTalkChannelConfig extends BaseChannelConfig {
    mode: 'stream';
    clientId: string;
    clientSecret: string;
    robotCode: string;
}
export interface QQChannelConfig extends BaseChannelConfig {
    mode: 'official' | 'onebot11';
    /** Official QQ Bot AppID */
    appId: string;
    /** Official QQ Bot AppSecret / ClientSecret */
    appSecret: string;
    /** Use sandbox gateway (https://sandbox.api.sgroup.qq.com) */
    sandbox: boolean;
    /** OneBot v11 WebSocket mode: 'forward' (connect to NapCat/Lagrange) or 'reverse' (listen on DSH httpServer) */
    onebotMode: 'forward' | 'reverse';
    /** OneBot v11 Forward WS URL (e.g. ws://127.0.0.1:3001) */
    onebotWsUrl: string;
    /** OneBot v11 Access Token */
    onebotToken: string;
}
export interface TelegramChannelConfig extends BaseChannelConfig {
    mode: 'polling' | 'webhook';
    botToken: string;
    apiBaseUrl: string;
    webhookSecret: string;
    proxyUrl: string;
}
export interface WhatsAppChannelConfig extends BaseChannelConfig {
    mode: 'cloud_api' | 'baileys';
    /** WhatsApp Business Cloud API Access Token */
    accessToken: string;
    /** WhatsApp Business Phone Number ID */
    phoneNumberId: string;
    /** Webhook Verify Token */
    verifyToken: string;
    /** Meta App Secret for X-Hub-Signature-256 verification (optional) */
    appSecret: string;
    /** Graph API version (default: v21.0) */
    apiVersion: string;
}
export interface SlackChannelConfig extends BaseChannelConfig {
    mode: 'socket';
    /** Bot User OAuth Token (xoxb-...) */
    botToken: string;
    /** App-Level Token for Socket Mode (xapp-...) */
    appToken: string;
    /** Signing Secret (optional, used for webhook fallback) */
    signingSecret: string;
}
export interface DiscordChannelConfig extends BaseChannelConfig {
    mode: 'gateway';
    botToken: string;
    applicationId: string;
    /** Gateway intents bitmask (default: GUILDS | GUILD_MESSAGES | DIRECT_MESSAGES | MESSAGE_CONTENT) */
    intents: number;
}
export interface MatrixChannelConfig extends BaseChannelConfig {
    mode: 'sync';
    /** Homeserver URL, e.g. https://matrix.org */
    homeserverUrl: string;
    /** Full Matrix User ID, e.g. @bot:matrix.org */
    userId: string;
    /** Access Token */
    accessToken: string;
    /** Automatically join rooms when invited */
    autoJoin: boolean;
}
export interface ChannelConfigMap {
    wechat: WeChatChannelConfig;
    feishu: FeishuChannelConfig;
    wecom: WeComChannelConfig;
    dingtalk: DingTalkChannelConfig;
    qq: QQChannelConfig;
    telegram: TelegramChannelConfig;
    whatsapp: WhatsAppChannelConfig;
    slack: SlackChannelConfig;
    discord: DiscordChannelConfig;
    matrix: MatrixChannelConfig;
}
export interface GlobalBotSettings {
    /** Global default workspace path when channel/chat has none bound */
    defaultWorkspace: string;
    /** Global default agent preset id (empty = DSH default) */
    defaultPreset: string;
    /** Approval timeout in seconds (fail closed after timeout) */
    approvalTimeoutSec: number;
    /** Require explicit approval for tool calls via IM */
    remoteApprovalEnabled: boolean;
    /** Maximum characters per IM message chunk before splitting */
    maxChunkChars: number;
    /** Optional shared bearer token for /api/imbot management API (blank = loopback/trusted-host only) */
    adminToken: string;
}
export interface ImBotConfig {
    global: GlobalBotSettings;
    channels: ChannelConfigMap;
}
export interface QrLoginState {
    status: 'idle' | 'waiting' | 'scanned' | 'confirmed' | 'expired' | 'error';
    qrText?: string;
    qrDataUrl?: string;
    message?: string;
    updatedAt: number;
}
export interface ChannelStatusSnapshot {
    platform: PlatformId;
    enabled: boolean;
    mode: string;
    state: ConnectionState;
    connectedAt?: number;
    lastError?: string;
    lastMessageAt?: number;
    botName?: string;
    botId?: string;
    messagesIn: number;
    messagesOut: number;
    qr?: QrLoginState;
    webhookPath?: string;
}
export interface ChatBinding {
    key: string;
    platform: PlatformId;
    chatId: string;
    chatType: 'dm' | 'group';
    sessionId: string;
    workspacePath: string;
    presetId?: string;
    provider?: string;
    model?: string;
    updatedAt: number;
}
export interface ImBotLogEntry {
    time: number;
    level: 'info' | 'warn' | 'error';
    scope: string;
    message: string;
}
export interface PendingApprovalSummary {
    id: string;
    platform: PlatformId;
    chatId: string;
    sessionId: string;
    toolName: string;
    reason?: string;
    createdAt: number;
    expiresAt: number;
}
export type MediaKind = 'image' | 'voice' | 'audio' | 'file' | 'video';
export interface MediaAttachment {
    kind: MediaKind;
    filename?: string;
    mimeType?: string;
    size?: number;
    durationSec?: number;
    /** Local filesystem path (saved on inbound, or source path on outbound) */
    localPath?: string;
    /** Remote URL if available */
    url?: string;
    /** Optional in-memory bytes (avoids extra disk IO when already buffered) */
    data?: Uint8Array;
    /** Optional speech-to-text transcript (e.g. WeChat built-in voice recognition) */
    transcript?: string;
    /** Optional caption */
    caption?: string;
}
export interface InboundMessage {
    platform: PlatformId;
    messageId: string;
    chatId: string;
    chatType: 'dm' | 'group';
    senderId: string;
    senderName?: string;
    text: string;
    attachments?: MediaAttachment[];
    mentionedBot?: boolean;
    replyToMessageId?: string;
    timestamp: number;
    /** Platform-specific reply routing metadata (e.g. WeChat context_token, DingTalk sessionWebhook, WeCom req_id) */
    meta?: Record<string, unknown>;
}
export interface OutboundMessage {
    chatId: string;
    text: string;
    attachments?: MediaAttachment[];
    replyToMessageId?: string;
    format?: 'plain' | 'markdown';
    /** Optional interactive action buttons (used for Tool Approval) */
    buttons?: Array<{
        id: string;
        label: string;
        style?: 'primary' | 'danger' | 'default';
    }>;
    meta?: Record<string, unknown>;
}
export interface SentMessageHandle {
    messageId?: string;
    streamId?: string;
    meta?: Record<string, unknown>;
}
export interface ApprovalCallbackEvent {
    platform: PlatformId;
    chatId: string;
    senderId: string;
    approvalId: string;
    decision: 'approved' | 'rejected';
    callbackId?: string;
    messageId?: string;
    meta?: Record<string, unknown>;
}
export interface PlatformDescriptor {
    id: PlatformId;
    name: string;
    nameZh: string;
    region: 'cn' | 'global';
    modes: Array<{
        value: string;
        label: string;
        labelZh: string;
    }>;
    supportsQr: boolean;
    supportsStreamingEdit: boolean;
    supportsButtons: boolean;
    webhookPath?: string;
    docsHintZh: string;
}
/**
 * Structural DSH runtime interfaces (matching @deepseek-ai/dsh@0.2.2-rc.5)
 * so dsh-imbot builds cleanly without hard compile-time coupling to internal DSH packages.
 */
export interface DshLogger {
    info(...args: unknown[]): void;
    warn(...args: unknown[]): void;
    error(...args: unknown[]): void;
    debug?(...args: unknown[]): void;
}
export interface DshContentBlock {
    type: string;
    text?: string;
    name?: string;
    arguments?: string;
    id?: string;
    [key: string]: unknown;
}
export interface DshUserMessage {
    id: string;
    role: 'user';
    content: DshContentBlock[];
    source: {
        kind: string;
        [key: string]: unknown;
    };
}
export interface DshSessionEventPayload {
    turn?: number;
    step?: number;
    chunk?: {
        type: string;
        text?: string;
        name?: string;
        argumentsDelta?: string;
        reason?: {
            kind: string;
            failure?: {
                message: string;
            };
        };
    };
    message?: {
        role?: string;
        content?: DshContentBlock[];
    };
    name?: string;
    arguments?: string;
    callId?: string;
    reason?: {
        kind: string;
        error?: {
            message: string;
            code?: string;
        };
    };
    error?: {
        name: string;
        code: string;
    };
    [key: string]: unknown;
}
export interface DshSessionEvent extends DshSessionEventPayload {
    type: string;
    seq?: number;
    time?: number;
    /** Canonical `@deepseek-ai/dsh-session` payload envelope. */
    data?: DshSessionEventPayload;
}
export interface DshSession {
    readonly id: string;
    readonly header?: {
        cwd?: string;
        agentPreset?: string;
    };
}
export interface DshAgent {
    readonly id: string;
    readonly status: 'idle' | 'running';
    readonly session: DshSession;
    readonly ctx: DshContext;
    readonly options?: {
        provider?: string;
        model?: string;
        maxTokens?: number;
    };
    cancel(cause: {
        kind: 'user' | 'disposed';
    } | {
        kind: 'hook';
        reason: string;
    }): void;
    whenIdle(): Promise<void>;
    followup(message: DshUserMessage): void;
    steer(message: DshUserMessage): void;
}
export interface DshAgentHandle {
    agent: DshAgent;
    dispose(): Promise<void>;
}
export interface DshAgentRegistry {
    get(id: string): DshAgent | undefined;
    list(): DshAgent[];
    create(options: {
        sessionId: string;
        meta?: {
            cwd?: string;
            agentPreset?: string;
        };
        agentOptions?: {
            provider?: string;
            model?: string;
            maxTokens?: number;
        };
        setup?: (agentCtx: DshContext) => Promise<void> | void;
    }): Promise<DshAgentHandle>;
    resume(options: {
        resumeSessionId: string;
        agentOptions?: {
            provider?: string;
            model?: string;
            maxTokens?: number;
        };
        setup?: (agentCtx: DshContext) => Promise<void> | void;
    }): Promise<DshAgentHandle>;
}
export interface DshWorkspace {
    id: string;
    path: string;
    title?: string;
    attachSession?(sessionId: string): Promise<void>;
}
export interface DshWorkspaceRegistry {
    list(): DshWorkspace[];
    get(id: string): DshWorkspace | undefined;
    create(path: string, title?: string): Promise<DshWorkspace>;
    resolveByPath?(path: string): Promise<DshWorkspace | undefined>;
}
export interface DshAgentPresets {
    defaultId?: string;
    list(): Promise<Array<{
        id: string;
        name?: string;
    }>>;
    resolve(id?: string): Promise<{
        id: string;
    }>;
    mount(agentCtx: DshContext, id?: string): Promise<unknown>;
}
export interface DshDefaultModelService {
    currentSelection(): {
        provider: string;
        model: string;
        reasoningEffort?: string;
    };
}
export interface DshApprovalRequest {
    readonly agent: DshAgent;
    readonly toolName: string;
    readonly callId?: string;
    readonly reason?: string;
    readonly signal?: AbortSignal;
}
export type DshApprovalOutcome = 'allowed-once' | 'rejected' | 'cancelled' | 'unavailable';
export type DshWebAuthPolicy = 'anonymous' | 'required' | 'deny';
export type DshWebAuthRule = DshWebAuthPolicy | ((request: {
    url: URL;
    method?: string;
}) => DshWebAuthPolicy);
export interface DshHttpServer {
    readonly host?: string;
    readonly port?: number;
    register(route: {
        kind: 'exact' | 'prefix';
        path: string;
        handler: (req: import('node:http').IncomingMessage, res: import('node:http').ServerResponse) => void | Promise<void>;
        auth?: DshWebAuthRule;
    }): () => void;
    registerUpgrade?(route: {
        path: string;
        handler: (req: import('node:http').IncomingMessage, socket: import('node:stream').Duplex, head: Buffer) => void | Promise<void>;
        auth?: DshWebAuthRule;
    }): () => void;
}
export interface DshAttachmentStore {
    saveImage(input: {
        data: Uint8Array;
        mediaType: 'image/png' | 'image/jpeg' | 'image/webp' | 'image/gif';
        name?: string;
    }): Promise<unknown>;
}
export interface DshContext {
    logger: DshLogger;
    agents?: DshAgentRegistry;
    sessions?: {
        get?(id: string): DshSession | undefined;
    };
    workspace?: DshWorkspaceRegistry;
    workspaceRegistry?: DshWorkspaceRegistry;
    agentPresets?: DshAgentPresets;
    agentDefaultModel?: DshDefaultModelService;
    httpServer?: DshHttpServer;
    webServer?: DshHttpServer;
    attachments?: DshAttachmentStore;
    approval?: unknown;
    llm?: {
        listProviders?(): Array<{
            id: string;
            name?: string;
        }>;
        listModels?(provider: string): Promise<Array<{
            id: string;
            name?: string;
        }>>;
    };
    get?<T = unknown>(name: string): T | undefined;
    effect(callback: () => (() => void) | void, label?: string): () => void;
    on(event: string, listener: (...args: any[]) => any): () => void;
    inject?(deps: string[], callback: (ctx: DshContext) => void): () => void;
}
