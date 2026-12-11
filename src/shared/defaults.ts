import type { BaseChannelConfig, ImBotConfig, PlatformDescriptor, PlatformId } from './types.js';

export const PLATFORM_DESCRIPTORS: PlatformDescriptor[] = [
  {
    id: 'wechat',
    name: 'WeChat',
    nameZh: '微信',
    region: 'cn',
    modes: [
      { value: 'ilink', label: 'Personal QR (iLink / ClawBot)', labelZh: '个人微信扫码 (iLink 长轮询)' },
      { value: 'webhook', label: 'Official Account / KF Webhook', labelZh: '公众号 / 微信客服 Webhook' },
    ],
    supportsQr: true,
    supportsStreamingEdit: false,
    supportsButtons: false,
    webhookPath: '/api/imbot/webhook/wechat',
    docsHintZh: '推荐使用 iLink 模式，无需公网 IP，点击「生成扫码二维码」后微信扫一扫即可完成绑定。',
  },
  {
    id: 'feishu',
    name: 'Feishu / Lark',
    nameZh: '飞书 / Lark',
    region: 'cn',
    modes: [
      { value: 'ws', label: 'WebSocket Long Connection', labelZh: 'WebSocket 长连接 (免公网 IP)' },
      { value: 'webhook', label: 'Event Callback Webhook', labelZh: '事件订阅 Webhook' },
    ],
    supportsQr: false,
    supportsStreamingEdit: true,
    supportsButtons: true,
    webhookPath: '/api/imbot/webhook/feishu',
    docsHintZh: '在飞书开放平台创建企业自建应用，开启机器人能力与「使用长连接接收事件」，填入 App ID 与 App Secret 即可。',
  },
  {
    id: 'wecom',
    name: 'WeCom',
    nameZh: '企业微信',
    region: 'cn',
    modes: [
      { value: 'aibot_ws', label: 'Smart Bot WebSocket', labelZh: '智能机器人长连接 (免公网 IP + 原生流式)' },
      { value: 'app_webhook', label: 'Self-Built App Webhook (AES)', labelZh: '传统自建应用回调 Webhook' },
    ],
    supportsQr: false,
    supportsStreamingEdit: true,
    supportsButtons: false,
    webhookPath: '/api/imbot/webhook/wecom',
    docsHintZh: '推荐使用企业微信「智能机器人 -> 长连接模式」，填写 Bot ID 与 Secret，免加解密且原生支持流式打字机回复。',
  },
  {
    id: 'dingtalk',
    name: 'DingTalk',
    nameZh: '钉钉',
    region: 'cn',
    modes: [{ value: 'stream', label: 'Stream Mode WebSocket', labelZh: 'Stream 模式长连接 (免公网 IP)' }],
    supportsQr: false,
    supportsStreamingEdit: false,
    supportsButtons: false,
    docsHintZh: '在钉钉开放平台创建企业内部机器人，消息接收模式选择「Stream 模式」，填入 Client ID 与 Client Secret。',
  },
  {
    id: 'qq',
    name: 'QQ',
    nameZh: 'QQ',
    region: 'cn',
    modes: [
      { value: 'official', label: 'Official QQ Bot Gateway', labelZh: 'QQ 官方机器人 (WebSocket)' },
      { value: 'onebot11', label: 'OneBot v11 (NapCat / Lagrange)', labelZh: 'OneBot v11 协议 (正向/反向 WS)' },
    ],
    supportsQr: false,
    supportsStreamingEdit: false,
    supportsButtons: false,
    webhookPath: '/api/imbot/onebot',
    docsHintZh: '支持 QQ 开放平台官方机器人（AppID + AppSecret），也支持 NapCat / Lagrange / LLOneBot 等 OneBot v11 实现。',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    nameZh: 'Telegram',
    region: 'global',
    modes: [
      { value: 'polling', label: 'Long Polling', labelZh: 'Long Polling 长轮询 (免公网 IP)' },
      { value: 'webhook', label: 'Webhook Callback', labelZh: 'Webhook 回调' },
    ],
    supportsQr: false,
    supportsStreamingEdit: true,
    supportsButtons: true,
    webhookPath: '/api/imbot/webhook/telegram',
    docsHintZh: '向 @BotFather 申请 Bot Token；支持流式消息编辑与 Inline 按钮远程审批，支持自定义 API 反代地址。',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    nameZh: 'WhatsApp',
    region: 'global',
    modes: [
      { value: 'baileys', label: 'Multi-Device QR (Baileys)', labelZh: '多设备扫码直连 (Baileys)' },
      { value: 'cloud_api', label: 'WhatsApp Business Cloud API', labelZh: '官方 Cloud API Webhook' },
    ],
    supportsQr: true,
    supportsStreamingEdit: false,
    supportsButtons: true,
    webhookPath: '/api/imbot/webhook/whatsapp',
    docsHintZh: 'Cloud API 模式零外部依赖，填入 Phone Number ID 与 Access Token 即可；扫码直连模式需可选安装 @whiskeysockets/baileys。',
  },
  {
    id: 'slack',
    name: 'Slack',
    nameZh: 'Slack',
    region: 'global',
    modes: [{ value: 'socket', label: 'Socket Mode WebSocket', labelZh: 'Socket Mode 长连接 (免公网 IP)' }],
    supportsQr: false,
    supportsStreamingEdit: true,
    supportsButtons: true,
    docsHintZh: '在 Slack App 开启 Socket Mode 并生成 App Token (xapp-...) 与 Bot Token (xoxb-...)，支持流式更新和 Block Kit 审批按钮。',
  },
  {
    id: 'discord',
    name: 'Discord',
    nameZh: 'Discord',
    region: 'global',
    modes: [{ value: 'gateway', label: 'Gateway v10 WebSocket', labelZh: 'Gateway v10 长连接' }],
    supportsQr: false,
    supportsStreamingEdit: true,
    supportsButtons: true,
    docsHintZh: '在 Discord Developer Portal 创建 Bot 并开启 MESSAGE CONTENT INTENT，支持流式编辑和按钮审批。',
  },
  {
    id: 'matrix',
    name: 'Matrix',
    nameZh: 'Matrix',
    region: 'global',
    modes: [{ value: 'sync', label: 'Client-Server /sync', labelZh: 'Client-Server /sync 长轮询' }],
    supportsQr: false,
    supportsStreamingEdit: true,
    supportsButtons: false,
    docsHintZh: '兼容 matrix.org 及任意自建 Synapse / Conduit / Dendrite 服务器，填入 Homeserver URL、User ID 和 Access Token。',
  },
];

export const PLATFORM_MAP: Record<PlatformId, PlatformDescriptor> = Object.fromEntries(
  PLATFORM_DESCRIPTORS.map((d) => [d.id, d]),
) as Record<PlatformId, PlatformDescriptor>;

export function createBaseChannelConfig(overrides?: Partial<BaseChannelConfig>): BaseChannelConfig {
  return {
    enabled: false,
    dmPolicy: 'open',
    groupPolicy: 'mention',
    allowUsers: [],
    allowGroups: [],
    streaming: true,
    streamIntervalMs: 1200,
    showReasoning: false,
    showToolCalls: true,
    ...overrides,
  };
}

export function createDefaultConfig(): ImBotConfig {
  return {
    global: {
      defaultWorkspace: '',
      defaultPreset: '',
      approvalTimeoutSec: 120,
      remoteApprovalEnabled: true,
      maxChunkChars: 3500,
      adminToken: '',
    },
    channels: {
      wechat: {
        ...createBaseChannelConfig({ streaming: false }),
        mode: 'ilink',
        ilinkBaseUrl: 'https://ilinkai.weixin.qq.com',
        ilinkCdnBaseUrl: 'https://novac2c.cdn.weixin.qq.com/c2c',
        botToken: '',
        botAccountId: '',
        appId: '',
        appSecret: '',
        webhookToken: '',
        encodingAesKey: '',
      },
      feishu: {
        ...createBaseChannelConfig(),
        mode: 'ws',
        domain: 'feishu',
        appId: '',
        appSecret: '',
        verificationToken: '',
        encryptKey: '',
      },
      wecom: {
        ...createBaseChannelConfig({ streamIntervalMs: 800 }),
        mode: 'aibot_ws',
        wsUrl: 'wss://openws.work.weixin.qq.com',
        botId: '',
        botSecret: '',
        corpId: '',
        agentId: '',
        corpSecret: '',
        callbackToken: '',
        encodingAesKey: '',
      },
      dingtalk: {
        ...createBaseChannelConfig({ streaming: false }),
        mode: 'stream',
        clientId: '',
        clientSecret: '',
        robotCode: '',
      },
      qq: {
        ...createBaseChannelConfig({ streaming: false }),
        mode: 'official',
        appId: '',
        appSecret: '',
        sandbox: false,
        onebotMode: 'forward',
        onebotWsUrl: 'ws://127.0.0.1:3001',
        onebotToken: '',
      },
      telegram: {
        ...createBaseChannelConfig({ streamIntervalMs: 1000 }),
        mode: 'polling',
        botToken: '',
        apiBaseUrl: 'https://api.telegram.org',
        webhookSecret: '',
        proxyUrl: '',
      },
      whatsapp: {
        ...createBaseChannelConfig({ streaming: false }),
        mode: 'cloud_api',
        accessToken: '',
        phoneNumberId: '',
        verifyToken: '',
        appSecret: '',
        apiVersion: 'v21.0',
      },
      slack: {
        ...createBaseChannelConfig({ streamIntervalMs: 1200 }),
        mode: 'socket',
        botToken: '',
        appToken: '',
        signingSecret: '',
      },
      discord: {
        ...createBaseChannelConfig({ streamIntervalMs: 1200 }),
        mode: 'gateway',
        botToken: '',
        applicationId: '',
        intents: (1 << 0) | (1 << 9) | (1 << 12) | (1 << 15), // GUILDS | GUILD_MESSAGES | DIRECT_MESSAGES | MESSAGE_CONTENT
      },
      matrix: {
        ...createBaseChannelConfig({ streamIntervalMs: 1500 }),
        mode: 'sync',
        homeserverUrl: 'https://matrix.org',
        userId: '',
        accessToken: '',
        autoJoin: true,
      },
    },
  };
}

/** Deep-merge user config onto defaults so newly added fields always have valid values. */
export function mergeConfig(partial?: Partial<ImBotConfig> | null): ImBotConfig {
  const base = createDefaultConfig();
  if (!partial || typeof partial !== 'object') return base;
  if (partial.global && typeof partial.global === 'object') {
    base.global = { ...base.global, ...partial.global };
  }
  if (partial.channels && typeof partial.channels === 'object') {
    for (const key of Object.keys(base.channels) as PlatformId[]) {
      const incoming = partial.channels[key];
      if (incoming && typeof incoming === 'object') {
        base.channels[key] = {
          ...base.channels[key],
          ...incoming,
          allowUsers: Array.isArray(incoming.allowUsers)
            ? incoming.allowUsers.map(String).filter(Boolean)
            : base.channels[key].allowUsers,
          allowGroups: Array.isArray(incoming.allowGroups)
            ? incoming.allowGroups.map(String).filter(Boolean)
            : base.channels[key].allowGroups,
        } as never;
      }
    }
  }
  return base;
}
