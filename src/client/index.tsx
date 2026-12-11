import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  ChannelStatusSnapshot,
  ChatBinding,
  ImBotConfig,
  PendingApprovalSummary,
  PlatformDescriptor,
  PlatformId,
  QrLoginState,
} from '../shared/types.js';

const NS = 'dsh-imbot';
const API_BASE = '/api/imbot';

const zh = {
  nav: 'IM 机器人',
  title: 'IM 机器人聚合接入 (dsh-imbot)',
  subtitle: '将微信、飞书、企微、钉钉、QQ、Telegram、WhatsApp、Slack、Discord、Matrix 接入 DeepSeek Harness',
};

const en = {
  nav: 'IM Bot',
  title: 'IM Bot Bridge (dsh-imbot)',
  subtitle: 'Connect WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord & Matrix to DSH',
};

interface ApiStatePayload {
  config: ImBotConfig;
  statuses: Record<PlatformId, ChannelStatusSnapshot>;
  bindings: ChatBinding[];
  approvals: PendingApprovalSummary[];
  descriptors: PlatformDescriptor[];
  workspaces: Array<{ id: string; path: string; title?: string }>;
  presets: Array<{ id: string; name?: string }>;
  defaultModel?: { provider: string; model: string };
  logs?: Array<{ time: number; level: 'info' | 'warn' | 'error'; scope: string; message: string }>;
}

const PANEL_ID = 'imbot';
const STYLE_ID = 'dsh-imbot/settings.css';
const STYLES = `
.imbot-page {
  height: 100%;
  width: 100%;
  overflow-y: auto;
  box-sizing: border-box;
  padding: 28px 36px 40px;
}
.imbot-page-inner {
  max-width: 1080px;
  margin: 0 auto;
}
.imbot-root {
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 13px;
  color: var(--dsw-alias-label-primary, var(--dsw-alias-text-primary, #1f2937));
  padding-bottom: 24px;
  min-width: 0;
}
.imbot-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 12px;
  border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(128,128,128,0.22));
  padding-bottom: 12px;
}
.imbot-title { font-size: 18px; font-weight: 600; margin: 0 0 4px 0; }
.imbot-sub { font-size: 12px; opacity: 0.72; margin: 0; }
.imbot-tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.imbot-tab {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-primary, rgba(128,128,128,0.25));
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 12px;
}
.imbot-tab.active {
  background: var(--dsw-alias-brand-primary, #4f6ef7);
  border-color: var(--dsw-alias-brand-primary, #4f6ef7);
  color: #fff;
}
.imbot-layout {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 18px;
  min-height: 520px;
}
.imbot-layout.compact {
  grid-template-columns: 185px minmax(0, 1fr);
  gap: 12px;
}
@media (max-width: 720px) {
  .imbot-layout, .imbot-layout.compact { grid-template-columns: 1fr; }
}
.imbot-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  border-right: 1px solid var(--dsw-alias-border-primary, rgba(128,128,128,0.2));
  padding-right: 12px;
  min-width: 0;
}
.imbot-group-label {
  font-size: 11px;
  font-weight: 600;
  opacity: 0.6;
  text-transform: uppercase;
  margin: 8px 4px 2px;
}
.imbot-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
  min-width: 0;
}
.imbot-item:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(128,128,128,0.1));
}
.imbot-item.active {
  background: var(--dsw-specific-sidebar-nav-item-active, rgba(79,110,247,0.14));
  border-color: var(--dsw-alias-brand-primary, #4f6ef7);
}
.imbot-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 8px;
  flex: none;
}
.imbot-dot.connected { background: #22c55e; }
.imbot-dot.connecting, .imbot-dot.qr_required { background: #f59e0b; }
.imbot-dot.error { background: #ef4444; }
.imbot-dot.disabled, .imbot-dot.disconnected { background: #9ca3af; }
.imbot-card {
  border: 1px solid var(--dsw-alias-border-primary, rgba(128,128,128,0.22));
  border-radius: 12px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}
.imbot-row {
  display: grid;
  grid-template-columns: 148px minmax(0, 1fr);
  gap: 10px;
  align-items: center;
}
.imbot-label { font-size: 12px; font-weight: 500; opacity: 0.85; }
.imbot-input, .imbot-select, .imbot-textarea {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-primary, rgba(128,128,128,0.32));
  background: var(--dsw-alias-bg-input, transparent);
  color: inherit;
  font-size: 12px;
}
.imbot-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
.imbot-btn {
  padding: 6px 13px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-primary, rgba(128,128,128,0.3));
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 12px;
  white-space: nowrap;
}
.imbot-btn.primary {
  background: var(--dsw-alias-brand-primary, #4f6ef7);
  border-color: var(--dsw-alias-brand-primary, #4f6ef7);
  color: #fff;
}
.imbot-btn.danger {
  background: #ef4444;
  border-color: #ef4444;
  color: #fff;
}
.imbot-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.imbot-hint {
  font-size: 12px;
  padding: 9px 12px;
  border-radius: 8px;
  background: rgba(79,110,247,0.08);
  line-height: 1.5;
}
.imbot-err {
  font-size: 12px;
  padding: 9px 12px;
  border-radius: 8px;
  background: rgba(239,68,68,0.12);
  color: #ef4444;
  word-break: break-word;
}
.imbot-qr-box {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding: 14px;
  border-radius: 10px;
  border: 1px dashed var(--dsw-alias-border-primary, rgba(128,128,128,0.4));
}
.imbot-qr-img {
  width: 180px;
  height: 180px;
  border-radius: 8px;
  background: #fff;
  padding: 6px;
}
.imbot-badge {
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 99px;
  background: rgba(128,128,128,0.15);
  white-space: nowrap;
}
`;

function injectStyles(): void {
  if (typeof document === 'undefined') return;
  if (document.querySelector(`style[data-plugin-css="${STYLE_ID}"]`)) return;
  const tag = document.createElement('style');
  tag.dataset.plugin = NS;
  tag.dataset.pluginCss = STYLE_ID;
  tag.textContent = STYLES;
  document.head.appendChild(tag);
}

interface ClientConnectionLike {
  rpc?: {
    call(
      channel: string,
      endpoint: string,
      payload: unknown,
    ): Promise<{ ok: true; value: unknown } | { ok: false; error: { message?: string } }>;
  };
}

/**
 * Cross-surface host caller:
 * 1) Official DSH Connection RPC (`connection.rpc.call('/imbot', endpoint, payload)`) -> works on Web & Desktop Electron
 * 2) DSH 0.2.2+ Connection Fetch (`POST /api/imbot.rpc`)
 * 3) Direct `httpServer` REST fallback (`/api/imbot/...`)
 */
async function callHost<T>(
  connection: ClientConnectionLike | undefined,
  endpoint: string,
  payload: Record<string, unknown>,
  restFallback: { path: string; method?: string; body?: unknown },
): Promise<T> {
  const errors: string[] = [];

  // 1. Primary: DSH Connection Fetch route (/api/imbot.rpc) — verified live on DSH 0.2.2+ Desktop & Web
  try {
    const res = await fetch('/api/imbot.rpc', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ endpoint, payload }),
    });
    if (res.status !== 404 && res.status !== 405) {
      const json = (await res.json()) as { ok?: boolean; value?: T; error?: { message?: string } };
      if (!res.ok || !json.ok) {
        throw new Error(json.error?.message || `HTTP ${res.status}`);
      }
      return json.value as T;
    }
    errors.push(`fetch(/api/imbot.rpc): HTTP ${res.status}`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (!msg.includes('HTTP 404') && !msg.includes('HTTP 405')) {
      throw err;
    }
    errors.push(`fetch(/api/imbot.rpc): ${msg}`);
  }

  // 2. Fallback: Official DSH Connection RPC (/imbot)
  if (connection?.rpc?.call) {
    try {
      const res = await connection.rpc.call('/imbot', endpoint, payload);
      if (res && res.ok) return res.value as T;
      const errMsg = res && !res.ok ? res.error?.message || 'RPC error' : 'Invalid RPC response';
      throw new Error(errMsg);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!msg.includes('HTTP 404') && !msg.includes('HTTP 405') && !msg.includes('transport failure')) {
        throw err;
      }
      errors.push(`rpc(/imbot/${endpoint}): ${msg}`);
    }
  }

  // 3. Fallback: Direct httpServer REST (/api/imbot/*)
  const res = await fetch(`${API_BASE}${restFallback.path}`, {
    method: restFallback.method ?? 'GET',
    headers: { 'content-type': 'application/json' },
    ...(restFallback.body !== undefined ? { body: JSON.stringify(restFallback.body) } : {}),
  });
  const text = await res.text();
  let json: { ok?: boolean; data?: T; error?: string; message?: string };
  try {
    json = JSON.parse(text) as { ok?: boolean; data?: T; error?: string; message?: string };
  } catch {
    const detail = errors.length > 0 ? ` (${errors.join(' | ')})` : '';
    throw new Error(`HTTP ${res.status}: ${text.slice(0, 120) || res.statusText}${detail}`);
  }
  if (!res.ok || !json.ok) {
    throw new Error(json.error || json.message || `HTTP ${res.status}`);
  }
  return json.data as T;
}

const STATE_LABELS: Record<string, string> = {
  connected: '已连接',
  connecting: '连接中',
  qr_required: '待扫码',
  error: '异常',
  disconnected: '未连接',
  disabled: '未启用',
};

function ImBotPanelIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="6" width="18" height="12" rx="4" />
      <circle cx="9" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="15" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <path d="M12 3v3" />
      <path d="M8 21l2-3h4l2 3" />
    </svg>
  );
}

function ImBotSettingsSection(props: { connection?: ClientConnectionLike; fullPage?: boolean }) {
  const connection = props.connection;
  const fullPage = Boolean(props.fullPage);
  const [tab, setTab] = useState<'channels' | 'global' | 'sessions' | 'logs'>('channels');
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>('wechat');
  const [state, setState] = useState<ApiStatePayload | null>(null);
  const [draftChannel, setDraftChannel] = useState<Record<string, any> | null>(null);
  const [draftGlobal, setDraftGlobal] = useState<ImBotConfig['global'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [testChatId, setTestChatId] = useState('');
  const [testText, setTestText] = useState('👋 你好，这是来自 DeepSeek Harness (dsh-imbot) 的测试消息！');
  const [testMediaKind, setTestMediaKind] = useState<'image' | 'voice' | 'file'>('image');
  const [testMediaTarget, setTestMediaTarget] = useState('');

  useEffect(() => {
    injectStyles();
  }, []);

  const refresh = useCallback(async (syncDrafts = false) => {
    try {
      const data = await callHost<ApiStatePayload>(connection, 'state', {}, { path: '/state', method: 'GET' });
      setState(data);
      if (syncDrafts) {
        setDraftGlobal({ ...data.config.global });
        setDraftChannel({ ...(data.config.channels[selectedPlatform] as Record<string, any>) });
      }
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, [connection, selectedPlatform]);

  useEffect(() => {
    void refresh(true);
    const timer = setInterval(() => {
      void refresh(false);
    }, 3000);
    return () => clearInterval(timer);
  }, [refresh]);

  useEffect(() => {
    if (state) {
      setDraftChannel({ ...(state.config.channels[selectedPlatform] as Record<string, any>) });
      setNotice(null);
    }
  }, [selectedPlatform, state?.config.channels[selectedPlatform]?.mode]);

  const selectPlatform = (p: PlatformId) => {
    setSelectedPlatform(p);
    if (state) {
      setDraftChannel({ ...(state.config.channels[p] as Record<string, any>) });
    }
    setNotice(null);
    setError(null);
  };

  const descriptor = useMemo(
    () => state?.descriptors.find((d) => d.id === selectedPlatform),
    [state, selectedPlatform],
  );
  const status = state?.statuses[selectedPlatform];

  const updateField = (key: string, value: unknown) => {
    setDraftChannel((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const saveChannel = async () => {
    if (!draftChannel) return;
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      await callHost(
        connection,
        'channel.update',
        { platform: selectedPlatform, patch: draftChannel },
        { path: `/channels/${selectedPlatform}`, method: 'PUT', body: draftChannel },
      );
      setNotice(`已保存 ${descriptor?.nameZh ?? selectedPlatform} 配置并同步运行状态。`);
      await refresh(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  const toggleChannel = async (start: boolean) => {
    setSaving(true);
    setError(null);
    try {
      await callHost(
        connection,
        start ? 'channel.start' : 'channel.stop',
        { platform: selectedPlatform },
        { path: `/channels/${selectedPlatform}/${start ? 'start' : 'stop'}`, method: 'POST' },
      );
      await refresh(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  const triggerQr = async () => {
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const qr = await callHost<QrLoginState>(
        connection,
        'channel.qr',
        { platform: selectedPlatform },
        { path: `/channels/${selectedPlatform}/qr`, method: 'POST' },
      );
      setNotice(qr.message || '二维码已生成，请使用手机扫码确认。');
      await refresh(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  const sendTest = async () => {
    if (!testChatId.trim()) {
      setError('请先填写测试目标 Chat ID / User ID');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const payload = { chatId: testChatId.trim(), text: testText };
      await callHost(
        connection,
        'channel.test',
        { platform: selectedPlatform, ...payload },
        { path: `/channels/${selectedPlatform}/test`, method: 'POST', body: payload },
      );
      setNotice('测试消息已发送。');
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  const sendTestMedia = async () => {
    if (!testChatId.trim() || !testMediaTarget.trim()) {
      setError('请填写目标 Chat ID 和本地文件路径（或 URL）');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const target = testMediaTarget.trim();
      const isUrl = /^https?:\/\//i.test(target);
      const body = {
        chatId: testChatId.trim(),
        kind: testMediaKind,
        ...(isUrl ? { url: target } : { localPath: target }),
        caption: testText.trim() || undefined,
      };
      await callHost(
        connection,
        'channel.media',
        { platform: selectedPlatform, ...body },
        { path: `/channels/${selectedPlatform}/media`, method: 'POST', body },
      );
      setNotice(`已发送 ${testMediaKind} 多媒体测试附件。`);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  const saveGlobal = async () => {
    if (!draftGlobal) return;
    setSaving(true);
    setError(null);
    try {
      await callHost(
        connection,
        'config.global.update',
        draftGlobal as unknown as Record<string, unknown>,
        { path: '/config/global', method: 'PUT', body: draftGlobal },
      );
      setNotice('全局设置已保存。');
      await refresh(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  const decideApproval = async (id: string, decision: 'approved' | 'rejected') => {
    try {
      await callHost(
        connection,
        'approval.decide',
        { id, decision },
        { path: `/approvals/${id}/decide`, method: 'POST', body: { decision } },
      );
      await refresh(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  };

  const deleteBinding = async (platform: PlatformId, chatId: string) => {
    try {
      await callHost(
        connection,
        'binding.delete',
        { platform, chatId },
        { path: `/bindings/${platform}/${encodeURIComponent(chatId)}`, method: 'DELETE' },
      );
      await refresh(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  };

  const renderPlatformSpecificFields = () => {
    if (!draftChannel) return null;
    const mode = String(draftChannel.mode || '');

    const textField = (key: string, label: string, placeholder = '', secret = false) => (
      <div className="imbot-row" key={key}>
        <span className="imbot-label">{label}</span>
        <input
          className="imbot-input"
          type={secret ? 'password' : 'text'}
          value={String(draftChannel[key] ?? '')}
          placeholder={placeholder}
          onChange={(e) => updateField(key, e.target.value)}
        />
      </div>
    );

    switch (selectedPlatform) {
      case 'wechat':
        return mode === 'ilink' ? (
          <>
            {textField('ilinkBaseUrl', 'iLink API 地址', 'https://ilinkai.weixin.qq.com')}
            {textField('ilinkCdnBaseUrl', 'iLink CDN 媒体地址', 'https://novac2c.cdn.weixin.qq.com/c2c')}
            {textField('botToken', 'Bot Token (扫码自动填入)', '扫码登录后自动保存', true)}
            {textField('botAccountId', '绑定账号 ID', '自动获取')}
          </>
        ) : (
          <>
            {textField('appId', '公众号 / 客服 AppID')}
            {textField('appSecret', 'AppSecret', '', true)}
            {textField('webhookToken', 'Webhook Token', '', true)}
            {textField('encodingAesKey', 'EncodingAESKey (可选)', '43 位加密密钥', true)}
          </>
        );

      case 'feishu':
        return (
          <>
            <div className="imbot-row">
              <span className="imbot-label">服务区域</span>
              <select
                className="imbot-select"
                value={String(draftChannel.domain || 'feishu')}
                onChange={(e) => updateField('domain', e.target.value)}
              >
                <option value="feishu">飞书中国 (open.feishu.cn)</option>
                <option value="lark">Lark 国际版 (open.larksuite.com)</option>
              </select>
            </div>
            {textField('appId', 'App ID', 'cli_...')}
            {textField('appSecret', 'App Secret', '', true)}
            {mode === 'webhook' && textField('verificationToken', 'Verification Token', '', true)}
          </>
        );

      case 'wecom':
        return mode === 'aibot_ws' ? (
          <>
            {textField('wsUrl', '长连接网关', 'wss://openws.work.weixin.qq.com')}
            {textField('botId', '智能机器人 Bot ID')}
            {textField('botSecret', '智能机器人 Secret', '', true)}
          </>
        ) : (
          <>
            {textField('corpId', '企业 CorpID')}
            {textField('agentId', '自建应用 AgentID')}
            {textField('corpSecret', '自建应用 Secret', '', true)}
            {textField('callbackToken', '回调 Token', '', true)}
            {textField('encodingAesKey', 'EncodingAESKey', '43 位字符', true)}
          </>
        );

      case 'dingtalk':
        return (
          <>
            {textField('clientId', 'Client ID (AppKey)')}
            {textField('clientSecret', 'Client Secret (AppSecret)', '', true)}
            {textField('robotCode', 'Robot Code (可选)', '默认同 Client ID')}
          </>
        );

      case 'qq':
        return mode === 'official' ? (
          <>
            {textField('appId', 'QQ Bot AppID')}
            {textField('appSecret', 'QQ Bot AppSecret', '', true)}
            <div className="imbot-row">
              <span className="imbot-label">沙箱环境</span>
              <label>
                <input
                  type="checkbox"
                  checked={Boolean(draftChannel.sandbox)}
                  onChange={(e) => updateField('sandbox', e.target.checked)}
                />{' '}
                使用沙箱网关 (sandbox.api.sgroup.qq.com)
              </label>
            </div>
          </>
        ) : (
          <>
            <div className="imbot-row">
              <span className="imbot-label">OneBot WS 方向</span>
              <select
                className="imbot-select"
                value={String(draftChannel.onebotMode || 'forward')}
                onChange={(e) => updateField('onebotMode', e.target.value)}
              >
                <option value="forward">正向 WS (DSH 主动连接 NapCat / Lagrange)</option>
                <option value="reverse">反向 WS (监听 /api/imbot/onebot)</option>
              </select>
            </div>
            {draftChannel.onebotMode !== 'reverse' &&
              textField('onebotWsUrl', 'OneBot WS 地址', 'ws://127.0.0.1:3001')}
            {textField('onebotToken', 'Access Token (可选)', '', true)}
          </>
        );

      case 'telegram':
        return (
          <>
            {textField('botToken', 'Bot Token', '123456:ABC-DEF...', true)}
            {textField('apiBaseUrl', 'Bot API 地址', 'https://api.telegram.org')}
            {mode === 'webhook' && textField('webhookSecret', 'Webhook Secret Token', '', true)}
          </>
        );

      case 'whatsapp':
        return mode === 'cloud_api' ? (
          <>
            {textField('phoneNumberId', 'Phone Number ID')}
            {textField('accessToken', 'Permanent Access Token', '', true)}
            {textField('verifyToken', 'Webhook Verify Token', '', true)}
            {textField('appSecret', 'Meta App Secret (可选签名校验)', '', true)}
            {textField('apiVersion', 'Graph API 版本', 'v21.0')}
          </>
        ) : (
          <div className="imbot-hint">
            多设备扫码直连模式无需 API Token。确保已安装可选依赖 <code>@whiskeysockets/baileys</code> 后点击下方「生成扫码二维码」。
          </div>
        );

      case 'slack':
        return (
          <>
            {textField('botToken', 'Bot User OAuth Token', 'xoxb-...', true)}
            {textField('appToken', 'App-Level Token (Socket Mode)', 'xapp-...', true)}
          </>
        );

      case 'discord':
        return (
          <>
            {textField('botToken', 'Bot Token', '', true)}
            {textField('applicationId', 'Application ID (可选)')}
            {textField('intents', 'Gateway Intents 位掩码', '37377')}
          </>
        );

      case 'matrix':
        return (
          <>
            {textField('homeserverUrl', 'Homeserver URL', 'https://matrix.org')}
            {textField('userId', 'Matrix User ID', '@bot:matrix.org')}
            {textField('accessToken', 'Access Token', 'syt_...', true)}
            <div className="imbot-row">
              <span className="imbot-label">自动加入邀请</span>
              <label>
                <input
                  type="checkbox"
                  checked={Boolean(draftChannel.autoJoin)}
                  onChange={(e) => updateField('autoJoin', e.target.checked)}
                />{' '}
                收到房间邀请时自动加入
              </label>
            </div>
          </>
        );
    }
  };

  if (loading || !state) {
    return (
      <div className="imbot-root">
        <div>正在加载 IM Bot 配置…</div>
        {error && <div className="imbot-err">{error}</div>}
      </div>
    );
  }

  const cnPlatforms = state.descriptors.filter((d) => d.region === 'cn');
  const globalPlatforms = state.descriptors.filter((d) => d.region === 'global');

  const content = (
    <div className="imbot-root">
      <div className="imbot-header">
        <div>
          <h3 className="imbot-title">{zh.title}</h3>
          <p className="imbot-sub">{zh.subtitle}</p>
        </div>
        <div className="imbot-tabs">
          <button className={`imbot-tab ${tab === 'channels' ? 'active' : ''}`} onClick={() => setTab('channels')}>
            渠道接入 (10)
          </button>
          <button className={`imbot-tab ${tab === 'global' ? 'active' : ''}`} onClick={() => setTab('global')}>
            全局与安全
          </button>
          <button className={`imbot-tab ${tab === 'sessions' ? 'active' : ''}`} onClick={() => setTab('sessions')}>
            会话与审批 ({state.bindings.length} / {state.approvals.length})
          </button>
          <button className={`imbot-tab ${tab === 'logs' ? 'active' : ''}`} onClick={() => setTab('logs')}>
            运行日志 ({state.logs?.length ?? 0})
          </button>
        </div>
      </div>

      {error && <div className="imbot-err">⚠️ {error}</div>}
      {notice && <div className="imbot-hint">✅ {notice}</div>}

      {tab === 'channels' && draftChannel && descriptor && status && (
        <div className={`imbot-layout ${fullPage ? '' : 'compact'}`}>
          <div className="imbot-list">
            <div className="imbot-group-label">国内主流 IM</div>
            {cnPlatforms.map((p) => {
              const st = state.statuses[p.id];
              return (
                <button
                  key={p.id}
                  className={`imbot-item ${selectedPlatform === p.id ? 'active' : ''}`}
                  onClick={() => selectPlatform(p.id)}
                >
                  <span>
                    <span className={`imbot-dot ${st.state}`} />
                    {p.nameZh}
                  </span>
                  <span className="imbot-badge">{STATE_LABELS[st.state] ?? st.state}</span>
                </button>
              );
            })}
            <div className="imbot-group-label">国际 & 自建 IM</div>
            {globalPlatforms.map((p) => {
              const st = state.statuses[p.id];
              return (
                <button
                  key={p.id}
                  className={`imbot-item ${selectedPlatform === p.id ? 'active' : ''}`}
                  onClick={() => selectPlatform(p.id)}
                >
                  <span>
                    <span className={`imbot-dot ${st.state}`} />
                    {p.nameZh}
                  </span>
                  <span className="imbot-badge">{STATE_LABELS[st.state] ?? st.state}</span>
                </button>
              );
            })}
          </div>

          <div className="imbot-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>{descriptor.nameZh}</strong>{' '}
                <span className="imbot-badge">{STATE_LABELS[status.state] ?? status.state}</span>
                {status.botName && <span style={{ marginLeft: 8, opacity: 0.7 }}>{status.botName}</span>}
              </div>
              <div className="imbot-actions">
                <span style={{ fontSize: 11, opacity: 0.7 }}>
                  收 {status.messagesIn} / 发 {status.messagesOut}
                </span>
                {status.enabled ? (
                  <button className="imbot-btn" disabled={saving} onClick={() => toggleChannel(false)}>
                    停止
                  </button>
                ) : (
                  <button className="imbot-btn primary" disabled={saving} onClick={() => toggleChannel(true)}>
                    启动
                  </button>
                )}
              </div>
            </div>

            <div className="imbot-hint">{descriptor.docsHintZh}</div>
            {status.lastError && <div className="imbot-err">最近错误：{status.lastError}</div>}

            <div className="imbot-row">
              <span className="imbot-label">启用渠道</span>
              <label>
                <input
                  type="checkbox"
                  checked={Boolean(draftChannel.enabled)}
                  onChange={(e) => updateField('enabled', e.target.checked)}
                />{' '}
                启动 DSH 时自动连接该渠道
              </label>
            </div>

            <div className="imbot-row">
              <span className="imbot-label">接入协议模式</span>
              <select
                className="imbot-select"
                value={String(draftChannel.mode)}
                onChange={(e) => updateField('mode', e.target.value)}
              >
                {descriptor.modes.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.labelZh}
                  </option>
                ))}
              </select>
            </div>

            {descriptor.webhookPath && (
              <div className="imbot-row">
                <span className="imbot-label">Webhook / WS 路径</span>
                <input
                  className="imbot-input"
                  readOnly
                  value={`${typeof window !== 'undefined' ? window.location.origin : ''}${descriptor.webhookPath}`}
                />
              </div>
            )}

            {renderPlatformSpecificFields()}

            {descriptor.supportsQr &&
              ((selectedPlatform === 'wechat' && draftChannel.mode === 'ilink') ||
                (selectedPlatform === 'whatsapp' && draftChannel.mode === 'baileys')) && (
                <div className="imbot-qr-box">
                  {status.qr?.qrDataUrl ? (
                    <img className="imbot-qr-img" src={status.qr.qrDataUrl} alt="Login QR Code" />
                  ) : null}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div>{status.qr?.message || '点击下方按钮生成扫码登录二维码'}</div>
                    <div>
                      <button className="imbot-btn primary" disabled={saving} onClick={triggerQr}>
                        生成 / 刷新扫码二维码
                      </button>
                    </div>
                  </div>
                </div>
              )}

            <hr style={{ border: 0, borderTop: '1px solid rgba(128,128,128,0.2)', width: '100%' }} />

            <div className="imbot-row">
              <span className="imbot-label">私聊权限策略</span>
              <select
                className="imbot-select"
                value={String(draftChannel.dmPolicy)}
                onChange={(e) => updateField('dmPolicy', e.target.value)}
              >
                <option value="open">开放 (允许所有私聊用户)</option>
                <option value="allowlist">白名单 (仅允许下方用户 ID)</option>
                <option value="disabled">禁用私聊</option>
              </select>
            </div>

            <div className="imbot-row">
              <span className="imbot-label">群聊触发策略</span>
              <select
                className="imbot-select"
                value={String(draftChannel.groupPolicy)}
                onChange={(e) => updateField('groupPolicy', e.target.value)}
              >
                <option value="mention">仅 @机器人 或斜杠指令触发</option>
                <option value="open">响应所有群消息</option>
                <option value="allowlist">仅白名单群聊</option>
                <option value="disabled">禁用群聊</option>
              </select>
            </div>

            <div className="imbot-row">
              <span className="imbot-label">用户白名单 (逗号分隔)</span>
              <input
                className="imbot-input"
                value={(draftChannel.allowUsers || []).join(', ')}
                placeholder="user_id_1, user_id_2"
                onChange={(e) =>
                  updateField(
                    'allowUsers',
                    e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  )
                }
              />
            </div>

            <div className="imbot-row">
              <span className="imbot-label">群聊白名单 (逗号分隔)</span>
              <input
                className="imbot-input"
                value={(draftChannel.allowGroups || []).join(', ')}
                placeholder="group_id_1, group_id_2"
                onChange={(e) =>
                  updateField(
                    'allowGroups',
                    e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  )
                }
              />
            </div>

            <div className="imbot-row">
              <span className="imbot-label">绑定工作区</span>
              <select
                className="imbot-select"
                value={String(draftChannel.defaultWorkspace || '')}
                onChange={(e) => updateField('defaultWorkspace', e.target.value)}
              >
                <option value="">跟随全局默认工作区</option>
                {state.workspaces.map((ws) => (
                  <option key={ws.id} value={ws.path}>
                    {ws.title ? `${ws.title} (${ws.path})` : ws.path}
                  </option>
                ))}
              </select>
            </div>

            <div className="imbot-row">
              <span className="imbot-label">输出与流式选项</span>
              <div className="imbot-actions">
                <label>
                  <input
                    type="checkbox"
                    checked={Boolean(draftChannel.streaming)}
                    onChange={(e) => updateField('streaming', e.target.checked)}
                  />{' '}
                  流式回复
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={Boolean(draftChannel.showToolCalls)}
                    onChange={(e) => updateField('showToolCalls', e.target.checked)}
                  />{' '}
                  执行中临时显示工具进度
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={Boolean(draftChannel.showReasoning)}
                    onChange={(e) => updateField('showReasoning', e.target.checked)}
                  />{' '}
                  思考中临时显示思考过程
                </label>
              </div>
            </div>

            <div className="imbot-actions">
              <button className="imbot-btn primary" disabled={saving} onClick={saveChannel}>
                保存并应用配置
              </button>
            </div>

            <hr style={{ border: 0, borderTop: '1px solid rgba(128,128,128,0.2)', width: '100%' }} />

            <div className="imbot-row">
              <span className="imbot-label">发送测试消息</span>
              <div className="imbot-actions">
                <input
                  className="imbot-input"
                  style={{ maxWidth: 200 }}
                  placeholder="目标 Chat ID / User ID"
                  value={testChatId}
                  onChange={(e) => setTestChatId(e.target.value)}
                />
                <input
                  className="imbot-input"
                  style={{ flex: 1, minWidth: 160 }}
                  value={testText}
                  onChange={(e) => setTestText(e.target.value)}
                />
                <button className="imbot-btn" disabled={saving} onClick={sendTest}>
                  发送文本
                </button>
              </div>
            </div>

            <div className="imbot-row">
              <span className="imbot-label">发送多媒体测试</span>
              <div className="imbot-actions">
                <select
                  className="imbot-select"
                  style={{ maxWidth: 110 }}
                  value={testMediaKind}
                  onChange={(e) => setTestMediaKind(e.target.value as 'image' | 'voice' | 'file')}
                >
                  <option value="image">图片</option>
                  <option value="voice">语音</option>
                  <option value="file">文件</option>
                </select>
                <input
                  className="imbot-input"
                  style={{ flex: 1, minWidth: 180 }}
                  placeholder="本地绝对路径或图片/文件 URL"
                  value={testMediaTarget}
                  onChange={(e) => setTestMediaTarget(e.target.value)}
                />
                <button className="imbot-btn" disabled={saving} onClick={sendTestMedia}>
                  发送附件
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'global' && draftGlobal && (
        <div className="imbot-card">
          <div className="imbot-row">
            <span className="imbot-label">全局默认工作区</span>
            <input
              className="imbot-input"
              value={draftGlobal.defaultWorkspace}
              placeholder="留空则自动使用 DSH 第一个工作区"
              onChange={(e) => setDraftGlobal({ ...draftGlobal, defaultWorkspace: e.target.value })}
            />
          </div>
          <div className="imbot-row">
            <span className="imbot-label">全局默认 Agent 预设</span>
            <select
              className="imbot-select"
              value={draftGlobal.defaultPreset}
              onChange={(e) => setDraftGlobal({ ...draftGlobal, defaultPreset: e.target.value })}
            >
              <option value="">跟随 DSH 默认预设</option>
              {state.presets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name ? `${p.name} (${p.id})` : p.id}
                </option>
              ))}
            </select>
          </div>
          <div className="imbot-row">
            <span className="imbot-label">IM 远程工具审批</span>
            <label>
              <input
                type="checkbox"
                checked={draftGlobal.remoteApprovalEnabled}
                onChange={(e) => setDraftGlobal({ ...draftGlobal, remoteApprovalEnabled: e.target.checked })}
              />{' '}
              拦截敏感工具执行并通过 IM 按钮或 /approve 远程审批
            </label>
          </div>
          <div className="imbot-row">
            <span className="imbot-label">审批超时时间 (秒)</span>
            <input
              className="imbot-input"
              type="number"
              min={15}
              max={600}
              value={draftGlobal.approvalTimeoutSec}
              onChange={(e) => setDraftGlobal({ ...draftGlobal, approvalTimeoutSec: Number(e.target.value) || 120 })}
            />
          </div>
          <div className="imbot-row">
            <span className="imbot-label">单条消息分段上限</span>
            <input
              className="imbot-input"
              type="number"
              min={500}
              max={10000}
              value={draftGlobal.maxChunkChars}
              onChange={(e) => setDraftGlobal({ ...draftGlobal, maxChunkChars: Number(e.target.value) || 3500 })}
            />
          </div>
          <div className="imbot-actions">
            <button className="imbot-btn primary" disabled={saving} onClick={saveGlobal}>
              保存全局设置
            </button>
          </div>
        </div>
      )}

      {tab === 'sessions' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="imbot-card">
            <strong>待处理的工具审批 ({state.approvals.length})</strong>
            {state.approvals.length === 0 ? (
              <div style={{ opacity: 0.65 }}>当前没有待处理的工具执行审批请求。</div>
            ) : (
              state.approvals.map((a) => (
                <div
                  key={a.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 10px',
                    borderRadius: 6,
                    background: 'rgba(245,158,11,0.1)',
                  }}
                >
                  <div>
                    <strong>#{a.id}</strong> [{a.platform}] 工具 <code>{a.toolName}</code>
                    {a.reason ? ` — ${a.reason}` : ''}
                  </div>
                  <div className="imbot-actions">
                    <button className="imbot-btn primary" onClick={() => decideApproval(a.id, 'approved')}>
                      批准
                    </button>
                    <button className="imbot-btn danger" onClick={() => decideApproval(a.id, 'rejected')}>
                      拒绝
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="imbot-card">
            <strong>活跃会话绑定 ({state.bindings.length})</strong>
            {state.bindings.length === 0 ? (
              <div style={{ opacity: 0.65 }}>暂无 IM 会话绑定。向任意已启用的机器人发消息即可自动创建。</div>
            ) : (
              state.bindings.map((b) => (
                <div
                  key={b.key}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 10px',
                    borderRadius: 6,
                    border: '1px solid rgba(128,128,128,0.2)',
                  }}
                >
                  <div>
                    <strong>{b.platform}</strong> / <code>{b.chatId}</code> → Session <code>{b.sessionId}</code>
                    <div style={{ fontSize: 11, opacity: 0.7 }}>工作区：{b.workspacePath}</div>
                  </div>
                  <button className="imbot-btn" onClick={() => deleteBinding(b.platform, b.chatId)}>
                    解绑重置
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'logs' && (
        <div className="imbot-card">
          <strong>最近运行日志（每 3 秒自动刷新）</strong>
          {!state.logs || state.logs.length === 0 ? (
            <div style={{ opacity: 0.65 }}>暂无日志，向机器人发送一条消息后此处会实时显示收发与 DSH 会话事件。</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 480, overflowY: 'auto', fontFamily: 'monospace', fontSize: 12 }}>
              {state.logs.map((entry, idx) => (
                <div
                  key={`${entry.time}-${idx}`}
                  style={{
                    padding: '6px 8px',
                    borderRadius: 6,
                    background:
                      entry.level === 'error'
                        ? 'rgba(239,68,68,0.12)'
                        : entry.level === 'warn'
                          ? 'rgba(245,158,11,0.12)'
                          : 'rgba(128,128,128,0.08)',
                    color: entry.level === 'error' ? '#ef4444' : 'inherit',
                    wordBreak: 'break-all',
                  }}
                >
                  [{new Date(entry.time).toLocaleTimeString()}] [{entry.scope}] {entry.message}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="imbot-page">
        <div className="imbot-page-inner">{content}</div>
      </div>
    );
  }
  return content;
}

export const inject = ['slots', 'locale', 'connection'];

export function apply(ctx: any): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-imbot: dictionaries');
  const t = ctx.locale.bind(NS);
  const connection = typeof ctx.get === 'function' ? ctx.get('connection') : ctx.connection;

  // 1. Primary entry: Left main sidebar under "插件" (order: 0) + full-width main page
  ctx.slots.inject('main', () =>
    ctx.slots.register(
      {
        name: 'main',
        key: PANEL_ID,
        locale: NS,
        inject: () => ({ connection, fullPage: true }),
      },
      ImBotSettingsSection,
    ),
  );

  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      {
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 5,
        label: () => t('nav'),
        locale: NS,
      },
      ImBotPanelIcon,
    ),
  );

  // 2. Secondary entry: Keep Settings -> IM Bot available as well
  ctx.slots.inject('settings.section', () =>
    ctx.slots.register(
      {
        name: 'settings.section',
        id: PANEL_ID,
        order: 60,
        label: () => t('nav'),
        locale: NS,
        inject: () => ({ connection, fullPage: false }),
      },
      ImBotSettingsSection,
    ),
  );
}
