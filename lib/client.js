window.__ModuleLoader__.load({
  id: "dsh-imbot",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var NS = "dsh-imbot";
var API_BASE = "/api/imbot";
var zh = {
  nav: "IM \u673A\u5668\u4EBA",
  title: "IM \u673A\u5668\u4EBA\u805A\u5408\u63A5\u5165 (dsh-imbot)",
  subtitle: "\u5C06\u5FAE\u4FE1\u3001\u98DE\u4E66\u3001\u4F01\u5FAE\u3001\u9489\u9489\u3001QQ\u3001Telegram\u3001WhatsApp\u3001Slack\u3001Discord\u3001Matrix \u63A5\u5165 DeepSeek Harness"
};
var en = {
  nav: "IM Bot",
  title: "IM Bot Bridge (dsh-imbot)",
  subtitle: "Connect WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord & Matrix to DSH"
};
var PANEL_ID = "imbot";
var STYLE_ID = "dsh-imbot/settings.css";
var STYLES = `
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
function injectStyles() {
  if (typeof document === "undefined") return;
  if (document.querySelector(`style[data-plugin-css="${STYLE_ID}"]`)) return;
  const tag = document.createElement("style");
  tag.dataset.plugin = NS;
  tag.dataset.pluginCss = STYLE_ID;
  tag.textContent = STYLES;
  document.head.appendChild(tag);
}
async function callHost(connection, endpoint, payload, restFallback) {
  const errors = [];
  try {
    const res2 = await fetch("/api/imbot.rpc", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ endpoint, payload })
    });
    if (res2.status !== 404 && res2.status !== 405) {
      const json2 = await res2.json();
      if (!res2.ok || !json2.ok) {
        throw new Error(json2.error?.message || `HTTP ${res2.status}`);
      }
      return json2.value;
    }
    errors.push(`fetch(/api/imbot.rpc): HTTP ${res2.status}`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (!msg.includes("HTTP 404") && !msg.includes("HTTP 405")) {
      throw err;
    }
    errors.push(`fetch(/api/imbot.rpc): ${msg}`);
  }
  if (connection?.rpc?.call) {
    try {
      const res2 = await connection.rpc.call("/imbot", endpoint, payload);
      if (res2 && res2.ok) return res2.value;
      const errMsg = res2 && !res2.ok ? res2.error?.message || "RPC error" : "Invalid RPC response";
      throw new Error(errMsg);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!msg.includes("HTTP 404") && !msg.includes("HTTP 405") && !msg.includes("transport failure")) {
        throw err;
      }
      errors.push(`rpc(/imbot/${endpoint}): ${msg}`);
    }
  }
  const res = await fetch(`${API_BASE}${restFallback.path}`, {
    method: restFallback.method ?? "GET",
    headers: { "content-type": "application/json" },
    ...restFallback.body !== void 0 ? { body: JSON.stringify(restFallback.body) } : {}
  });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    const detail = errors.length > 0 ? ` (${errors.join(" | ")})` : "";
    throw new Error(`HTTP ${res.status}: ${text.slice(0, 120) || res.statusText}${detail}`);
  }
  if (!res.ok || !json.ok) {
    throw new Error(json.error || json.message || `HTTP ${res.status}`);
  }
  return json.data;
}
var STATE_LABELS = {
  connected: "\u5DF2\u8FDE\u63A5",
  connecting: "\u8FDE\u63A5\u4E2D",
  qr_required: "\u5F85\u626B\u7801",
  error: "\u5F02\u5E38",
  disconnected: "\u672A\u8FDE\u63A5",
  disabled: "\u672A\u542F\u7528"
};
function ImBotPanelIcon({ size = 16 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "6", width: "18", height: "12", rx: "4" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "9", cy: "12", r: "1.4", fill: "currentColor", stroke: "none" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "15", cy: "12", r: "1.4", fill: "currentColor", stroke: "none" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3v3" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 21l2-3h4l2 3" })
      ]
    }
  );
}
function ImBotSettingsSection(props) {
  const connection = props.connection;
  const fullPage = Boolean(props.fullPage);
  const [tab, setTab] = (0, import_react.useState)("channels");
  const [selectedPlatform, setSelectedPlatform] = (0, import_react.useState)("wechat");
  const [state, setState] = (0, import_react.useState)(null);
  const [draftChannel, setDraftChannel] = (0, import_react.useState)(null);
  const [draftGlobal, setDraftGlobal] = (0, import_react.useState)(null);
  const [loading, setLoading] = (0, import_react.useState)(true);
  const [saving, setSaving] = (0, import_react.useState)(false);
  const [notice, setNotice] = (0, import_react.useState)(null);
  const [error, setError] = (0, import_react.useState)(null);
  const [testChatId, setTestChatId] = (0, import_react.useState)("");
  const [testText, setTestText] = (0, import_react.useState)("\u{1F44B} \u4F60\u597D\uFF0C\u8FD9\u662F\u6765\u81EA DeepSeek Harness (dsh-imbot) \u7684\u6D4B\u8BD5\u6D88\u606F\uFF01");
  const [testMediaKind, setTestMediaKind] = (0, import_react.useState)("image");
  const [testMediaTarget, setTestMediaTarget] = (0, import_react.useState)("");
  (0, import_react.useEffect)(() => {
    injectStyles();
  }, []);
  const refresh = (0, import_react.useCallback)(async (syncDrafts = false) => {
    try {
      const data = await callHost(connection, "state", {}, { path: "/state", method: "GET" });
      setState(data);
      if (syncDrafts) {
        setDraftGlobal({ ...data.config.global });
        setDraftChannel({ ...data.config.channels[selectedPlatform] });
      }
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, [connection, selectedPlatform]);
  (0, import_react.useEffect)(() => {
    void refresh(true);
    const timer = setInterval(() => {
      void refresh(false);
    }, 3e3);
    return () => clearInterval(timer);
  }, [refresh]);
  (0, import_react.useEffect)(() => {
    if (state) {
      setDraftChannel({ ...state.config.channels[selectedPlatform] });
      setNotice(null);
    }
  }, [selectedPlatform, state?.config.channels[selectedPlatform]?.mode]);
  const selectPlatform = (p) => {
    setSelectedPlatform(p);
    if (state) {
      setDraftChannel({ ...state.config.channels[p] });
    }
    setNotice(null);
    setError(null);
  };
  const descriptor = (0, import_react.useMemo)(
    () => state?.descriptors.find((d) => d.id === selectedPlatform),
    [state, selectedPlatform]
  );
  const status = state?.statuses[selectedPlatform];
  const updateField = (key, value) => {
    setDraftChannel((prev) => prev ? { ...prev, [key]: value } : prev);
  };
  const saveChannel = async () => {
    if (!draftChannel) return;
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      await callHost(
        connection,
        "channel.update",
        { platform: selectedPlatform, patch: draftChannel },
        { path: `/channels/${selectedPlatform}`, method: "PUT", body: draftChannel }
      );
      setNotice(`\u5DF2\u4FDD\u5B58 ${descriptor?.nameZh ?? selectedPlatform} \u914D\u7F6E\u5E76\u540C\u6B65\u8FD0\u884C\u72B6\u6001\u3002`);
      await refresh(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };
  const toggleChannel = async (start) => {
    setSaving(true);
    setError(null);
    try {
      await callHost(
        connection,
        start ? "channel.start" : "channel.stop",
        { platform: selectedPlatform },
        { path: `/channels/${selectedPlatform}/${start ? "start" : "stop"}`, method: "POST" }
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
      const qr = await callHost(
        connection,
        "channel.qr",
        { platform: selectedPlatform },
        { path: `/channels/${selectedPlatform}/qr`, method: "POST" }
      );
      setNotice(qr.message || "\u4E8C\u7EF4\u7801\u5DF2\u751F\u6210\uFF0C\u8BF7\u4F7F\u7528\u624B\u673A\u626B\u7801\u786E\u8BA4\u3002");
      await refresh(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };
  const sendTest = async () => {
    if (!testChatId.trim()) {
      setError("\u8BF7\u5148\u586B\u5199\u6D4B\u8BD5\u76EE\u6807 Chat ID / User ID");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const payload = { chatId: testChatId.trim(), text: testText };
      await callHost(
        connection,
        "channel.test",
        { platform: selectedPlatform, ...payload },
        { path: `/channels/${selectedPlatform}/test`, method: "POST", body: payload }
      );
      setNotice("\u6D4B\u8BD5\u6D88\u606F\u5DF2\u53D1\u9001\u3002");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };
  const sendTestMedia = async () => {
    if (!testChatId.trim() || !testMediaTarget.trim()) {
      setError("\u8BF7\u586B\u5199\u76EE\u6807 Chat ID \u548C\u672C\u5730\u6587\u4EF6\u8DEF\u5F84\uFF08\u6216 URL\uFF09");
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
        ...isUrl ? { url: target } : { localPath: target },
        caption: testText.trim() || void 0
      };
      await callHost(
        connection,
        "channel.media",
        { platform: selectedPlatform, ...body },
        { path: `/channels/${selectedPlatform}/media`, method: "POST", body }
      );
      setNotice(`\u5DF2\u53D1\u9001 ${testMediaKind} \u591A\u5A92\u4F53\u6D4B\u8BD5\u9644\u4EF6\u3002`);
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
        "config.global.update",
        draftGlobal,
        { path: "/config/global", method: "PUT", body: draftGlobal }
      );
      setNotice("\u5168\u5C40\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u3002");
      await refresh(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };
  const decideApproval = async (id, decision) => {
    try {
      await callHost(
        connection,
        "approval.decide",
        { id, decision },
        { path: `/approvals/${id}/decide`, method: "POST", body: { decision } }
      );
      await refresh(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  };
  const deleteBinding = async (platform, chatId) => {
    try {
      await callHost(
        connection,
        "binding.delete",
        { platform, chatId },
        { path: `/bindings/${platform}/${encodeURIComponent(chatId)}`, method: "DELETE" }
      );
      await refresh(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  };
  const renderPlatformSpecificFields = () => {
    if (!draftChannel) return null;
    const mode = String(draftChannel.mode || "");
    const textField = (key, label, placeholder = "", secret = false) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "input",
        {
          className: "imbot-input",
          type: secret ? "password" : "text",
          value: String(draftChannel[key] ?? ""),
          placeholder,
          onChange: (e) => updateField(key, e.target.value)
        }
      )
    ] }, key);
    switch (selectedPlatform) {
      case "wechat":
        return mode === "ilink" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          textField("ilinkBaseUrl", "iLink API \u5730\u5740", "https://ilinkai.weixin.qq.com"),
          textField("ilinkCdnBaseUrl", "iLink CDN \u5A92\u4F53\u5730\u5740", "https://novac2c.cdn.weixin.qq.com/c2c"),
          textField("botToken", "Bot Token (\u626B\u7801\u81EA\u52A8\u586B\u5165)", "\u626B\u7801\u767B\u5F55\u540E\u81EA\u52A8\u4FDD\u5B58", true),
          textField("botAccountId", "\u7ED1\u5B9A\u8D26\u53F7 ID", "\u81EA\u52A8\u83B7\u53D6")
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          textField("appId", "\u516C\u4F17\u53F7 / \u5BA2\u670D AppID"),
          textField("appSecret", "AppSecret", "", true),
          textField("webhookToken", "Webhook Token", "", true),
          textField("encodingAesKey", "EncodingAESKey (\u53EF\u9009)", "43 \u4F4D\u52A0\u5BC6\u5BC6\u94A5", true)
        ] });
      case "feishu":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u670D\u52A1\u533A\u57DF" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "select",
              {
                className: "imbot-select",
                value: String(draftChannel.domain || "feishu"),
                onChange: (e) => updateField("domain", e.target.value),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "feishu", children: "\u98DE\u4E66\u4E2D\u56FD (open.feishu.cn)" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "lark", children: "Lark \u56FD\u9645\u7248 (open.larksuite.com)" })
                ]
              }
            )
          ] }),
          textField("appId", "App ID", "cli_..."),
          textField("appSecret", "App Secret", "", true),
          mode === "webhook" && textField("verificationToken", "Verification Token", "", true)
        ] });
      case "wecom":
        return mode === "aibot_ws" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          textField("wsUrl", "\u957F\u8FDE\u63A5\u7F51\u5173", "wss://openws.work.weixin.qq.com"),
          textField("botId", "\u667A\u80FD\u673A\u5668\u4EBA Bot ID"),
          textField("botSecret", "\u667A\u80FD\u673A\u5668\u4EBA Secret", "", true)
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          textField("corpId", "\u4F01\u4E1A CorpID"),
          textField("agentId", "\u81EA\u5EFA\u5E94\u7528 AgentID"),
          textField("corpSecret", "\u81EA\u5EFA\u5E94\u7528 Secret", "", true),
          textField("callbackToken", "\u56DE\u8C03 Token", "", true),
          textField("encodingAesKey", "EncodingAESKey", "43 \u4F4D\u5B57\u7B26", true)
        ] });
      case "dingtalk":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          textField("clientId", "Client ID (AppKey)"),
          textField("clientSecret", "Client Secret (AppSecret)", "", true),
          textField("robotCode", "Robot Code (\u53EF\u9009)", "\u9ED8\u8BA4\u540C Client ID")
        ] });
      case "qq":
        return mode === "official" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          textField("appId", "QQ Bot AppID"),
          textField("appSecret", "QQ Bot AppSecret", "", true),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u6C99\u7BB1\u73AF\u5883" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "checkbox",
                  checked: Boolean(draftChannel.sandbox),
                  onChange: (e) => updateField("sandbox", e.target.checked)
                }
              ),
              " ",
              "\u4F7F\u7528\u6C99\u7BB1\u7F51\u5173 (sandbox.api.sgroup.qq.com)"
            ] })
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "OneBot WS \u65B9\u5411" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "select",
              {
                className: "imbot-select",
                value: String(draftChannel.onebotMode || "forward"),
                onChange: (e) => updateField("onebotMode", e.target.value),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "forward", children: "\u6B63\u5411 WS (DSH \u4E3B\u52A8\u8FDE\u63A5 NapCat / Lagrange)" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "reverse", children: "\u53CD\u5411 WS (\u76D1\u542C /api/imbot/onebot)" })
                ]
              }
            )
          ] }),
          draftChannel.onebotMode !== "reverse" && textField("onebotWsUrl", "OneBot WS \u5730\u5740", "ws://127.0.0.1:3001"),
          textField("onebotToken", "Access Token (\u53EF\u9009)", "", true)
        ] });
      case "telegram":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          textField("botToken", "Bot Token", "123456:ABC-DEF...", true),
          textField("apiBaseUrl", "Bot API \u5730\u5740", "https://api.telegram.org"),
          mode === "webhook" && textField("webhookSecret", "Webhook Secret Token", "", true)
        ] });
      case "whatsapp":
        return mode === "cloud_api" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          textField("phoneNumberId", "Phone Number ID"),
          textField("accessToken", "Permanent Access Token", "", true),
          textField("verifyToken", "Webhook Verify Token", "", true),
          textField("appSecret", "Meta App Secret (\u53EF\u9009\u7B7E\u540D\u6821\u9A8C)", "", true),
          textField("apiVersion", "Graph API \u7248\u672C", "v21.0")
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-hint", children: [
          "\u591A\u8BBE\u5907\u626B\u7801\u76F4\u8FDE\u6A21\u5F0F\u65E0\u9700 API Token\u3002\u786E\u4FDD\u5DF2\u5B89\u88C5\u53EF\u9009\u4F9D\u8D56 ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "@whiskeysockets/baileys" }),
          " \u540E\u70B9\u51FB\u4E0B\u65B9\u300C\u751F\u6210\u626B\u7801\u4E8C\u7EF4\u7801\u300D\u3002"
        ] });
      case "slack":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          textField("botToken", "Bot User OAuth Token", "xoxb-...", true),
          textField("appToken", "App-Level Token (Socket Mode)", "xapp-...", true)
        ] });
      case "discord":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          textField("botToken", "Bot Token", "", true),
          textField("applicationId", "Application ID (\u53EF\u9009)"),
          textField("intents", "Gateway Intents \u4F4D\u63A9\u7801", "37377")
        ] });
      case "matrix":
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          textField("homeserverUrl", "Homeserver URL", "https://matrix.org"),
          textField("userId", "Matrix User ID", "@bot:matrix.org"),
          textField("accessToken", "Access Token", "syt_...", true),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u81EA\u52A8\u52A0\u5165\u9080\u8BF7" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "checkbox",
                  checked: Boolean(draftChannel.autoJoin),
                  onChange: (e) => updateField("autoJoin", e.target.checked)
                }
              ),
              " ",
              "\u6536\u5230\u623F\u95F4\u9080\u8BF7\u65F6\u81EA\u52A8\u52A0\u5165"
            ] })
          ] })
        ] });
    }
  };
  if (loading || !state) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-root", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "\u6B63\u5728\u52A0\u8F7D IM Bot \u914D\u7F6E\u2026" }),
      error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "imbot-err", children: error })
    ] });
  }
  const cnPlatforms = state.descriptors.filter((d) => d.region === "cn");
  const globalPlatforms = state.descriptors.filter((d) => d.region === "global");
  const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-root", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "imbot-title", children: zh.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "imbot-sub", children: zh.subtitle })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-tabs", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: `imbot-tab ${tab === "channels" ? "active" : ""}`, onClick: () => setTab("channels"), children: "\u6E20\u9053\u63A5\u5165 (10)" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: `imbot-tab ${tab === "global" ? "active" : ""}`, onClick: () => setTab("global"), children: "\u5168\u5C40\u4E0E\u5B89\u5168" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { className: `imbot-tab ${tab === "sessions" ? "active" : ""}`, onClick: () => setTab("sessions"), children: [
          "\u4F1A\u8BDD\u4E0E\u5BA1\u6279 (",
          state.bindings.length,
          " / ",
          state.approvals.length,
          ")"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { className: `imbot-tab ${tab === "logs" ? "active" : ""}`, onClick: () => setTab("logs"), children: [
          "\u8FD0\u884C\u65E5\u5FD7 (",
          state.logs?.length ?? 0,
          ")"
        ] })
      ] })
    ] }),
    error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-err", children: [
      "\u26A0\uFE0F ",
      error
    ] }),
    notice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-hint", children: [
      "\u2705 ",
      notice
    ] }),
    tab === "channels" && draftChannel && descriptor && status && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `imbot-layout ${fullPage ? "" : "compact"}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-list", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "imbot-group-label", children: "\u56FD\u5185\u4E3B\u6D41 IM" }),
        cnPlatforms.map((p) => {
          const st = state.statuses[p.id];
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              className: `imbot-item ${selectedPlatform === p.id ? "active" : ""}`,
              onClick: () => selectPlatform(p.id),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `imbot-dot ${st.state}` }),
                  p.nameZh
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-badge", children: STATE_LABELS[st.state] ?? st.state })
              ]
            },
            p.id
          );
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "imbot-group-label", children: "\u56FD\u9645 & \u81EA\u5EFA IM" }),
        globalPlatforms.map((p) => {
          const st = state.statuses[p.id];
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              className: `imbot-item ${selectedPlatform === p.id ? "active" : ""}`,
              onClick: () => selectPlatform(p.id),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `imbot-dot ${st.state}` }),
                  p.nameZh
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-badge", children: STATE_LABELS[st.state] ?? st.state })
              ]
            },
            p.id
          );
        })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: descriptor.nameZh }),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-badge", children: STATE_LABELS[status.state] ?? status.state }),
            status.botName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { marginLeft: 8, opacity: 0.7 }, children: status.botName })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { fontSize: 11, opacity: 0.7 }, children: [
              "\u6536 ",
              status.messagesIn,
              " / \u53D1 ",
              status.messagesOut
            ] }),
            status.enabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "imbot-btn", disabled: saving, onClick: () => toggleChannel(false), children: "\u505C\u6B62" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "imbot-btn primary", disabled: saving, onClick: () => toggleChannel(true), children: "\u542F\u52A8" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "imbot-hint", children: descriptor.docsHintZh }),
        status.lastError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-err", children: [
          "\u6700\u8FD1\u9519\u8BEF\uFF1A",
          status.lastError
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u542F\u7528\u6E20\u9053" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                type: "checkbox",
                checked: Boolean(draftChannel.enabled),
                onChange: (e) => updateField("enabled", e.target.checked)
              }
            ),
            " ",
            "\u542F\u52A8 DSH \u65F6\u81EA\u52A8\u8FDE\u63A5\u8BE5\u6E20\u9053"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u63A5\u5165\u534F\u8BAE\u6A21\u5F0F" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "select",
            {
              className: "imbot-select",
              value: String(draftChannel.mode),
              onChange: (e) => updateField("mode", e.target.value),
              children: descriptor.modes.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: m.value, children: m.labelZh }, m.value))
            }
          )
        ] }),
        descriptor.webhookPath && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "Webhook / WS \u8DEF\u5F84" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              className: "imbot-input",
              readOnly: true,
              value: `${typeof window !== "undefined" ? window.location.origin : ""}${descriptor.webhookPath}`
            }
          )
        ] }),
        renderPlatformSpecificFields(),
        descriptor.supportsQr && (selectedPlatform === "wechat" && draftChannel.mode === "ilink" || selectedPlatform === "whatsapp" && draftChannel.mode === "baileys") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-qr-box", children: [
          status.qr?.qrDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { className: "imbot-qr-img", src: status.qr.qrDataUrl, alt: "Login QR Code" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: status.qr?.message || "\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u751F\u6210\u626B\u7801\u767B\u5F55\u4E8C\u7EF4\u7801" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "imbot-btn primary", disabled: saving, onClick: triggerQr, children: "\u751F\u6210 / \u5237\u65B0\u626B\u7801\u4E8C\u7EF4\u7801" }) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { style: { border: 0, borderTop: "1px solid rgba(128,128,128,0.2)", width: "100%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u79C1\u804A\u6743\u9650\u7B56\u7565" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "select",
            {
              className: "imbot-select",
              value: String(draftChannel.dmPolicy),
              onChange: (e) => updateField("dmPolicy", e.target.value),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "open", children: "\u5F00\u653E (\u5141\u8BB8\u6240\u6709\u79C1\u804A\u7528\u6237)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "allowlist", children: "\u767D\u540D\u5355 (\u4EC5\u5141\u8BB8\u4E0B\u65B9\u7528\u6237 ID)" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "disabled", children: "\u7981\u7528\u79C1\u804A" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u7FA4\u804A\u89E6\u53D1\u7B56\u7565" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "select",
            {
              className: "imbot-select",
              value: String(draftChannel.groupPolicy),
              onChange: (e) => updateField("groupPolicy", e.target.value),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "mention", children: "\u4EC5 @\u673A\u5668\u4EBA \u6216\u659C\u6760\u6307\u4EE4\u89E6\u53D1" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "open", children: "\u54CD\u5E94\u6240\u6709\u7FA4\u6D88\u606F" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "allowlist", children: "\u4EC5\u767D\u540D\u5355\u7FA4\u804A" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "disabled", children: "\u7981\u7528\u7FA4\u804A" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u7528\u6237\u767D\u540D\u5355 (\u9017\u53F7\u5206\u9694)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              className: "imbot-input",
              value: (draftChannel.allowUsers || []).join(", "),
              placeholder: "user_id_1, user_id_2",
              onChange: (e) => updateField(
                "allowUsers",
                e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
              )
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u7FA4\u804A\u767D\u540D\u5355 (\u9017\u53F7\u5206\u9694)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              className: "imbot-input",
              value: (draftChannel.allowGroups || []).join(", "),
              placeholder: "group_id_1, group_id_2",
              onChange: (e) => updateField(
                "allowGroups",
                e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
              )
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u7ED1\u5B9A\u5DE5\u4F5C\u533A" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "select",
            {
              className: "imbot-select",
              value: String(draftChannel.defaultWorkspace || ""),
              onChange: (e) => updateField("defaultWorkspace", e.target.value),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "", children: "\u8DDF\u968F\u5168\u5C40\u9ED8\u8BA4\u5DE5\u4F5C\u533A" }),
                state.workspaces.map((ws) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: ws.path, children: ws.title ? `${ws.title} (${ws.path})` : ws.path }, ws.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u8F93\u51FA\u4E0E\u6D41\u5F0F\u9009\u9879" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "checkbox",
                  checked: Boolean(draftChannel.streaming),
                  onChange: (e) => updateField("streaming", e.target.checked)
                }
              ),
              " ",
              "\u6D41\u5F0F\u56DE\u590D"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "checkbox",
                  checked: Boolean(draftChannel.showToolCalls),
                  onChange: (e) => updateField("showToolCalls", e.target.checked)
                }
              ),
              " ",
              "\u6267\u884C\u4E2D\u4E34\u65F6\u663E\u793A\u5DE5\u5177\u8FDB\u5EA6"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  type: "checkbox",
                  checked: Boolean(draftChannel.showReasoning),
                  onChange: (e) => updateField("showReasoning", e.target.checked)
                }
              ),
              " ",
              "\u601D\u8003\u4E2D\u4E34\u65F6\u663E\u793A\u601D\u8003\u8FC7\u7A0B"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "imbot-actions", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "imbot-btn primary", disabled: saving, onClick: saveChannel, children: "\u4FDD\u5B58\u5E76\u5E94\u7528\u914D\u7F6E" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { style: { border: 0, borderTop: "1px solid rgba(128,128,128,0.2)", width: "100%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u53D1\u9001\u6D4B\u8BD5\u6D88\u606F" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                className: "imbot-input",
                style: { maxWidth: 200 },
                placeholder: "\u76EE\u6807 Chat ID / User ID",
                value: testChatId,
                onChange: (e) => setTestChatId(e.target.value)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                className: "imbot-input",
                style: { flex: 1, minWidth: 160 },
                value: testText,
                onChange: (e) => setTestText(e.target.value)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "imbot-btn", disabled: saving, onClick: sendTest, children: "\u53D1\u9001\u6587\u672C" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u53D1\u9001\u591A\u5A92\u4F53\u6D4B\u8BD5" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "select",
              {
                className: "imbot-select",
                style: { maxWidth: 110 },
                value: testMediaKind,
                onChange: (e) => setTestMediaKind(e.target.value),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "image", children: "\u56FE\u7247" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "voice", children: "\u8BED\u97F3" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "file", children: "\u6587\u4EF6" })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                className: "imbot-input",
                style: { flex: 1, minWidth: 180 },
                placeholder: "\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\u6216\u56FE\u7247/\u6587\u4EF6 URL",
                value: testMediaTarget,
                onChange: (e) => setTestMediaTarget(e.target.value)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "imbot-btn", disabled: saving, onClick: sendTestMedia, children: "\u53D1\u9001\u9644\u4EF6" })
          ] })
        ] })
      ] })
    ] }),
    tab === "global" && draftGlobal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u5168\u5C40\u9ED8\u8BA4\u5DE5\u4F5C\u533A" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            className: "imbot-input",
            value: draftGlobal.defaultWorkspace,
            placeholder: "\u7559\u7A7A\u5219\u81EA\u52A8\u4F7F\u7528 DSH \u7B2C\u4E00\u4E2A\u5DE5\u4F5C\u533A",
            onChange: (e) => setDraftGlobal({ ...draftGlobal, defaultWorkspace: e.target.value })
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u5168\u5C40\u9ED8\u8BA4 Agent \u9884\u8BBE" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "select",
          {
            className: "imbot-select",
            value: draftGlobal.defaultPreset,
            onChange: (e) => setDraftGlobal({ ...draftGlobal, defaultPreset: e.target.value }),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "", children: "\u8DDF\u968F DSH \u9ED8\u8BA4\u9884\u8BBE" }),
              state.presets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: p.id, children: p.name ? `${p.name} (${p.id})` : p.id }, p.id))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "IM \u8FDC\u7A0B\u5DE5\u5177\u5BA1\u6279" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              type: "checkbox",
              checked: draftGlobal.remoteApprovalEnabled,
              onChange: (e) => setDraftGlobal({ ...draftGlobal, remoteApprovalEnabled: e.target.checked })
            }
          ),
          " ",
          "\u62E6\u622A\u654F\u611F\u5DE5\u5177\u6267\u884C\u5E76\u901A\u8FC7 IM \u6309\u94AE\u6216 /approve \u8FDC\u7A0B\u5BA1\u6279"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u5BA1\u6279\u8D85\u65F6\u65F6\u95F4 (\u79D2)" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            className: "imbot-input",
            type: "number",
            min: 15,
            max: 600,
            value: draftGlobal.approvalTimeoutSec,
            onChange: (e) => setDraftGlobal({ ...draftGlobal, approvalTimeoutSec: Number(e.target.value) || 120 })
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "imbot-label", children: "\u5355\u6761\u6D88\u606F\u5206\u6BB5\u4E0A\u9650" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            className: "imbot-input",
            type: "number",
            min: 500,
            max: 1e4,
            value: draftGlobal.maxChunkChars,
            onChange: (e) => setDraftGlobal({ ...draftGlobal, maxChunkChars: Number(e.target.value) || 3500 })
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "imbot-actions", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "imbot-btn primary", disabled: saving, onClick: saveGlobal, children: "\u4FDD\u5B58\u5168\u5C40\u8BBE\u7F6E" }) })
    ] }),
    tab === "sessions" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
          "\u5F85\u5904\u7406\u7684\u5DE5\u5177\u5BA1\u6279 (",
          state.approvals.length,
          ")"
        ] }),
        state.approvals.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { opacity: 0.65 }, children: "\u5F53\u524D\u6CA1\u6709\u5F85\u5904\u7406\u7684\u5DE5\u5177\u6267\u884C\u5BA1\u6279\u8BF7\u6C42\u3002" }) : state.approvals.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px 10px",
              borderRadius: 6,
              background: "rgba(245,158,11,0.1)"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
                  "#",
                  a.id
                ] }),
                " [",
                a.platform,
                "] \u5DE5\u5177 ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: a.toolName }),
                a.reason ? ` \u2014 ${a.reason}` : ""
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-actions", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "imbot-btn primary", onClick: () => decideApproval(a.id, "approved"), children: "\u6279\u51C6" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "imbot-btn danger", onClick: () => decideApproval(a.id, "rejected"), children: "\u62D2\u7EDD" })
              ] })
            ]
          },
          a.id
        ))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
          "\u6D3B\u8DC3\u4F1A\u8BDD\u7ED1\u5B9A (",
          state.bindings.length,
          ")"
        ] }),
        state.bindings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { opacity: 0.65 }, children: "\u6682\u65E0 IM \u4F1A\u8BDD\u7ED1\u5B9A\u3002\u5411\u4EFB\u610F\u5DF2\u542F\u7528\u7684\u673A\u5668\u4EBA\u53D1\u6D88\u606F\u5373\u53EF\u81EA\u52A8\u521B\u5EFA\u3002" }) : state.bindings.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px 10px",
              borderRadius: 6,
              border: "1px solid rgba(128,128,128,0.2)"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: b.platform }),
                " / ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: b.chatId }),
                " \u2192 Session ",
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: b.sessionId }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 11, opacity: 0.7 }, children: [
                  "\u5DE5\u4F5C\u533A\uFF1A",
                  b.workspacePath
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "imbot-btn", onClick: () => deleteBinding(b.platform, b.chatId), children: "\u89E3\u7ED1\u91CD\u7F6E" })
            ]
          },
          b.key
        ))
      ] })
    ] }),
    tab === "logs" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "\u6700\u8FD1\u8FD0\u884C\u65E5\u5FD7\uFF08\u6BCF 3 \u79D2\u81EA\u52A8\u5237\u65B0\uFF09" }),
      !state.logs || state.logs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { opacity: 0.65 }, children: "\u6682\u65E0\u65E5\u5FD7\uFF0C\u5411\u673A\u5668\u4EBA\u53D1\u9001\u4E00\u6761\u6D88\u606F\u540E\u6B64\u5904\u4F1A\u5B9E\u65F6\u663E\u793A\u6536\u53D1\u4E0E DSH \u4F1A\u8BDD\u4E8B\u4EF6\u3002" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", flexDirection: "column", gap: 6, maxHeight: 480, overflowY: "auto", fontFamily: "monospace", fontSize: 12 }, children: state.logs.map((entry, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          style: {
            padding: "6px 8px",
            borderRadius: 6,
            background: entry.level === "error" ? "rgba(239,68,68,0.12)" : entry.level === "warn" ? "rgba(245,158,11,0.12)" : "rgba(128,128,128,0.08)",
            color: entry.level === "error" ? "#ef4444" : "inherit",
            wordBreak: "break-all"
          },
          children: [
            "[",
            new Date(entry.time).toLocaleTimeString(),
            "] [",
            entry.scope,
            "] ",
            entry.message
          ]
        },
        `${entry.time}-${idx}`
      )) })
    ] })
  ] });
  if (fullPage) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "imbot-page", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "imbot-page-inner", children: content }) });
  }
  return content;
}
var inject = ["slots", "locale", "connection"];
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "dsh-imbot: dictionaries");
  const t = ctx.locale.bind(NS);
  const connection = typeof ctx.get === "function" ? ctx.get("connection") : ctx.connection;
  ctx.slots.inject(
    "main",
    () => ctx.slots.register(
      {
        name: "main",
        key: PANEL_ID,
        locale: NS,
        inject: () => ({ connection, fullPage: true })
      },
      ImBotSettingsSection
    )
  );
  ctx.slots.inject(
    "sidebar.panellist",
    () => ctx.slots.register(
      {
        name: "sidebar.panellist",
        id: PANEL_ID,
        order: 5,
        label: () => t("nav"),
        locale: NS
      },
      ImBotPanelIcon
    )
  );
  ctx.slots.inject(
    "settings.section",
    () => ctx.slots.register(
      {
        name: "settings.section",
        id: PANEL_ID,
        order: 60,
        label: () => t("nav"),
        locale: NS,
        inject: () => ({ connection, fullPage: false })
      },
      ImBotSettingsSection
    )
  );
}
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL2NsaWVudC9pbmRleC50c3giXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCBSZWFjdCwgeyB1c2VDYWxsYmFjaywgdXNlRWZmZWN0LCB1c2VNZW1vLCB1c2VTdGF0ZSB9IGZyb20gJ3JlYWN0JztcbmltcG9ydCB0eXBlIHtcbiAgQ2hhbm5lbFN0YXR1c1NuYXBzaG90LFxuICBDaGF0QmluZGluZyxcbiAgSW1Cb3RDb25maWcsXG4gIFBlbmRpbmdBcHByb3ZhbFN1bW1hcnksXG4gIFBsYXRmb3JtRGVzY3JpcHRvcixcbiAgUGxhdGZvcm1JZCxcbiAgUXJMb2dpblN0YXRlLFxufSBmcm9tICcuLi9zaGFyZWQvdHlwZXMuanMnO1xuXG5jb25zdCBOUyA9ICdkc2gtaW1ib3QnO1xuY29uc3QgQVBJX0JBU0UgPSAnL2FwaS9pbWJvdCc7XG5cbmNvbnN0IHpoID0ge1xuICBuYXY6ICdJTSBcdTY3M0FcdTU2NjhcdTRFQkEnLFxuICB0aXRsZTogJ0lNIFx1NjczQVx1NTY2OFx1NEVCQVx1ODA1QVx1NTQwOFx1NjNBNVx1NTE2NSAoZHNoLWltYm90KScsXG4gIHN1YnRpdGxlOiAnXHU1QzA2XHU1RkFFXHU0RkUxXHUzMDAxXHU5OERFXHU0RTY2XHUzMDAxXHU0RjAxXHU1RkFFXHUzMDAxXHU5NDg5XHU5NDg5XHUzMDAxUVFcdTMwMDFUZWxlZ3JhbVx1MzAwMVdoYXRzQXBwXHUzMDAxU2xhY2tcdTMwMDFEaXNjb3JkXHUzMDAxTWF0cml4IFx1NjNBNVx1NTE2NSBEZWVwU2VlayBIYXJuZXNzJyxcbn07XG5cbmNvbnN0IGVuID0ge1xuICBuYXY6ICdJTSBCb3QnLFxuICB0aXRsZTogJ0lNIEJvdCBCcmlkZ2UgKGRzaC1pbWJvdCknLFxuICBzdWJ0aXRsZTogJ0Nvbm5lY3QgV2VDaGF0LCBGZWlzaHUsIFdlQ29tLCBEaW5nVGFsaywgUVEsIFRlbGVncmFtLCBXaGF0c0FwcCwgU2xhY2ssIERpc2NvcmQgJiBNYXRyaXggdG8gRFNIJyxcbn07XG5cbmludGVyZmFjZSBBcGlTdGF0ZVBheWxvYWQge1xuICBjb25maWc6IEltQm90Q29uZmlnO1xuICBzdGF0dXNlczogUmVjb3JkPFBsYXRmb3JtSWQsIENoYW5uZWxTdGF0dXNTbmFwc2hvdD47XG4gIGJpbmRpbmdzOiBDaGF0QmluZGluZ1tdO1xuICBhcHByb3ZhbHM6IFBlbmRpbmdBcHByb3ZhbFN1bW1hcnlbXTtcbiAgZGVzY3JpcHRvcnM6IFBsYXRmb3JtRGVzY3JpcHRvcltdO1xuICB3b3Jrc3BhY2VzOiBBcnJheTx7IGlkOiBzdHJpbmc7IHBhdGg6IHN0cmluZzsgdGl0bGU/OiBzdHJpbmcgfT47XG4gIHByZXNldHM6IEFycmF5PHsgaWQ6IHN0cmluZzsgbmFtZT86IHN0cmluZyB9PjtcbiAgZGVmYXVsdE1vZGVsPzogeyBwcm92aWRlcjogc3RyaW5nOyBtb2RlbDogc3RyaW5nIH07XG4gIGxvZ3M/OiBBcnJheTx7IHRpbWU6IG51bWJlcjsgbGV2ZWw6ICdpbmZvJyB8ICd3YXJuJyB8ICdlcnJvcic7IHNjb3BlOiBzdHJpbmc7IG1lc3NhZ2U6IHN0cmluZyB9Pjtcbn1cblxuY29uc3QgUEFORUxfSUQgPSAnaW1ib3QnO1xuY29uc3QgU1RZTEVfSUQgPSAnZHNoLWltYm90L3NldHRpbmdzLmNzcyc7XG5jb25zdCBTVFlMRVMgPSBgXG4uaW1ib3QtcGFnZSB7XG4gIGhlaWdodDogMTAwJTtcbiAgd2lkdGg6IDEwMCU7XG4gIG92ZXJmbG93LXk6IGF1dG87XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIHBhZGRpbmc6IDI4cHggMzZweCA0MHB4O1xufVxuLmltYm90LXBhZ2UtaW5uZXIge1xuICBtYXgtd2lkdGg6IDEwODBweDtcbiAgbWFyZ2luOiAwIGF1dG87XG59XG4uaW1ib3Qtcm9vdCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGdhcDogMTZweDtcbiAgZm9udC1zaXplOiAxM3B4O1xuICBjb2xvcjogdmFyKC0tZHN3LWFsaWFzLWxhYmVsLXByaW1hcnksIHZhcigtLWRzdy1hbGlhcy10ZXh0LXByaW1hcnksICMxZjI5MzcpKTtcbiAgcGFkZGluZy1ib3R0b206IDI0cHg7XG4gIG1pbi13aWR0aDogMDtcbn1cbi5pbWJvdC1oZWFkZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gIGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0O1xuICBmbGV4LXdyYXA6IHdyYXA7XG4gIGdhcDogMTJweDtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItcHJpbWFyeSwgcmdiYSgxMjgsMTI4LDEyOCwwLjIyKSk7XG4gIHBhZGRpbmctYm90dG9tOiAxMnB4O1xufVxuLmltYm90LXRpdGxlIHsgZm9udC1zaXplOiAxOHB4OyBmb250LXdlaWdodDogNjAwOyBtYXJnaW46IDAgMCA0cHggMDsgfVxuLmltYm90LXN1YiB7IGZvbnQtc2l6ZTogMTJweDsgb3BhY2l0eTogMC43MjsgbWFyZ2luOiAwOyB9XG4uaW1ib3QtdGFicyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGdhcDogNnB4O1xuICBmbGV4LXdyYXA6IHdyYXA7XG59XG4uaW1ib3QtdGFiIHtcbiAgcGFkZGluZzogNnB4IDEycHg7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1wcmltYXJ5LCByZ2JhKDEyOCwxMjgsMTI4LDAuMjUpKTtcbiAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gIGNvbG9yOiBpbmhlcml0O1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIGZvbnQtc2l6ZTogMTJweDtcbn1cbi5pbWJvdC10YWIuYWN0aXZlIHtcbiAgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJyYW5kLXByaW1hcnksICM0ZjZlZjcpO1xuICBib3JkZXItY29sb3I6IHZhcigtLWRzdy1hbGlhcy1icmFuZC1wcmltYXJ5LCAjNGY2ZWY3KTtcbiAgY29sb3I6ICNmZmY7XG59XG4uaW1ib3QtbGF5b3V0IHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAyNDBweCBtaW5tYXgoMCwgMWZyKTtcbiAgZ2FwOiAxOHB4O1xuICBtaW4taGVpZ2h0OiA1MjBweDtcbn1cbi5pbWJvdC1sYXlvdXQuY29tcGFjdCB7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMTg1cHggbWlubWF4KDAsIDFmcik7XG4gIGdhcDogMTJweDtcbn1cbkBtZWRpYSAobWF4LXdpZHRoOiA3MjBweCkge1xuICAuaW1ib3QtbGF5b3V0LCAuaW1ib3QtbGF5b3V0LmNvbXBhY3QgeyBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjsgfVxufVxuLmltYm90LWxpc3Qge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBnYXA6IDVweDtcbiAgYm9yZGVyLXJpZ2h0OiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1wcmltYXJ5LCByZ2JhKDEyOCwxMjgsMTI4LDAuMikpO1xuICBwYWRkaW5nLXJpZ2h0OiAxMnB4O1xuICBtaW4td2lkdGg6IDA7XG59XG4uaW1ib3QtZ3JvdXAtbGFiZWwge1xuICBmb250LXNpemU6IDExcHg7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG4gIG9wYWNpdHk6IDAuNjtcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgbWFyZ2luOiA4cHggNHB4IDJweDtcbn1cbi5pbWJvdC1pdGVtIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBnYXA6IDZweDtcbiAgcGFkZGluZzogOHB4IDEwcHg7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgYm9yZGVyOiAxcHggc29saWQgdHJhbnNwYXJlbnQ7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICBjb2xvcjogaW5oZXJpdDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICB0ZXh0LWFsaWduOiBsZWZ0O1xuICBtaW4td2lkdGg6IDA7XG59XG4uaW1ib3QtaXRlbTpob3ZlciB7XG4gIGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1pbnRlcmFjdGl2ZS1iZy1ob3ZlciwgcmdiYSgxMjgsMTI4LDEyOCwwLjEpKTtcbn1cbi5pbWJvdC1pdGVtLmFjdGl2ZSB7XG4gIGJhY2tncm91bmQ6IHZhcigtLWRzdy1zcGVjaWZpYy1zaWRlYmFyLW5hdi1pdGVtLWFjdGl2ZSwgcmdiYSg3OSwxMTAsMjQ3LDAuMTQpKTtcbiAgYm9yZGVyLWNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtYnJhbmQtcHJpbWFyeSwgIzRmNmVmNyk7XG59XG4uaW1ib3QtZG90IHtcbiAgd2lkdGg6IDhweDtcbiAgaGVpZ2h0OiA4cHg7XG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICBtYXJnaW4tcmlnaHQ6IDhweDtcbiAgZmxleDogbm9uZTtcbn1cbi5pbWJvdC1kb3QuY29ubmVjdGVkIHsgYmFja2dyb3VuZDogIzIyYzU1ZTsgfVxuLmltYm90LWRvdC5jb25uZWN0aW5nLCAuaW1ib3QtZG90LnFyX3JlcXVpcmVkIHsgYmFja2dyb3VuZDogI2Y1OWUwYjsgfVxuLmltYm90LWRvdC5lcnJvciB7IGJhY2tncm91bmQ6ICNlZjQ0NDQ7IH1cbi5pbWJvdC1kb3QuZGlzYWJsZWQsIC5pbWJvdC1kb3QuZGlzY29ubmVjdGVkIHsgYmFja2dyb3VuZDogIzljYTNhZjsgfVxuLmltYm90LWNhcmQge1xuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLXByaW1hcnksIHJnYmEoMTI4LDEyOCwxMjgsMC4yMikpO1xuICBib3JkZXItcmFkaXVzOiAxMnB4O1xuICBwYWRkaW5nOiAxNnB4IDE4cHg7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGdhcDogMTJweDtcbiAgbWluLXdpZHRoOiAwO1xufVxuLmltYm90LXJvdyB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMTQ4cHggbWlubWF4KDAsIDFmcik7XG4gIGdhcDogMTBweDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cbi5pbWJvdC1sYWJlbCB7IGZvbnQtc2l6ZTogMTJweDsgZm9udC13ZWlnaHQ6IDUwMDsgb3BhY2l0eTogMC44NTsgfVxuLmltYm90LWlucHV0LCAuaW1ib3Qtc2VsZWN0LCAuaW1ib3QtdGV4dGFyZWEge1xuICB3aWR0aDogMTAwJTtcbiAgbWluLXdpZHRoOiAwO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBwYWRkaW5nOiA3cHggMTBweDtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLXByaW1hcnksIHJnYmEoMTI4LDEyOCwxMjgsMC4zMikpO1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctaW5wdXQsIHRyYW5zcGFyZW50KTtcbiAgY29sb3I6IGluaGVyaXQ7XG4gIGZvbnQtc2l6ZTogMTJweDtcbn1cbi5pbWJvdC1hY3Rpb25zIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZ2FwOiA4cHg7XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cbi5pbWJvdC1idG4ge1xuICBwYWRkaW5nOiA2cHggMTNweDtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLXByaW1hcnksIHJnYmEoMTI4LDEyOCwxMjgsMC4zKSk7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICBjb2xvcjogaW5oZXJpdDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBmb250LXNpemU6IDEycHg7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG4uaW1ib3QtYnRuLnByaW1hcnkge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYnJhbmQtcHJpbWFyeSwgIzRmNmVmNyk7XG4gIGJvcmRlci1jb2xvcjogdmFyKC0tZHN3LWFsaWFzLWJyYW5kLXByaW1hcnksICM0ZjZlZjcpO1xuICBjb2xvcjogI2ZmZjtcbn1cbi5pbWJvdC1idG4uZGFuZ2VyIHtcbiAgYmFja2dyb3VuZDogI2VmNDQ0NDtcbiAgYm9yZGVyLWNvbG9yOiAjZWY0NDQ0O1xuICBjb2xvcjogI2ZmZjtcbn1cbi5pbWJvdC1idG46ZGlzYWJsZWQgeyBvcGFjaXR5OiAwLjU7IGN1cnNvcjogbm90LWFsbG93ZWQ7IH1cbi5pbWJvdC1oaW50IHtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBwYWRkaW5nOiA5cHggMTJweDtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICBiYWNrZ3JvdW5kOiByZ2JhKDc5LDExMCwyNDcsMC4wOCk7XG4gIGxpbmUtaGVpZ2h0OiAxLjU7XG59XG4uaW1ib3QtZXJyIHtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBwYWRkaW5nOiA5cHggMTJweDtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICBiYWNrZ3JvdW5kOiByZ2JhKDIzOSw2OCw2OCwwLjEyKTtcbiAgY29sb3I6ICNlZjQ0NDQ7XG4gIHdvcmQtYnJlYWs6IGJyZWFrLXdvcmQ7XG59XG4uaW1ib3QtcXItYm94IHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBnYXA6IDE2cHg7XG4gIHBhZGRpbmc6IDE0cHg7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gIGJvcmRlcjogMXB4IGRhc2hlZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLXByaW1hcnksIHJnYmEoMTI4LDEyOCwxMjgsMC40KSk7XG59XG4uaW1ib3QtcXItaW1nIHtcbiAgd2lkdGg6IDE4MHB4O1xuICBoZWlnaHQ6IDE4MHB4O1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIGJhY2tncm91bmQ6ICNmZmY7XG4gIHBhZGRpbmc6IDZweDtcbn1cbi5pbWJvdC1iYWRnZSB7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgcGFkZGluZzogMnB4IDdweDtcbiAgYm9yZGVyLXJhZGl1czogOTlweDtcbiAgYmFja2dyb3VuZDogcmdiYSgxMjgsMTI4LDEyOCwwLjE1KTtcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cbmA7XG5cbmZ1bmN0aW9uIGluamVjdFN0eWxlcygpOiB2b2lkIHtcbiAgaWYgKHR5cGVvZiBkb2N1bWVudCA9PT0gJ3VuZGVmaW5lZCcpIHJldHVybjtcbiAgaWYgKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoYHN0eWxlW2RhdGEtcGx1Z2luLWNzcz1cIiR7U1RZTEVfSUR9XCJdYCkpIHJldHVybjtcbiAgY29uc3QgdGFnID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3R5bGUnKTtcbiAgdGFnLmRhdGFzZXQucGx1Z2luID0gTlM7XG4gIHRhZy5kYXRhc2V0LnBsdWdpbkNzcyA9IFNUWUxFX0lEO1xuICB0YWcudGV4dENvbnRlbnQgPSBTVFlMRVM7XG4gIGRvY3VtZW50LmhlYWQuYXBwZW5kQ2hpbGQodGFnKTtcbn1cblxuaW50ZXJmYWNlIENsaWVudENvbm5lY3Rpb25MaWtlIHtcbiAgcnBjPzoge1xuICAgIGNhbGwoXG4gICAgICBjaGFubmVsOiBzdHJpbmcsXG4gICAgICBlbmRwb2ludDogc3RyaW5nLFxuICAgICAgcGF5bG9hZDogdW5rbm93bixcbiAgICApOiBQcm9taXNlPHsgb2s6IHRydWU7IHZhbHVlOiB1bmtub3duIH0gfCB7IG9rOiBmYWxzZTsgZXJyb3I6IHsgbWVzc2FnZT86IHN0cmluZyB9IH0+O1xuICB9O1xufVxuXG4vKipcbiAqIENyb3NzLXN1cmZhY2UgaG9zdCBjYWxsZXI6XG4gKiAxKSBPZmZpY2lhbCBEU0ggQ29ubmVjdGlvbiBSUEMgKGBjb25uZWN0aW9uLnJwYy5jYWxsKCcvaW1ib3QnLCBlbmRwb2ludCwgcGF5bG9hZClgKSAtPiB3b3JrcyBvbiBXZWIgJiBEZXNrdG9wIEVsZWN0cm9uXG4gKiAyKSBEU0ggMC4yLjIrIENvbm5lY3Rpb24gRmV0Y2ggKGBQT1NUIC9hcGkvaW1ib3QucnBjYClcbiAqIDMpIERpcmVjdCBgaHR0cFNlcnZlcmAgUkVTVCBmYWxsYmFjayAoYC9hcGkvaW1ib3QvLi4uYClcbiAqL1xuYXN5bmMgZnVuY3Rpb24gY2FsbEhvc3Q8VD4oXG4gIGNvbm5lY3Rpb246IENsaWVudENvbm5lY3Rpb25MaWtlIHwgdW5kZWZpbmVkLFxuICBlbmRwb2ludDogc3RyaW5nLFxuICBwYXlsb2FkOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPixcbiAgcmVzdEZhbGxiYWNrOiB7IHBhdGg6IHN0cmluZzsgbWV0aG9kPzogc3RyaW5nOyBib2R5PzogdW5rbm93biB9LFxuKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IGVycm9yczogc3RyaW5nW10gPSBbXTtcblxuICAvLyAxLiBQcmltYXJ5OiBEU0ggQ29ubmVjdGlvbiBGZXRjaCByb3V0ZSAoL2FwaS9pbWJvdC5ycGMpIFx1MjAxNCB2ZXJpZmllZCBsaXZlIG9uIERTSCAwLjIuMisgRGVza3RvcCAmIFdlYlxuICB0cnkge1xuICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKCcvYXBpL2ltYm90LnJwYycsIHtcbiAgICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgICAgaGVhZGVyczogeyAnY29udGVudC10eXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGVuZHBvaW50LCBwYXlsb2FkIH0pLFxuICAgIH0pO1xuICAgIGlmIChyZXMuc3RhdHVzICE9PSA0MDQgJiYgcmVzLnN0YXR1cyAhPT0gNDA1KSB7XG4gICAgICBjb25zdCBqc29uID0gKGF3YWl0IHJlcy5qc29uKCkpIGFzIHsgb2s/OiBib29sZWFuOyB2YWx1ZT86IFQ7IGVycm9yPzogeyBtZXNzYWdlPzogc3RyaW5nIH0gfTtcbiAgICAgIGlmICghcmVzLm9rIHx8ICFqc29uLm9rKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihqc29uLmVycm9yPy5tZXNzYWdlIHx8IGBIVFRQICR7cmVzLnN0YXR1c31gKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBqc29uLnZhbHVlIGFzIFQ7XG4gICAgfVxuICAgIGVycm9ycy5wdXNoKGBmZXRjaCgvYXBpL2ltYm90LnJwYyk6IEhUVFAgJHtyZXMuc3RhdHVzfWApO1xuICB9IGNhdGNoIChlcnIpIHtcbiAgICBjb25zdCBtc2cgPSBlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycik7XG4gICAgaWYgKCFtc2cuaW5jbHVkZXMoJ0hUVFAgNDA0JykgJiYgIW1zZy5pbmNsdWRlcygnSFRUUCA0MDUnKSkge1xuICAgICAgdGhyb3cgZXJyO1xuICAgIH1cbiAgICBlcnJvcnMucHVzaChgZmV0Y2goL2FwaS9pbWJvdC5ycGMpOiAke21zZ31gKTtcbiAgfVxuXG4gIC8vIDIuIEZhbGxiYWNrOiBPZmZpY2lhbCBEU0ggQ29ubmVjdGlvbiBSUEMgKC9pbWJvdClcbiAgaWYgKGNvbm5lY3Rpb24/LnJwYz8uY2FsbCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBjb25uZWN0aW9uLnJwYy5jYWxsKCcvaW1ib3QnLCBlbmRwb2ludCwgcGF5bG9hZCk7XG4gICAgICBpZiAocmVzICYmIHJlcy5vaykgcmV0dXJuIHJlcy52YWx1ZSBhcyBUO1xuICAgICAgY29uc3QgZXJyTXNnID0gcmVzICYmICFyZXMub2sgPyByZXMuZXJyb3I/Lm1lc3NhZ2UgfHwgJ1JQQyBlcnJvcicgOiAnSW52YWxpZCBSUEMgcmVzcG9uc2UnO1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGVyck1zZyk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBjb25zdCBtc2cgPSBlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycik7XG4gICAgICBpZiAoIW1zZy5pbmNsdWRlcygnSFRUUCA0MDQnKSAmJiAhbXNnLmluY2x1ZGVzKCdIVFRQIDQwNScpICYmICFtc2cuaW5jbHVkZXMoJ3RyYW5zcG9ydCBmYWlsdXJlJykpIHtcbiAgICAgICAgdGhyb3cgZXJyO1xuICAgICAgfVxuICAgICAgZXJyb3JzLnB1c2goYHJwYygvaW1ib3QvJHtlbmRwb2ludH0pOiAke21zZ31gKTtcbiAgICB9XG4gIH1cblxuICAvLyAzLiBGYWxsYmFjazogRGlyZWN0IGh0dHBTZXJ2ZXIgUkVTVCAoL2FwaS9pbWJvdC8qKVxuICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChgJHtBUElfQkFTRX0ke3Jlc3RGYWxsYmFjay5wYXRofWAsIHtcbiAgICBtZXRob2Q6IHJlc3RGYWxsYmFjay5tZXRob2QgPz8gJ0dFVCcsXG4gICAgaGVhZGVyczogeyAnY29udGVudC10eXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0sXG4gICAgLi4uKHJlc3RGYWxsYmFjay5ib2R5ICE9PSB1bmRlZmluZWQgPyB7IGJvZHk6IEpTT04uc3RyaW5naWZ5KHJlc3RGYWxsYmFjay5ib2R5KSB9IDoge30pLFxuICB9KTtcbiAgY29uc3QgdGV4dCA9IGF3YWl0IHJlcy50ZXh0KCk7XG4gIGxldCBqc29uOiB7IG9rPzogYm9vbGVhbjsgZGF0YT86IFQ7IGVycm9yPzogc3RyaW5nOyBtZXNzYWdlPzogc3RyaW5nIH07XG4gIHRyeSB7XG4gICAganNvbiA9IEpTT04ucGFyc2UodGV4dCkgYXMgeyBvaz86IGJvb2xlYW47IGRhdGE/OiBUOyBlcnJvcj86IHN0cmluZzsgbWVzc2FnZT86IHN0cmluZyB9O1xuICB9IGNhdGNoIHtcbiAgICBjb25zdCBkZXRhaWwgPSBlcnJvcnMubGVuZ3RoID4gMCA/IGAgKCR7ZXJyb3JzLmpvaW4oJyB8ICcpfSlgIDogJyc7XG4gICAgdGhyb3cgbmV3IEVycm9yKGBIVFRQICR7cmVzLnN0YXR1c306ICR7dGV4dC5zbGljZSgwLCAxMjApIHx8IHJlcy5zdGF0dXNUZXh0fSR7ZGV0YWlsfWApO1xuICB9XG4gIGlmICghcmVzLm9rIHx8ICFqc29uLm9rKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKGpzb24uZXJyb3IgfHwganNvbi5tZXNzYWdlIHx8IGBIVFRQICR7cmVzLnN0YXR1c31gKTtcbiAgfVxuICByZXR1cm4ganNvbi5kYXRhIGFzIFQ7XG59XG5cbmNvbnN0IFNUQVRFX0xBQkVMUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgY29ubmVjdGVkOiAnXHU1REYyXHU4RkRFXHU2M0E1JyxcbiAgY29ubmVjdGluZzogJ1x1OEZERVx1NjNBNVx1NEUyRCcsXG4gIHFyX3JlcXVpcmVkOiAnXHU1Rjg1XHU2MjZCXHU3ODAxJyxcbiAgZXJyb3I6ICdcdTVGMDJcdTVFMzgnLFxuICBkaXNjb25uZWN0ZWQ6ICdcdTY3MkFcdThGREVcdTYzQTUnLFxuICBkaXNhYmxlZDogJ1x1NjcyQVx1NTQyRlx1NzUyOCcsXG59O1xuXG5mdW5jdGlvbiBJbUJvdFBhbmVsSWNvbih7IHNpemUgPSAxNiB9OiB7IHNpemU/OiBudW1iZXIgfSkge1xuICByZXR1cm4gKFxuICAgIDxzdmdcbiAgICAgIHdpZHRoPXtzaXplfVxuICAgICAgaGVpZ2h0PXtzaXplfVxuICAgICAgdmlld0JveD1cIjAgMCAyNCAyNFwiXG4gICAgICBmaWxsPVwibm9uZVwiXG4gICAgICBzdHJva2U9XCJjdXJyZW50Q29sb3JcIlxuICAgICAgc3Ryb2tlV2lkdGg9XCIxLjhcIlxuICAgICAgc3Ryb2tlTGluZWNhcD1cInJvdW5kXCJcbiAgICAgIHN0cm9rZUxpbmVqb2luPVwicm91bmRcIlxuICAgICAgYXJpYS1oaWRkZW49XCJ0cnVlXCJcbiAgICA+XG4gICAgICA8cmVjdCB4PVwiM1wiIHk9XCI2XCIgd2lkdGg9XCIxOFwiIGhlaWdodD1cIjEyXCIgcng9XCI0XCIgLz5cbiAgICAgIDxjaXJjbGUgY3g9XCI5XCIgY3k9XCIxMlwiIHI9XCIxLjRcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlPVwibm9uZVwiIC8+XG4gICAgICA8Y2lyY2xlIGN4PVwiMTVcIiBjeT1cIjEyXCIgcj1cIjEuNFwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBzdHJva2U9XCJub25lXCIgLz5cbiAgICAgIDxwYXRoIGQ9XCJNMTIgM3YzXCIgLz5cbiAgICAgIDxwYXRoIGQ9XCJNOCAyMWwyLTNoNGwyIDNcIiAvPlxuICAgIDwvc3ZnPlxuICApO1xufVxuXG5mdW5jdGlvbiBJbUJvdFNldHRpbmdzU2VjdGlvbihwcm9wczogeyBjb25uZWN0aW9uPzogQ2xpZW50Q29ubmVjdGlvbkxpa2U7IGZ1bGxQYWdlPzogYm9vbGVhbiB9KSB7XG4gIGNvbnN0IGNvbm5lY3Rpb24gPSBwcm9wcy5jb25uZWN0aW9uO1xuICBjb25zdCBmdWxsUGFnZSA9IEJvb2xlYW4ocHJvcHMuZnVsbFBhZ2UpO1xuICBjb25zdCBbdGFiLCBzZXRUYWJdID0gdXNlU3RhdGU8J2NoYW5uZWxzJyB8ICdnbG9iYWwnIHwgJ3Nlc3Npb25zJyB8ICdsb2dzJz4oJ2NoYW5uZWxzJyk7XG4gIGNvbnN0IFtzZWxlY3RlZFBsYXRmb3JtLCBzZXRTZWxlY3RlZFBsYXRmb3JtXSA9IHVzZVN0YXRlPFBsYXRmb3JtSWQ+KCd3ZWNoYXQnKTtcbiAgY29uc3QgW3N0YXRlLCBzZXRTdGF0ZV0gPSB1c2VTdGF0ZTxBcGlTdGF0ZVBheWxvYWQgfCBudWxsPihudWxsKTtcbiAgY29uc3QgW2RyYWZ0Q2hhbm5lbCwgc2V0RHJhZnRDaGFubmVsXSA9IHVzZVN0YXRlPFJlY29yZDxzdHJpbmcsIGFueT4gfCBudWxsPihudWxsKTtcbiAgY29uc3QgW2RyYWZ0R2xvYmFsLCBzZXREcmFmdEdsb2JhbF0gPSB1c2VTdGF0ZTxJbUJvdENvbmZpZ1snZ2xvYmFsJ10gfCBudWxsPihudWxsKTtcbiAgY29uc3QgW2xvYWRpbmcsIHNldExvYWRpbmddID0gdXNlU3RhdGUodHJ1ZSk7XG4gIGNvbnN0IFtzYXZpbmcsIHNldFNhdmluZ10gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtub3RpY2UsIHNldE5vdGljZV0gPSB1c2VTdGF0ZTxzdHJpbmcgfCBudWxsPihudWxsKTtcbiAgY29uc3QgW2Vycm9yLCBzZXRFcnJvcl0gPSB1c2VTdGF0ZTxzdHJpbmcgfCBudWxsPihudWxsKTtcbiAgY29uc3QgW3Rlc3RDaGF0SWQsIHNldFRlc3RDaGF0SWRdID0gdXNlU3RhdGUoJycpO1xuICBjb25zdCBbdGVzdFRleHQsIHNldFRlc3RUZXh0XSA9IHVzZVN0YXRlKCdcdUQ4M0RcdURDNEIgXHU0RjYwXHU1OTdEXHVGRjBDXHU4RkQ5XHU2NjJGXHU2NzY1XHU4MUVBIERlZXBTZWVrIEhhcm5lc3MgKGRzaC1pbWJvdCkgXHU3Njg0XHU2RDRCXHU4QkQ1XHU2RDg4XHU2MDZGXHVGRjAxJyk7XG4gIGNvbnN0IFt0ZXN0TWVkaWFLaW5kLCBzZXRUZXN0TWVkaWFLaW5kXSA9IHVzZVN0YXRlPCdpbWFnZScgfCAndm9pY2UnIHwgJ2ZpbGUnPignaW1hZ2UnKTtcbiAgY29uc3QgW3Rlc3RNZWRpYVRhcmdldCwgc2V0VGVzdE1lZGlhVGFyZ2V0XSA9IHVzZVN0YXRlKCcnKTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGluamVjdFN0eWxlcygpO1xuICB9LCBbXSk7XG5cbiAgY29uc3QgcmVmcmVzaCA9IHVzZUNhbGxiYWNrKGFzeW5jIChzeW5jRHJhZnRzID0gZmFsc2UpID0+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxIb3N0PEFwaVN0YXRlUGF5bG9hZD4oY29ubmVjdGlvbiwgJ3N0YXRlJywge30sIHsgcGF0aDogJy9zdGF0ZScsIG1ldGhvZDogJ0dFVCcgfSk7XG4gICAgICBzZXRTdGF0ZShkYXRhKTtcbiAgICAgIGlmIChzeW5jRHJhZnRzKSB7XG4gICAgICAgIHNldERyYWZ0R2xvYmFsKHsgLi4uZGF0YS5jb25maWcuZ2xvYmFsIH0pO1xuICAgICAgICBzZXREcmFmdENoYW5uZWwoeyAuLi4oZGF0YS5jb25maWcuY2hhbm5lbHNbc2VsZWN0ZWRQbGF0Zm9ybV0gYXMgUmVjb3JkPHN0cmluZywgYW55PikgfSk7XG4gICAgICB9XG4gICAgICBzZXRFcnJvcihudWxsKTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHNldEVycm9yKGVyciBpbnN0YW5jZW9mIEVycm9yID8gZXJyLm1lc3NhZ2UgOiBTdHJpbmcoZXJyKSk7XG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIHNldExvYWRpbmcoZmFsc2UpO1xuICAgIH1cbiAgfSwgW2Nvbm5lY3Rpb24sIHNlbGVjdGVkUGxhdGZvcm1dKTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIHZvaWQgcmVmcmVzaCh0cnVlKTtcbiAgICBjb25zdCB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHtcbiAgICAgIHZvaWQgcmVmcmVzaChmYWxzZSk7XG4gICAgfSwgMzAwMCk7XG4gICAgcmV0dXJuICgpID0+IGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9LCBbcmVmcmVzaF0pO1xuXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgaWYgKHN0YXRlKSB7XG4gICAgICBzZXREcmFmdENoYW5uZWwoeyAuLi4oc3RhdGUuY29uZmlnLmNoYW5uZWxzW3NlbGVjdGVkUGxhdGZvcm1dIGFzIFJlY29yZDxzdHJpbmcsIGFueT4pIH0pO1xuICAgICAgc2V0Tm90aWNlKG51bGwpO1xuICAgIH1cbiAgfSwgW3NlbGVjdGVkUGxhdGZvcm0sIHN0YXRlPy5jb25maWcuY2hhbm5lbHNbc2VsZWN0ZWRQbGF0Zm9ybV0/Lm1vZGVdKTtcblxuICBjb25zdCBzZWxlY3RQbGF0Zm9ybSA9IChwOiBQbGF0Zm9ybUlkKSA9PiB7XG4gICAgc2V0U2VsZWN0ZWRQbGF0Zm9ybShwKTtcbiAgICBpZiAoc3RhdGUpIHtcbiAgICAgIHNldERyYWZ0Q2hhbm5lbCh7IC4uLihzdGF0ZS5jb25maWcuY2hhbm5lbHNbcF0gYXMgUmVjb3JkPHN0cmluZywgYW55PikgfSk7XG4gICAgfVxuICAgIHNldE5vdGljZShudWxsKTtcbiAgICBzZXRFcnJvcihudWxsKTtcbiAgfTtcblxuICBjb25zdCBkZXNjcmlwdG9yID0gdXNlTWVtbyhcbiAgICAoKSA9PiBzdGF0ZT8uZGVzY3JpcHRvcnMuZmluZCgoZCkgPT4gZC5pZCA9PT0gc2VsZWN0ZWRQbGF0Zm9ybSksXG4gICAgW3N0YXRlLCBzZWxlY3RlZFBsYXRmb3JtXSxcbiAgKTtcbiAgY29uc3Qgc3RhdHVzID0gc3RhdGU/LnN0YXR1c2VzW3NlbGVjdGVkUGxhdGZvcm1dO1xuXG4gIGNvbnN0IHVwZGF0ZUZpZWxkID0gKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bikgPT4ge1xuICAgIHNldERyYWZ0Q2hhbm5lbCgocHJldikgPT4gKHByZXYgPyB7IC4uLnByZXYsIFtrZXldOiB2YWx1ZSB9IDogcHJldikpO1xuICB9O1xuXG4gIGNvbnN0IHNhdmVDaGFubmVsID0gYXN5bmMgKCkgPT4ge1xuICAgIGlmICghZHJhZnRDaGFubmVsKSByZXR1cm47XG4gICAgc2V0U2F2aW5nKHRydWUpO1xuICAgIHNldEVycm9yKG51bGwpO1xuICAgIHNldE5vdGljZShudWxsKTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3QoXG4gICAgICAgIGNvbm5lY3Rpb24sXG4gICAgICAgICdjaGFubmVsLnVwZGF0ZScsXG4gICAgICAgIHsgcGxhdGZvcm06IHNlbGVjdGVkUGxhdGZvcm0sIHBhdGNoOiBkcmFmdENoYW5uZWwgfSxcbiAgICAgICAgeyBwYXRoOiBgL2NoYW5uZWxzLyR7c2VsZWN0ZWRQbGF0Zm9ybX1gLCBtZXRob2Q6ICdQVVQnLCBib2R5OiBkcmFmdENoYW5uZWwgfSxcbiAgICAgICk7XG4gICAgICBzZXROb3RpY2UoYFx1NURGMlx1NEZERFx1NUI1OCAke2Rlc2NyaXB0b3I/Lm5hbWVaaCA/PyBzZWxlY3RlZFBsYXRmb3JtfSBcdTkxNERcdTdGNkVcdTVFNzZcdTU0MENcdTZCNjVcdThGRDBcdTg4NENcdTcyQjZcdTYwMDFcdTMwMDJgKTtcbiAgICAgIGF3YWl0IHJlZnJlc2godHJ1ZSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBzZXRFcnJvcihlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycikpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRTYXZpbmcoZmFsc2UpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCB0b2dnbGVDaGFubmVsID0gYXN5bmMgKHN0YXJ0OiBib29sZWFuKSA9PiB7XG4gICAgc2V0U2F2aW5nKHRydWUpO1xuICAgIHNldEVycm9yKG51bGwpO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdChcbiAgICAgICAgY29ubmVjdGlvbixcbiAgICAgICAgc3RhcnQgPyAnY2hhbm5lbC5zdGFydCcgOiAnY2hhbm5lbC5zdG9wJyxcbiAgICAgICAgeyBwbGF0Zm9ybTogc2VsZWN0ZWRQbGF0Zm9ybSB9LFxuICAgICAgICB7IHBhdGg6IGAvY2hhbm5lbHMvJHtzZWxlY3RlZFBsYXRmb3JtfS8ke3N0YXJ0ID8gJ3N0YXJ0JyA6ICdzdG9wJ31gLCBtZXRob2Q6ICdQT1NUJyB9LFxuICAgICAgKTtcbiAgICAgIGF3YWl0IHJlZnJlc2godHJ1ZSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBzZXRFcnJvcihlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycikpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRTYXZpbmcoZmFsc2UpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCB0cmlnZ2VyUXIgPSBhc3luYyAoKSA9PiB7XG4gICAgc2V0U2F2aW5nKHRydWUpO1xuICAgIHNldEVycm9yKG51bGwpO1xuICAgIHNldE5vdGljZShudWxsKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcXIgPSBhd2FpdCBjYWxsSG9zdDxRckxvZ2luU3RhdGU+KFxuICAgICAgICBjb25uZWN0aW9uLFxuICAgICAgICAnY2hhbm5lbC5xcicsXG4gICAgICAgIHsgcGxhdGZvcm06IHNlbGVjdGVkUGxhdGZvcm0gfSxcbiAgICAgICAgeyBwYXRoOiBgL2NoYW5uZWxzLyR7c2VsZWN0ZWRQbGF0Zm9ybX0vcXJgLCBtZXRob2Q6ICdQT1NUJyB9LFxuICAgICAgKTtcbiAgICAgIHNldE5vdGljZShxci5tZXNzYWdlIHx8ICdcdTRFOENcdTdFRjRcdTc4MDFcdTVERjJcdTc1MUZcdTYyMTBcdUZGMENcdThCRjdcdTRGN0ZcdTc1MjhcdTYyNEJcdTY3M0FcdTYyNkJcdTc4MDFcdTc4NkVcdThCQTRcdTMwMDInKTtcbiAgICAgIGF3YWl0IHJlZnJlc2goZmFsc2UpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgc2V0RXJyb3IoZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0U2F2aW5nKGZhbHNlKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3Qgc2VuZFRlc3QgPSBhc3luYyAoKSA9PiB7XG4gICAgaWYgKCF0ZXN0Q2hhdElkLnRyaW0oKSkge1xuICAgICAgc2V0RXJyb3IoJ1x1OEJGN1x1NTE0OFx1NTg2Qlx1NTE5OVx1NkQ0Qlx1OEJENVx1NzZFRVx1NjgwNyBDaGF0IElEIC8gVXNlciBJRCcpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzZXRTYXZpbmcodHJ1ZSk7XG4gICAgc2V0RXJyb3IobnVsbCk7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHBheWxvYWQgPSB7IGNoYXRJZDogdGVzdENoYXRJZC50cmltKCksIHRleHQ6IHRlc3RUZXh0IH07XG4gICAgICBhd2FpdCBjYWxsSG9zdChcbiAgICAgICAgY29ubmVjdGlvbixcbiAgICAgICAgJ2NoYW5uZWwudGVzdCcsXG4gICAgICAgIHsgcGxhdGZvcm06IHNlbGVjdGVkUGxhdGZvcm0sIC4uLnBheWxvYWQgfSxcbiAgICAgICAgeyBwYXRoOiBgL2NoYW5uZWxzLyR7c2VsZWN0ZWRQbGF0Zm9ybX0vdGVzdGAsIG1ldGhvZDogJ1BPU1QnLCBib2R5OiBwYXlsb2FkIH0sXG4gICAgICApO1xuICAgICAgc2V0Tm90aWNlKCdcdTZENEJcdThCRDVcdTZEODhcdTYwNkZcdTVERjJcdTUzRDFcdTkwMDFcdTMwMDInKTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHNldEVycm9yKGVyciBpbnN0YW5jZW9mIEVycm9yID8gZXJyLm1lc3NhZ2UgOiBTdHJpbmcoZXJyKSk7XG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIHNldFNhdmluZyhmYWxzZSk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IHNlbmRUZXN0TWVkaWEgPSBhc3luYyAoKSA9PiB7XG4gICAgaWYgKCF0ZXN0Q2hhdElkLnRyaW0oKSB8fCAhdGVzdE1lZGlhVGFyZ2V0LnRyaW0oKSkge1xuICAgICAgc2V0RXJyb3IoJ1x1OEJGN1x1NTg2Qlx1NTE5OVx1NzZFRVx1NjgwNyBDaGF0IElEIFx1NTQ4Q1x1NjcyQ1x1NTczMFx1NjU4N1x1NEVGNlx1OERFRlx1NUY4NFx1RkYwOFx1NjIxNiBVUkxcdUZGMDknKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc2V0U2F2aW5nKHRydWUpO1xuICAgIHNldEVycm9yKG51bGwpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB0YXJnZXQgPSB0ZXN0TWVkaWFUYXJnZXQudHJpbSgpO1xuICAgICAgY29uc3QgaXNVcmwgPSAvXmh0dHBzPzpcXC9cXC8vaS50ZXN0KHRhcmdldCk7XG4gICAgICBjb25zdCBib2R5ID0ge1xuICAgICAgICBjaGF0SWQ6IHRlc3RDaGF0SWQudHJpbSgpLFxuICAgICAgICBraW5kOiB0ZXN0TWVkaWFLaW5kLFxuICAgICAgICAuLi4oaXNVcmwgPyB7IHVybDogdGFyZ2V0IH0gOiB7IGxvY2FsUGF0aDogdGFyZ2V0IH0pLFxuICAgICAgICBjYXB0aW9uOiB0ZXN0VGV4dC50cmltKCkgfHwgdW5kZWZpbmVkLFxuICAgICAgfTtcbiAgICAgIGF3YWl0IGNhbGxIb3N0KFxuICAgICAgICBjb25uZWN0aW9uLFxuICAgICAgICAnY2hhbm5lbC5tZWRpYScsXG4gICAgICAgIHsgcGxhdGZvcm06IHNlbGVjdGVkUGxhdGZvcm0sIC4uLmJvZHkgfSxcbiAgICAgICAgeyBwYXRoOiBgL2NoYW5uZWxzLyR7c2VsZWN0ZWRQbGF0Zm9ybX0vbWVkaWFgLCBtZXRob2Q6ICdQT1NUJywgYm9keSB9LFxuICAgICAgKTtcbiAgICAgIHNldE5vdGljZShgXHU1REYyXHU1M0QxXHU5MDAxICR7dGVzdE1lZGlhS2luZH0gXHU1OTFBXHU1QTkyXHU0RjUzXHU2RDRCXHU4QkQ1XHU5NjQ0XHU0RUY2XHUzMDAyYCk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBzZXRFcnJvcihlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycikpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRTYXZpbmcoZmFsc2UpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBzYXZlR2xvYmFsID0gYXN5bmMgKCkgPT4ge1xuICAgIGlmICghZHJhZnRHbG9iYWwpIHJldHVybjtcbiAgICBzZXRTYXZpbmcodHJ1ZSk7XG4gICAgc2V0RXJyb3IobnVsbCk7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0KFxuICAgICAgICBjb25uZWN0aW9uLFxuICAgICAgICAnY29uZmlnLmdsb2JhbC51cGRhdGUnLFxuICAgICAgICBkcmFmdEdsb2JhbCBhcyB1bmtub3duIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+LFxuICAgICAgICB7IHBhdGg6ICcvY29uZmlnL2dsb2JhbCcsIG1ldGhvZDogJ1BVVCcsIGJvZHk6IGRyYWZ0R2xvYmFsIH0sXG4gICAgICApO1xuICAgICAgc2V0Tm90aWNlKCdcdTUxNjhcdTVDNDBcdThCQkVcdTdGNkVcdTVERjJcdTRGRERcdTVCNThcdTMwMDInKTtcbiAgICAgIGF3YWl0IHJlZnJlc2godHJ1ZSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBzZXRFcnJvcihlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycikpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRTYXZpbmcoZmFsc2UpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBkZWNpZGVBcHByb3ZhbCA9IGFzeW5jIChpZDogc3RyaW5nLCBkZWNpc2lvbjogJ2FwcHJvdmVkJyB8ICdyZWplY3RlZCcpID0+IHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3QoXG4gICAgICAgIGNvbm5lY3Rpb24sXG4gICAgICAgICdhcHByb3ZhbC5kZWNpZGUnLFxuICAgICAgICB7IGlkLCBkZWNpc2lvbiB9LFxuICAgICAgICB7IHBhdGg6IGAvYXBwcm92YWxzLyR7aWR9L2RlY2lkZWAsIG1ldGhvZDogJ1BPU1QnLCBib2R5OiB7IGRlY2lzaW9uIH0gfSxcbiAgICAgICk7XG4gICAgICBhd2FpdCByZWZyZXNoKGZhbHNlKTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHNldEVycm9yKGVyciBpbnN0YW5jZW9mIEVycm9yID8gZXJyLm1lc3NhZ2UgOiBTdHJpbmcoZXJyKSk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGRlbGV0ZUJpbmRpbmcgPSBhc3luYyAocGxhdGZvcm06IFBsYXRmb3JtSWQsIGNoYXRJZDogc3RyaW5nKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0KFxuICAgICAgICBjb25uZWN0aW9uLFxuICAgICAgICAnYmluZGluZy5kZWxldGUnLFxuICAgICAgICB7IHBsYXRmb3JtLCBjaGF0SWQgfSxcbiAgICAgICAgeyBwYXRoOiBgL2JpbmRpbmdzLyR7cGxhdGZvcm19LyR7ZW5jb2RlVVJJQ29tcG9uZW50KGNoYXRJZCl9YCwgbWV0aG9kOiAnREVMRVRFJyB9LFxuICAgICAgKTtcbiAgICAgIGF3YWl0IHJlZnJlc2goZmFsc2UpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgc2V0RXJyb3IoZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgcmVuZGVyUGxhdGZvcm1TcGVjaWZpY0ZpZWxkcyA9ICgpID0+IHtcbiAgICBpZiAoIWRyYWZ0Q2hhbm5lbCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgbW9kZSA9IFN0cmluZyhkcmFmdENoYW5uZWwubW9kZSB8fCAnJyk7XG5cbiAgICBjb25zdCB0ZXh0RmllbGQgPSAoa2V5OiBzdHJpbmcsIGxhYmVsOiBzdHJpbmcsIHBsYWNlaG9sZGVyID0gJycsIHNlY3JldCA9IGZhbHNlKSA9PiAoXG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiIGtleT17a2V5fT5cbiAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj57bGFiZWx9PC9zcGFuPlxuICAgICAgICA8aW5wdXRcbiAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1pbnB1dFwiXG4gICAgICAgICAgdHlwZT17c2VjcmV0ID8gJ3Bhc3N3b3JkJyA6ICd0ZXh0J31cbiAgICAgICAgICB2YWx1ZT17U3RyaW5nKGRyYWZ0Q2hhbm5lbFtrZXldID8/ICcnKX1cbiAgICAgICAgICBwbGFjZWhvbGRlcj17cGxhY2Vob2xkZXJ9XG4gICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVGaWVsZChrZXksIGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgLz5cbiAgICAgIDwvZGl2PlxuICAgICk7XG5cbiAgICBzd2l0Y2ggKHNlbGVjdGVkUGxhdGZvcm0pIHtcbiAgICAgIGNhc2UgJ3dlY2hhdCc6XG4gICAgICAgIHJldHVybiBtb2RlID09PSAnaWxpbmsnID8gKFxuICAgICAgICAgIDw+XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdpbGlua0Jhc2VVcmwnLCAnaUxpbmsgQVBJIFx1NTczMFx1NTc0MCcsICdodHRwczovL2lsaW5rYWkud2VpeGluLnFxLmNvbScpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnaWxpbmtDZG5CYXNlVXJsJywgJ2lMaW5rIENETiBcdTVBOTJcdTRGNTNcdTU3MzBcdTU3NDAnLCAnaHR0cHM6Ly9ub3ZhYzJjLmNkbi53ZWl4aW4ucXEuY29tL2MyYycpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnYm90VG9rZW4nLCAnQm90IFRva2VuIChcdTYyNkJcdTc4MDFcdTgxRUFcdTUyQThcdTU4NkJcdTUxNjUpJywgJ1x1NjI2Qlx1NzgwMVx1NzY3Qlx1NUY1NVx1NTQwRVx1ODFFQVx1NTJBOFx1NEZERFx1NUI1OCcsIHRydWUpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnYm90QWNjb3VudElkJywgJ1x1N0VEMVx1NUI5QVx1OEQyNlx1NTNGNyBJRCcsICdcdTgxRUFcdTUyQThcdTgzQjdcdTUzRDYnKX1cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKSA6IChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnYXBwSWQnLCAnXHU1MTZDXHU0RjE3XHU1M0Y3IC8gXHU1QkEyXHU2NzBEIEFwcElEJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdhcHBTZWNyZXQnLCAnQXBwU2VjcmV0JywgJycsIHRydWUpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnd2ViaG9va1Rva2VuJywgJ1dlYmhvb2sgVG9rZW4nLCAnJywgdHJ1ZSl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdlbmNvZGluZ0Flc0tleScsICdFbmNvZGluZ0FFU0tleSAoXHU1M0VGXHU5MDA5KScsICc0MyBcdTRGNERcdTUyQTBcdTVCQzZcdTVCQzZcdTk0QTUnLCB0cnVlKX1cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKTtcblxuICAgICAgY2FzZSAnZmVpc2h1JzpcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTY3MERcdTUyQTFcdTUzM0FcdTU3REY8L3NwYW4+XG4gICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1zZWxlY3RcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXtTdHJpbmcoZHJhZnRDaGFubmVsLmRvbWFpbiB8fCAnZmVpc2h1Jyl9XG4gICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVGaWVsZCgnZG9tYWluJywgZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImZlaXNodVwiPlx1OThERVx1NEU2Nlx1NEUyRFx1NTZGRCAob3Blbi5mZWlzaHUuY24pPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImxhcmtcIj5MYXJrIFx1NTZGRFx1OTY0NVx1NzI0OCAob3Blbi5sYXJrc3VpdGUuY29tKTwvb3B0aW9uPlxuICAgICAgICAgICAgICA8L3NlbGVjdD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnYXBwSWQnLCAnQXBwIElEJywgJ2NsaV8uLi4nKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FwcFNlY3JldCcsICdBcHAgU2VjcmV0JywgJycsIHRydWUpfVxuICAgICAgICAgICAge21vZGUgPT09ICd3ZWJob29rJyAmJiB0ZXh0RmllbGQoJ3ZlcmlmaWNhdGlvblRva2VuJywgJ1ZlcmlmaWNhdGlvbiBUb2tlbicsICcnLCB0cnVlKX1cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKTtcblxuICAgICAgY2FzZSAnd2Vjb20nOlxuICAgICAgICByZXR1cm4gbW9kZSA9PT0gJ2FpYm90X3dzJyA/IChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnd3NVcmwnLCAnXHU5NTdGXHU4RkRFXHU2M0E1XHU3RjUxXHU1MTczJywgJ3dzczovL29wZW53cy53b3JrLndlaXhpbi5xcS5jb20nKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2JvdElkJywgJ1x1NjY3QVx1ODBGRFx1NjczQVx1NTY2OFx1NEVCQSBCb3QgSUQnKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2JvdFNlY3JldCcsICdcdTY2N0FcdTgwRkRcdTY3M0FcdTU2NjhcdTRFQkEgU2VjcmV0JywgJycsIHRydWUpfVxuICAgICAgICAgIDwvPlxuICAgICAgICApIDogKFxuICAgICAgICAgIDw+XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdjb3JwSWQnLCAnXHU0RjAxXHU0RTFBIENvcnBJRCcpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnYWdlbnRJZCcsICdcdTgxRUFcdTVFRkFcdTVFOTRcdTc1MjggQWdlbnRJRCcpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnY29ycFNlY3JldCcsICdcdTgxRUFcdTVFRkFcdTVFOTRcdTc1MjggU2VjcmV0JywgJycsIHRydWUpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnY2FsbGJhY2tUb2tlbicsICdcdTU2REVcdThDMDMgVG9rZW4nLCAnJywgdHJ1ZSl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdlbmNvZGluZ0Flc0tleScsICdFbmNvZGluZ0FFU0tleScsICc0MyBcdTRGNERcdTVCNTdcdTdCMjYnLCB0cnVlKX1cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKTtcblxuICAgICAgY2FzZSAnZGluZ3RhbGsnOlxuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgIDw+XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdjbGllbnRJZCcsICdDbGllbnQgSUQgKEFwcEtleSknKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2NsaWVudFNlY3JldCcsICdDbGllbnQgU2VjcmV0IChBcHBTZWNyZXQpJywgJycsIHRydWUpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgncm9ib3RDb2RlJywgJ1JvYm90IENvZGUgKFx1NTNFRlx1OTAwOSknLCAnXHU5RUQ4XHU4QkE0XHU1NDBDIENsaWVudCBJRCcpfVxuICAgICAgICAgIDwvPlxuICAgICAgICApO1xuXG4gICAgICBjYXNlICdxcSc6XG4gICAgICAgIHJldHVybiBtb2RlID09PSAnb2ZmaWNpYWwnID8gKFxuICAgICAgICAgIDw+XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdhcHBJZCcsICdRUSBCb3QgQXBwSUQnKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FwcFNlY3JldCcsICdRUSBCb3QgQXBwU2VjcmV0JywgJycsIHRydWUpfVxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTZDOTlcdTdCQjFcdTczQUZcdTU4ODM8L3NwYW4+XG4gICAgICAgICAgICAgIDxsYWJlbD5cbiAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXG4gICAgICAgICAgICAgICAgICBjaGVja2VkPXtCb29sZWFuKGRyYWZ0Q2hhbm5lbC5zYW5kYm94KX1cbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ3NhbmRib3gnLCBlLnRhcmdldC5jaGVja2VkKX1cbiAgICAgICAgICAgICAgICAvPnsnICd9XG4gICAgICAgICAgICAgICAgXHU0RjdGXHU3NTI4XHU2Qzk5XHU3QkIxXHU3RjUxXHU1MTczIChzYW5kYm94LmFwaS5zZ3JvdXAucXEuY29tKVxuICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC8+XG4gICAgICAgICkgOiAoXG4gICAgICAgICAgPD5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+T25lQm90IFdTIFx1NjVCOVx1NTQxMTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNlbGVjdFxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LXNlbGVjdFwiXG4gICAgICAgICAgICAgICAgdmFsdWU9e1N0cmluZyhkcmFmdENoYW5uZWwub25lYm90TW9kZSB8fCAnZm9yd2FyZCcpfVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ29uZWJvdE1vZGUnLCBlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiZm9yd2FyZFwiPlx1NkI2M1x1NTQxMSBXUyAoRFNIIFx1NEUzQlx1NTJBOFx1OEZERVx1NjNBNSBOYXBDYXQgLyBMYWdyYW5nZSk8L29wdGlvbj5cbiAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwicmV2ZXJzZVwiPlx1NTNDRFx1NTQxMSBXUyAoXHU3NkQxXHU1NDJDIC9hcGkvaW1ib3Qvb25lYm90KTwvb3B0aW9uPlxuICAgICAgICAgICAgICA8L3NlbGVjdD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAge2RyYWZ0Q2hhbm5lbC5vbmVib3RNb2RlICE9PSAncmV2ZXJzZScgJiZcbiAgICAgICAgICAgICAgdGV4dEZpZWxkKCdvbmVib3RXc1VybCcsICdPbmVCb3QgV1MgXHU1NzMwXHU1NzQwJywgJ3dzOi8vMTI3LjAuMC4xOjMwMDEnKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ29uZWJvdFRva2VuJywgJ0FjY2VzcyBUb2tlbiAoXHU1M0VGXHU5MDA5KScsICcnLCB0cnVlKX1cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKTtcblxuICAgICAgY2FzZSAndGVsZWdyYW0nOlxuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgIDw+XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdib3RUb2tlbicsICdCb3QgVG9rZW4nLCAnMTIzNDU2OkFCQy1ERUYuLi4nLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FwaUJhc2VVcmwnLCAnQm90IEFQSSBcdTU3MzBcdTU3NDAnLCAnaHR0cHM6Ly9hcGkudGVsZWdyYW0ub3JnJyl9XG4gICAgICAgICAgICB7bW9kZSA9PT0gJ3dlYmhvb2snICYmIHRleHRGaWVsZCgnd2ViaG9va1NlY3JldCcsICdXZWJob29rIFNlY3JldCBUb2tlbicsICcnLCB0cnVlKX1cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKTtcblxuICAgICAgY2FzZSAnd2hhdHNhcHAnOlxuICAgICAgICByZXR1cm4gbW9kZSA9PT0gJ2Nsb3VkX2FwaScgPyAoXG4gICAgICAgICAgPD5cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ3Bob25lTnVtYmVySWQnLCAnUGhvbmUgTnVtYmVyIElEJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdhY2Nlc3NUb2tlbicsICdQZXJtYW5lbnQgQWNjZXNzIFRva2VuJywgJycsIHRydWUpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgndmVyaWZ5VG9rZW4nLCAnV2ViaG9vayBWZXJpZnkgVG9rZW4nLCAnJywgdHJ1ZSl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdhcHBTZWNyZXQnLCAnTWV0YSBBcHAgU2VjcmV0IChcdTUzRUZcdTkwMDlcdTdCN0VcdTU0MERcdTY4MjFcdTlBOEMpJywgJycsIHRydWUpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnYXBpVmVyc2lvbicsICdHcmFwaCBBUEkgXHU3MjQ4XHU2NzJDJywgJ3YyMS4wJyl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICkgOiAoXG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1oaW50XCI+XG4gICAgICAgICAgICBcdTU5MUFcdThCQkVcdTU5MDdcdTYyNkJcdTc4MDFcdTc2RjRcdThGREVcdTZBMjFcdTVGMEZcdTY1RTBcdTk3MDAgQVBJIFRva2VuXHUzMDAyXHU3ODZFXHU0RkREXHU1REYyXHU1Qjg5XHU4OEM1XHU1M0VGXHU5MDA5XHU0RjlEXHU4RDU2IDxjb2RlPkB3aGlza2V5c29ja2V0cy9iYWlsZXlzPC9jb2RlPiBcdTU0MEVcdTcwQjlcdTUxRkJcdTRFMEJcdTY1QjlcdTMwMENcdTc1MUZcdTYyMTBcdTYyNkJcdTc4MDFcdTRFOENcdTdFRjRcdTc4MDFcdTMwMERcdTMwMDJcbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgKTtcblxuICAgICAgY2FzZSAnc2xhY2snOlxuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgIDw+XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdib3RUb2tlbicsICdCb3QgVXNlciBPQXV0aCBUb2tlbicsICd4b3hiLS4uLicsIHRydWUpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnYXBwVG9rZW4nLCAnQXBwLUxldmVsIFRva2VuIChTb2NrZXQgTW9kZSknLCAneGFwcC0uLi4nLCB0cnVlKX1cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKTtcblxuICAgICAgY2FzZSAnZGlzY29yZCc6XG4gICAgICAgIHJldHVybiAoXG4gICAgICAgICAgPD5cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2JvdFRva2VuJywgJ0JvdCBUb2tlbicsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FwcGxpY2F0aW9uSWQnLCAnQXBwbGljYXRpb24gSUQgKFx1NTNFRlx1OTAwOSknKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2ludGVudHMnLCAnR2F0ZXdheSBJbnRlbnRzIFx1NEY0RFx1NjNBOVx1NzgwMScsICczNzM3NycpfVxuICAgICAgICAgIDwvPlxuICAgICAgICApO1xuXG4gICAgICBjYXNlICdtYXRyaXgnOlxuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgIDw+XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdob21lc2VydmVyVXJsJywgJ0hvbWVzZXJ2ZXIgVVJMJywgJ2h0dHBzOi8vbWF0cml4Lm9yZycpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgndXNlcklkJywgJ01hdHJpeCBVc2VyIElEJywgJ0Bib3Q6bWF0cml4Lm9yZycpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnYWNjZXNzVG9rZW4nLCAnQWNjZXNzIFRva2VuJywgJ3N5dF8uLi4nLCB0cnVlKX1cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU4MUVBXHU1MkE4XHU1MkEwXHU1MTY1XHU5MDgwXHU4QkY3PC9zcGFuPlxuICAgICAgICAgICAgICA8bGFiZWw+XG4gICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgY2hlY2tlZD17Qm9vbGVhbihkcmFmdENoYW5uZWwuYXV0b0pvaW4pfVxuICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVGaWVsZCgnYXV0b0pvaW4nLCBlLnRhcmdldC5jaGVja2VkKX1cbiAgICAgICAgICAgICAgICAvPnsnICd9XG4gICAgICAgICAgICAgICAgXHU2NTM2XHU1MjMwXHU2MjNGXHU5NUY0XHU5MDgwXHU4QkY3XHU2NUY2XHU4MUVBXHU1MkE4XHU1MkEwXHU1MTY1XG4gICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKTtcbiAgICB9XG4gIH07XG5cbiAgaWYgKGxvYWRpbmcgfHwgIXN0YXRlKSB7XG4gICAgcmV0dXJuIChcbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm9vdFwiPlxuICAgICAgICA8ZGl2Plx1NkI2M1x1NTcyOFx1NTJBMFx1OEY3RCBJTSBCb3QgXHU5MTREXHU3RjZFXHUyMDI2PC9kaXY+XG4gICAgICAgIHtlcnJvciAmJiA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWVyclwiPntlcnJvcn08L2Rpdj59XG4gICAgICA8L2Rpdj5cbiAgICApO1xuICB9XG5cbiAgY29uc3QgY25QbGF0Zm9ybXMgPSBzdGF0ZS5kZXNjcmlwdG9ycy5maWx0ZXIoKGQpID0+IGQucmVnaW9uID09PSAnY24nKTtcbiAgY29uc3QgZ2xvYmFsUGxhdGZvcm1zID0gc3RhdGUuZGVzY3JpcHRvcnMuZmlsdGVyKChkKSA9PiBkLnJlZ2lvbiA9PT0gJ2dsb2JhbCcpO1xuXG4gIGNvbnN0IGNvbnRlbnQgPSAoXG4gICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb290XCI+XG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWhlYWRlclwiPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxoMyBjbGFzc05hbWU9XCJpbWJvdC10aXRsZVwiPnt6aC50aXRsZX08L2gzPlxuICAgICAgICAgIDxwIGNsYXNzTmFtZT1cImltYm90LXN1YlwiPnt6aC5zdWJ0aXRsZX08L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXRhYnNcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT17YGltYm90LXRhYiAke3RhYiA9PT0gJ2NoYW5uZWxzJyA/ICdhY3RpdmUnIDogJyd9YH0gb25DbGljaz17KCkgPT4gc2V0VGFiKCdjaGFubmVscycpfT5cbiAgICAgICAgICAgIFx1NkUyMFx1OTA1M1x1NjNBNVx1NTE2NSAoMTApXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9e2BpbWJvdC10YWIgJHt0YWIgPT09ICdnbG9iYWwnID8gJ2FjdGl2ZScgOiAnJ31gfSBvbkNsaWNrPXsoKSA9PiBzZXRUYWIoJ2dsb2JhbCcpfT5cbiAgICAgICAgICAgIFx1NTE2OFx1NUM0MFx1NEUwRVx1NUI4OVx1NTE2OFxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPXtgaW1ib3QtdGFiICR7dGFiID09PSAnc2Vzc2lvbnMnID8gJ2FjdGl2ZScgOiAnJ31gfSBvbkNsaWNrPXsoKSA9PiBzZXRUYWIoJ3Nlc3Npb25zJyl9PlxuICAgICAgICAgICAgXHU0RjFBXHU4QkREXHU0RTBFXHU1QkExXHU2Mjc5ICh7c3RhdGUuYmluZGluZ3MubGVuZ3RofSAvIHtzdGF0ZS5hcHByb3ZhbHMubGVuZ3RofSlcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT17YGltYm90LXRhYiAke3RhYiA9PT0gJ2xvZ3MnID8gJ2FjdGl2ZScgOiAnJ31gfSBvbkNsaWNrPXsoKSA9PiBzZXRUYWIoJ2xvZ3MnKX0+XG4gICAgICAgICAgICBcdThGRDBcdTg4NENcdTY1RTVcdTVGRDcgKHtzdGF0ZS5sb2dzPy5sZW5ndGggPz8gMH0pXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIHtlcnJvciAmJiA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWVyclwiPlx1MjZBMFx1RkUwRiB7ZXJyb3J9PC9kaXY+fVxuICAgICAge25vdGljZSAmJiA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWhpbnRcIj5cdTI3MDUge25vdGljZX08L2Rpdj59XG5cbiAgICAgIHt0YWIgPT09ICdjaGFubmVscycgJiYgZHJhZnRDaGFubmVsICYmIGRlc2NyaXB0b3IgJiYgc3RhdHVzICYmIChcbiAgICAgICAgPGRpdiBjbGFzc05hbWU9e2BpbWJvdC1sYXlvdXQgJHtmdWxsUGFnZSA/ICcnIDogJ2NvbXBhY3QnfWB9PlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtbGlzdFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1ncm91cC1sYWJlbFwiPlx1NTZGRFx1NTE4NVx1NEUzQlx1NkQ0MSBJTTwvZGl2PlxuICAgICAgICAgICAge2NuUGxhdGZvcm1zLm1hcCgocCkgPT4ge1xuICAgICAgICAgICAgICBjb25zdCBzdCA9IHN0YXRlLnN0YXR1c2VzW3AuaWRdO1xuICAgICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgIGtleT17cC5pZH1cbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YGltYm90LWl0ZW0gJHtzZWxlY3RlZFBsYXRmb3JtID09PSBwLmlkID8gJ2FjdGl2ZScgOiAnJ31gfVxuICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gc2VsZWN0UGxhdGZvcm0ocC5pZCl9XG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPHNwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT17YGltYm90LWRvdCAke3N0LnN0YXRlfWB9IC8+XG4gICAgICAgICAgICAgICAgICAgIHtwLm5hbWVaaH1cbiAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWJhZGdlXCI+e1NUQVRFX0xBQkVMU1tzdC5zdGF0ZV0gPz8gc3Quc3RhdGV9PC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgfSl9XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWdyb3VwLWxhYmVsXCI+XHU1NkZEXHU5NjQ1ICYgXHU4MUVBXHU1RUZBIElNPC9kaXY+XG4gICAgICAgICAgICB7Z2xvYmFsUGxhdGZvcm1zLm1hcCgocCkgPT4ge1xuICAgICAgICAgICAgICBjb25zdCBzdCA9IHN0YXRlLnN0YXR1c2VzW3AuaWRdO1xuICAgICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgIGtleT17cC5pZH1cbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YGltYm90LWl0ZW0gJHtzZWxlY3RlZFBsYXRmb3JtID09PSBwLmlkID8gJ2FjdGl2ZScgOiAnJ31gfVxuICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gc2VsZWN0UGxhdGZvcm0ocC5pZCl9XG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPHNwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT17YGltYm90LWRvdCAke3N0LnN0YXRlfWB9IC8+XG4gICAgICAgICAgICAgICAgICAgIHtwLm5hbWVaaH1cbiAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWJhZGdlXCI+e1NUQVRFX0xBQkVMU1tzdC5zdGF0ZV0gPz8gc3Quc3RhdGV9PC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgfSl9XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWNhcmRcIj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBqdXN0aWZ5Q29udGVudDogJ3NwYWNlLWJldHdlZW4nLCBhbGlnbkl0ZW1zOiAnY2VudGVyJyB9fT5cbiAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICA8c3Ryb25nPntkZXNjcmlwdG9yLm5hbWVaaH08L3N0cm9uZz57JyAnfVxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWJhZGdlXCI+e1NUQVRFX0xBQkVMU1tzdGF0dXMuc3RhdGVdID8/IHN0YXR1cy5zdGF0ZX08L3NwYW4+XG4gICAgICAgICAgICAgICAge3N0YXR1cy5ib3ROYW1lICYmIDxzcGFuIHN0eWxlPXt7IG1hcmdpbkxlZnQ6IDgsIG9wYWNpdHk6IDAuNyB9fT57c3RhdHVzLmJvdE5hbWV9PC9zcGFuPn1cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGZvbnRTaXplOiAxMSwgb3BhY2l0eTogMC43IH19PlxuICAgICAgICAgICAgICAgICAgXHU2NTM2IHtzdGF0dXMubWVzc2FnZXNJbn0gLyBcdTUzRDEge3N0YXR1cy5tZXNzYWdlc091dH1cbiAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAge3N0YXR1cy5lbmFibGVkID8gKFxuICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJpbWJvdC1idG5cIiBkaXNhYmxlZD17c2F2aW5nfSBvbkNsaWNrPXsoKSA9PiB0b2dnbGVDaGFubmVsKGZhbHNlKX0+XG4gICAgICAgICAgICAgICAgICAgIFx1NTA1Q1x1NkI2MlxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgKSA6IChcbiAgICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiaW1ib3QtYnRuIHByaW1hcnlcIiBkaXNhYmxlZD17c2F2aW5nfSBvbkNsaWNrPXsoKSA9PiB0b2dnbGVDaGFubmVsKHRydWUpfT5cbiAgICAgICAgICAgICAgICAgICAgXHU1NDJGXHU1MkE4XG4gICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWhpbnRcIj57ZGVzY3JpcHRvci5kb2NzSGludFpofTwvZGl2PlxuICAgICAgICAgICAge3N0YXR1cy5sYXN0RXJyb3IgJiYgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1lcnJcIj5cdTY3MDBcdThGRDFcdTk1MTlcdThCRUZcdUZGMUF7c3RhdHVzLmxhc3RFcnJvcn08L2Rpdj59XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU1NDJGXHU3NTI4XHU2RTIwXHU5MDUzPC9zcGFuPlxuICAgICAgICAgICAgICA8bGFiZWw+XG4gICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgY2hlY2tlZD17Qm9vbGVhbihkcmFmdENoYW5uZWwuZW5hYmxlZCl9XG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZUZpZWxkKCdlbmFibGVkJywgZS50YXJnZXQuY2hlY2tlZCl9XG4gICAgICAgICAgICAgICAgLz57JyAnfVxuICAgICAgICAgICAgICAgIFx1NTQyRlx1NTJBOCBEU0ggXHU2NUY2XHU4MUVBXHU1MkE4XHU4RkRFXHU2M0E1XHU4QkU1XHU2RTIwXHU5MDUzXG4gICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTYzQTVcdTUxNjVcdTUzNEZcdThCQUVcdTZBMjFcdTVGMEY8L3NwYW4+XG4gICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1zZWxlY3RcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXtTdHJpbmcoZHJhZnRDaGFubmVsLm1vZGUpfVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ21vZGUnLCBlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICB7ZGVzY3JpcHRvci5tb2Rlcy5tYXAoKG0pID0+IChcbiAgICAgICAgICAgICAgICAgIDxvcHRpb24ga2V5PXttLnZhbHVlfSB2YWx1ZT17bS52YWx1ZX0+XG4gICAgICAgICAgICAgICAgICAgIHttLmxhYmVsWmh9XG4gICAgICAgICAgICAgICAgICA8L29wdGlvbj5cbiAgICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAge2Rlc2NyaXB0b3Iud2ViaG9va1BhdGggJiYgKFxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+V2ViaG9vayAvIFdTIFx1OERFRlx1NUY4NDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LWlucHV0XCJcbiAgICAgICAgICAgICAgICAgIHJlYWRPbmx5XG4gICAgICAgICAgICAgICAgICB2YWx1ZT17YCR7dHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgPyB3aW5kb3cubG9jYXRpb24ub3JpZ2luIDogJyd9JHtkZXNjcmlwdG9yLndlYmhvb2tQYXRofWB9XG4gICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApfVxuXG4gICAgICAgICAgICB7cmVuZGVyUGxhdGZvcm1TcGVjaWZpY0ZpZWxkcygpfVxuXG4gICAgICAgICAgICB7ZGVzY3JpcHRvci5zdXBwb3J0c1FyICYmXG4gICAgICAgICAgICAgICgoc2VsZWN0ZWRQbGF0Zm9ybSA9PT0gJ3dlY2hhdCcgJiYgZHJhZnRDaGFubmVsLm1vZGUgPT09ICdpbGluaycpIHx8XG4gICAgICAgICAgICAgICAgKHNlbGVjdGVkUGxhdGZvcm0gPT09ICd3aGF0c2FwcCcgJiYgZHJhZnRDaGFubmVsLm1vZGUgPT09ICdiYWlsZXlzJykpICYmIChcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXFyLWJveFwiPlxuICAgICAgICAgICAgICAgICAge3N0YXR1cy5xcj8ucXJEYXRhVXJsID8gKFxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImltYm90LXFyLWltZ1wiIHNyYz17c3RhdHVzLnFyLnFyRGF0YVVybH0gYWx0PVwiTG9naW4gUVIgQ29kZVwiIC8+XG4gICAgICAgICAgICAgICAgICApIDogbnVsbH1cbiAgICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiA4IH19PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2PntzdGF0dXMucXI/Lm1lc3NhZ2UgfHwgJ1x1NzBCOVx1NTFGQlx1NEUwQlx1NjVCOVx1NjMwOVx1OTRBRVx1NzUxRlx1NjIxMFx1NjI2Qlx1NzgwMVx1NzY3Qlx1NUY1NVx1NEU4Q1x1N0VGNFx1NzgwMSd9PC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJpbWJvdC1idG4gcHJpbWFyeVwiIGRpc2FibGVkPXtzYXZpbmd9IG9uQ2xpY2s9e3RyaWdnZXJRcn0+XG4gICAgICAgICAgICAgICAgICAgICAgICBcdTc1MUZcdTYyMTAgLyBcdTUyMzdcdTY1QjBcdTYyNkJcdTc4MDFcdTRFOENcdTdFRjRcdTc4MDFcbiAgICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgKX1cblxuICAgICAgICAgICAgPGhyIHN0eWxlPXt7IGJvcmRlcjogMCwgYm9yZGVyVG9wOiAnMXB4IHNvbGlkIHJnYmEoMTI4LDEyOCwxMjgsMC4yKScsIHdpZHRoOiAnMTAwJScgfX0gLz5cblxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTc5QzFcdTgwNEFcdTY3NDNcdTk2NTBcdTdCNTZcdTc1NjU8L3NwYW4+XG4gICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1zZWxlY3RcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXtTdHJpbmcoZHJhZnRDaGFubmVsLmRtUG9saWN5KX1cbiAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZUZpZWxkKCdkbVBvbGljeScsIGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJvcGVuXCI+XHU1RjAwXHU2NTNFIChcdTUxNDFcdThCQjhcdTYyNDBcdTY3MDlcdTc5QzFcdTgwNEFcdTc1MjhcdTYyMzcpPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImFsbG93bGlzdFwiPlx1NzY3RFx1NTQwRFx1NTM1NSAoXHU0RUM1XHU1MTQxXHU4QkI4XHU0RTBCXHU2NUI5XHU3NTI4XHU2MjM3IElEKTwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJkaXNhYmxlZFwiPlx1Nzk4MVx1NzUyOFx1NzlDMVx1ODA0QTwvb3B0aW9uPlxuICAgICAgICAgICAgICA8L3NlbGVjdD5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1N0ZBNFx1ODA0QVx1ODlFNlx1NTNEMVx1N0I1Nlx1NzU2NTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNlbGVjdFxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LXNlbGVjdFwiXG4gICAgICAgICAgICAgICAgdmFsdWU9e1N0cmluZyhkcmFmdENoYW5uZWwuZ3JvdXBQb2xpY3kpfVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ2dyb3VwUG9saWN5JywgZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cIm1lbnRpb25cIj5cdTRFQzUgQFx1NjczQVx1NTY2OFx1NEVCQSBcdTYyMTZcdTY1OUNcdTY3NjBcdTYzMDdcdTRFRTRcdTg5RTZcdTUzRDE8L29wdGlvbj5cbiAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwib3BlblwiPlx1NTRDRFx1NUU5NFx1NjI0MFx1NjcwOVx1N0ZBNFx1NkQ4OFx1NjA2Rjwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJhbGxvd2xpc3RcIj5cdTRFQzVcdTc2N0RcdTU0MERcdTUzNTVcdTdGQTRcdTgwNEE8L29wdGlvbj5cbiAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiZGlzYWJsZWRcIj5cdTc5ODFcdTc1MjhcdTdGQTRcdTgwNEE8L29wdGlvbj5cbiAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTc1MjhcdTYyMzdcdTc2N0RcdTU0MERcdTUzNTUgKFx1OTAxN1x1NTNGN1x1NTIwNlx1OTY5NCk8L3NwYW4+XG4gICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LWlucHV0XCJcbiAgICAgICAgICAgICAgICB2YWx1ZT17KGRyYWZ0Q2hhbm5lbC5hbGxvd1VzZXJzIHx8IFtdKS5qb2luKCcsICcpfVxuICAgICAgICAgICAgICAgIHBsYWNlaG9sZGVyPVwidXNlcl9pZF8xLCB1c2VyX2lkXzJcIlxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT5cbiAgICAgICAgICAgICAgICAgIHVwZGF0ZUZpZWxkKFxuICAgICAgICAgICAgICAgICAgICAnYWxsb3dVc2VycycsXG4gICAgICAgICAgICAgICAgICAgIGUudGFyZ2V0LnZhbHVlXG4gICAgICAgICAgICAgICAgICAgICAgLnNwbGl0KCcsJylcbiAgICAgICAgICAgICAgICAgICAgICAubWFwKChzKSA9PiBzLnRyaW0oKSlcbiAgICAgICAgICAgICAgICAgICAgICAuZmlsdGVyKEJvb2xlYW4pLFxuICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1N0ZBNFx1ODA0QVx1NzY3RFx1NTQwRFx1NTM1NSAoXHU5MDE3XHU1M0Y3XHU1MjA2XHU5Njk0KTwvc3Bhbj5cbiAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1ib3QtaW5wdXRcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXsoZHJhZnRDaGFubmVsLmFsbG93R3JvdXBzIHx8IFtdKS5qb2luKCcsICcpfVxuICAgICAgICAgICAgICAgIHBsYWNlaG9sZGVyPVwiZ3JvdXBfaWRfMSwgZ3JvdXBfaWRfMlwiXG4gICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PlxuICAgICAgICAgICAgICAgICAgdXBkYXRlRmllbGQoXG4gICAgICAgICAgICAgICAgICAgICdhbGxvd0dyb3VwcycsXG4gICAgICAgICAgICAgICAgICAgIGUudGFyZ2V0LnZhbHVlXG4gICAgICAgICAgICAgICAgICAgICAgLnNwbGl0KCcsJylcbiAgICAgICAgICAgICAgICAgICAgICAubWFwKChzKSA9PiBzLnRyaW0oKSlcbiAgICAgICAgICAgICAgICAgICAgICAuZmlsdGVyKEJvb2xlYW4pLFxuICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1N0VEMVx1NUI5QVx1NURFNVx1NEY1Q1x1NTMzQTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNlbGVjdFxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LXNlbGVjdFwiXG4gICAgICAgICAgICAgICAgdmFsdWU9e1N0cmluZyhkcmFmdENoYW5uZWwuZGVmYXVsdFdvcmtzcGFjZSB8fCAnJyl9XG4gICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVGaWVsZCgnZGVmYXVsdFdvcmtzcGFjZScsIGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJcIj5cdThEREZcdTk2OEZcdTUxNjhcdTVDNDBcdTlFRDhcdThCQTRcdTVERTVcdTRGNUNcdTUzM0E8L29wdGlvbj5cbiAgICAgICAgICAgICAgICB7c3RhdGUud29ya3NwYWNlcy5tYXAoKHdzKSA9PiAoXG4gICAgICAgICAgICAgICAgICA8b3B0aW9uIGtleT17d3MuaWR9IHZhbHVlPXt3cy5wYXRofT5cbiAgICAgICAgICAgICAgICAgICAge3dzLnRpdGxlID8gYCR7d3MudGl0bGV9ICgke3dzLnBhdGh9KWAgOiB3cy5wYXRofVxuICAgICAgICAgICAgICAgICAgPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU4RjkzXHU1MUZBXHU0RTBFXHU2RDQxXHU1RjBGXHU5MDA5XHU5ODc5PC9zcGFuPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWFjdGlvbnNcIj5cbiAgICAgICAgICAgICAgICA8bGFiZWw+XG4gICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17Qm9vbGVhbihkcmFmdENoYW5uZWwuc3RyZWFtaW5nKX1cbiAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVGaWVsZCgnc3RyZWFtaW5nJywgZS50YXJnZXQuY2hlY2tlZCl9XG4gICAgICAgICAgICAgICAgICAvPnsnICd9XG4gICAgICAgICAgICAgICAgICBcdTZENDFcdTVGMEZcdTU2REVcdTU5MERcbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICAgIDxsYWJlbD5cbiAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXtCb29sZWFuKGRyYWZ0Q2hhbm5lbC5zaG93VG9vbENhbGxzKX1cbiAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVGaWVsZCgnc2hvd1Rvb2xDYWxscycsIGUudGFyZ2V0LmNoZWNrZWQpfVxuICAgICAgICAgICAgICAgICAgLz57JyAnfVxuICAgICAgICAgICAgICAgICAgXHU2MjY3XHU4ODRDXHU0RTJEXHU0RTM0XHU2NUY2XHU2NjNFXHU3OTNBXHU1REU1XHU1MTc3XHU4RkRCXHU1RUE2XG4gICAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgICA8bGFiZWw+XG4gICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17Qm9vbGVhbihkcmFmdENoYW5uZWwuc2hvd1JlYXNvbmluZyl9XG4gICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ3Nob3dSZWFzb25pbmcnLCBlLnRhcmdldC5jaGVja2VkKX1cbiAgICAgICAgICAgICAgICAgIC8+eycgJ31cbiAgICAgICAgICAgICAgICAgIFx1NjAxRFx1ODAwM1x1NEUyRFx1NEUzNFx1NjVGNlx1NjYzRVx1NzkzQVx1NjAxRFx1ODAwM1x1OEZDN1x1N0EwQlxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cImltYm90LWJ0biBwcmltYXJ5XCIgZGlzYWJsZWQ9e3NhdmluZ30gb25DbGljaz17c2F2ZUNoYW5uZWx9PlxuICAgICAgICAgICAgICAgIFx1NEZERFx1NUI1OFx1NUU3Nlx1NUU5NFx1NzUyOFx1OTE0RFx1N0Y2RVxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8aHIgc3R5bGU9e3sgYm9yZGVyOiAwLCBib3JkZXJUb3A6ICcxcHggc29saWQgcmdiYSgxMjgsMTI4LDEyOCwwLjIpJywgd2lkdGg6ICcxMDAlJyB9fSAvPlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1NTNEMVx1OTAwMVx1NkQ0Qlx1OEJENVx1NkQ4OFx1NjA2Rjwvc3Bhbj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1hY3Rpb25zXCI+XG4gICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1pbnB1dFwiXG4gICAgICAgICAgICAgICAgICBzdHlsZT17eyBtYXhXaWR0aDogMjAwIH19XG4gICAgICAgICAgICAgICAgICBwbGFjZWhvbGRlcj1cIlx1NzZFRVx1NjgwNyBDaGF0IElEIC8gVXNlciBJRFwiXG4gICAgICAgICAgICAgICAgICB2YWx1ZT17dGVzdENoYXRJZH1cbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0VGVzdENoYXRJZChlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LWlucHV0XCJcbiAgICAgICAgICAgICAgICAgIHN0eWxlPXt7IGZsZXg6IDEsIG1pbldpZHRoOiAxNjAgfX1cbiAgICAgICAgICAgICAgICAgIHZhbHVlPXt0ZXN0VGV4dH1cbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0VGVzdFRleHQoZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJpbWJvdC1idG5cIiBkaXNhYmxlZD17c2F2aW5nfSBvbkNsaWNrPXtzZW5kVGVzdH0+XG4gICAgICAgICAgICAgICAgICBcdTUzRDFcdTkwMDFcdTY1ODdcdTY3MkNcbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTUzRDFcdTkwMDFcdTU5MUFcdTVBOTJcdTRGNTNcdTZENEJcdThCRDU8L3NwYW4+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LXNlbGVjdFwiXG4gICAgICAgICAgICAgICAgICBzdHlsZT17eyBtYXhXaWR0aDogMTEwIH19XG4gICAgICAgICAgICAgICAgICB2YWx1ZT17dGVzdE1lZGlhS2luZH1cbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0VGVzdE1lZGlhS2luZChlLnRhcmdldC52YWx1ZSBhcyAnaW1hZ2UnIHwgJ3ZvaWNlJyB8ICdmaWxlJyl9XG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImltYWdlXCI+XHU1NkZFXHU3MjQ3PC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwidm9pY2VcIj5cdThCRURcdTk3RjM8L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJmaWxlXCI+XHU2NTg3XHU0RUY2PC9vcHRpb24+XG4gICAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1pbnB1dFwiXG4gICAgICAgICAgICAgICAgICBzdHlsZT17eyBmbGV4OiAxLCBtaW5XaWR0aDogMTgwIH19XG4gICAgICAgICAgICAgICAgICBwbGFjZWhvbGRlcj1cIlx1NjcyQ1x1NTczMFx1N0VERFx1NUJGOVx1OERFRlx1NUY4NFx1NjIxNlx1NTZGRVx1NzI0Ny9cdTY1ODdcdTRFRjYgVVJMXCJcbiAgICAgICAgICAgICAgICAgIHZhbHVlPXt0ZXN0TWVkaWFUYXJnZXR9XG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldFRlc3RNZWRpYVRhcmdldChlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cImltYm90LWJ0blwiIGRpc2FibGVkPXtzYXZpbmd9IG9uQ2xpY2s9e3NlbmRUZXN0TWVkaWF9PlxuICAgICAgICAgICAgICAgICAgXHU1M0QxXHU5MDAxXHU5NjQ0XHU0RUY2XG4gICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgKX1cblxuICAgICAge3RhYiA9PT0gJ2dsb2JhbCcgJiYgZHJhZnRHbG9iYWwgJiYgKFxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTUxNjhcdTVDNDBcdTlFRDhcdThCQTRcdTVERTVcdTRGNUNcdTUzM0E8L3NwYW4+XG4gICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1ib3QtaW5wdXRcIlxuICAgICAgICAgICAgICB2YWx1ZT17ZHJhZnRHbG9iYWwuZGVmYXVsdFdvcmtzcGFjZX1cbiAgICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCJcdTc1NTlcdTdBN0FcdTUyMTlcdTgxRUFcdTUyQThcdTRGN0ZcdTc1MjggRFNIIFx1N0IyQ1x1NEUwMFx1NEUyQVx1NURFNVx1NEY1Q1x1NTMzQVwiXG4gICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0RHJhZnRHbG9iYWwoeyAuLi5kcmFmdEdsb2JhbCwgZGVmYXVsdFdvcmtzcGFjZTogZS50YXJnZXQudmFsdWUgfSl9XG4gICAgICAgICAgICAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1NTE2OFx1NUM0MFx1OUVEOFx1OEJBNCBBZ2VudCBcdTk4ODRcdThCQkU8L3NwYW4+XG4gICAgICAgICAgICA8c2VsZWN0XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LXNlbGVjdFwiXG4gICAgICAgICAgICAgIHZhbHVlPXtkcmFmdEdsb2JhbC5kZWZhdWx0UHJlc2V0fVxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldERyYWZ0R2xvYmFsKHsgLi4uZHJhZnRHbG9iYWwsIGRlZmF1bHRQcmVzZXQ6IGUudGFyZ2V0LnZhbHVlIH0pfVxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiXCI+XHU4RERGXHU5NjhGIERTSCBcdTlFRDhcdThCQTRcdTk4ODRcdThCQkU8L29wdGlvbj5cbiAgICAgICAgICAgICAge3N0YXRlLnByZXNldHMubWFwKChwKSA9PiAoXG4gICAgICAgICAgICAgICAgPG9wdGlvbiBrZXk9e3AuaWR9IHZhbHVlPXtwLmlkfT5cbiAgICAgICAgICAgICAgICAgIHtwLm5hbWUgPyBgJHtwLm5hbWV9ICgke3AuaWR9KWAgOiBwLmlkfVxuICAgICAgICAgICAgICAgIDwvb3B0aW9uPlxuICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPklNIFx1OEZEQ1x1N0EwQlx1NURFNVx1NTE3N1x1NUJBMVx1NjI3OTwvc3Bhbj5cbiAgICAgICAgICAgIDxsYWJlbD5cbiAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICBjaGVja2VkPXtkcmFmdEdsb2JhbC5yZW1vdGVBcHByb3ZhbEVuYWJsZWR9XG4gICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiBzZXREcmFmdEdsb2JhbCh7IC4uLmRyYWZ0R2xvYmFsLCByZW1vdGVBcHByb3ZhbEVuYWJsZWQ6IGUudGFyZ2V0LmNoZWNrZWQgfSl9XG4gICAgICAgICAgICAgIC8+eycgJ31cbiAgICAgICAgICAgICAgXHU2MkU2XHU2MjJBXHU2NTRGXHU2MTFGXHU1REU1XHU1MTc3XHU2MjY3XHU4ODRDXHU1RTc2XHU5MDFBXHU4RkM3IElNIFx1NjMwOVx1OTRBRVx1NjIxNiAvYXBwcm92ZSBcdThGRENcdTdBMEJcdTVCQTFcdTYyNzlcbiAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU1QkExXHU2Mjc5XHU4RDg1XHU2NUY2XHU2NUY2XHU5NUY0IChcdTc5RDIpPC9zcGFuPlxuICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LWlucHV0XCJcbiAgICAgICAgICAgICAgdHlwZT1cIm51bWJlclwiXG4gICAgICAgICAgICAgIG1pbj17MTV9XG4gICAgICAgICAgICAgIG1heD17NjAwfVxuICAgICAgICAgICAgICB2YWx1ZT17ZHJhZnRHbG9iYWwuYXBwcm92YWxUaW1lb3V0U2VjfVxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldERyYWZ0R2xvYmFsKHsgLi4uZHJhZnRHbG9iYWwsIGFwcHJvdmFsVGltZW91dFNlYzogTnVtYmVyKGUudGFyZ2V0LnZhbHVlKSB8fCAxMjAgfSl9XG4gICAgICAgICAgICAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1NTM1NVx1Njc2MVx1NkQ4OFx1NjA2Rlx1NTIwNlx1NkJCNVx1NEUwQVx1OTY1MDwvc3Bhbj5cbiAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1pbnB1dFwiXG4gICAgICAgICAgICAgIHR5cGU9XCJudW1iZXJcIlxuICAgICAgICAgICAgICBtaW49ezUwMH1cbiAgICAgICAgICAgICAgbWF4PXsxMDAwMH1cbiAgICAgICAgICAgICAgdmFsdWU9e2RyYWZ0R2xvYmFsLm1heENodW5rQ2hhcnN9XG4gICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0RHJhZnRHbG9iYWwoeyAuLi5kcmFmdEdsb2JhbCwgbWF4Q2h1bmtDaGFyczogTnVtYmVyKGUudGFyZ2V0LnZhbHVlKSB8fCAzNTAwIH0pfVxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWFjdGlvbnNcIj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiaW1ib3QtYnRuIHByaW1hcnlcIiBkaXNhYmxlZD17c2F2aW5nfSBvbkNsaWNrPXtzYXZlR2xvYmFsfT5cbiAgICAgICAgICAgICAgXHU0RkREXHU1QjU4XHU1MTY4XHU1QzQwXHU4QkJFXHU3RjZFXG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuXG4gICAgICB7dGFiID09PSAnc2Vzc2lvbnMnICYmIChcbiAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDE0IH19PlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtY2FyZFwiPlxuICAgICAgICAgICAgPHN0cm9uZz5cdTVGODVcdTU5MDRcdTc0MDZcdTc2ODRcdTVERTVcdTUxNzdcdTVCQTFcdTYyNzkgKHtzdGF0ZS5hcHByb3ZhbHMubGVuZ3RofSk8L3N0cm9uZz5cbiAgICAgICAgICAgIHtzdGF0ZS5hcHByb3ZhbHMubGVuZ3RoID09PSAwID8gKFxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IG9wYWNpdHk6IDAuNjUgfX0+XHU1RjUzXHU1MjREXHU2Q0ExXHU2NzA5XHU1Rjg1XHU1OTA0XHU3NDA2XHU3Njg0XHU1REU1XHU1MTc3XHU2MjY3XHU4ODRDXHU1QkExXHU2Mjc5XHU4QkY3XHU2QzQyXHUzMDAyPC9kaXY+XG4gICAgICAgICAgICApIDogKFxuICAgICAgICAgICAgICBzdGF0ZS5hcHByb3ZhbHMubWFwKChhKSA9PiAoXG4gICAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgICAga2V5PXthLmlkfVxuICAgICAgICAgICAgICAgICAgc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogJ2ZsZXgnLFxuICAgICAgICAgICAgICAgICAgICBqdXN0aWZ5Q29udGVudDogJ3NwYWNlLWJldHdlZW4nLFxuICAgICAgICAgICAgICAgICAgICBhbGlnbkl0ZW1zOiAnY2VudGVyJyxcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogJzhweCAxMHB4JyxcbiAgICAgICAgICAgICAgICAgICAgYm9yZGVyUmFkaXVzOiA2LFxuICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiAncmdiYSgyNDUsMTU4LDExLDAuMSknLFxuICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgICAgICA8c3Ryb25nPiN7YS5pZH08L3N0cm9uZz4gW3thLnBsYXRmb3JtfV0gXHU1REU1XHU1MTc3IDxjb2RlPnthLnRvb2xOYW1lfTwvY29kZT5cbiAgICAgICAgICAgICAgICAgICAge2EucmVhc29uID8gYCBcdTIwMTQgJHthLnJlYXNvbn1gIDogJyd9XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cImltYm90LWJ0biBwcmltYXJ5XCIgb25DbGljaz17KCkgPT4gZGVjaWRlQXBwcm92YWwoYS5pZCwgJ2FwcHJvdmVkJyl9PlxuICAgICAgICAgICAgICAgICAgICAgIFx1NjI3OVx1NTFDNlxuICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJpbWJvdC1idG4gZGFuZ2VyXCIgb25DbGljaz17KCkgPT4gZGVjaWRlQXBwcm92YWwoYS5pZCwgJ3JlamVjdGVkJyl9PlxuICAgICAgICAgICAgICAgICAgICAgIFx1NjJEMlx1N0VERFxuICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICApKVxuICAgICAgICAgICAgKX1cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtY2FyZFwiPlxuICAgICAgICAgICAgPHN0cm9uZz5cdTZEM0JcdThEQzNcdTRGMUFcdThCRERcdTdFRDFcdTVCOUEgKHtzdGF0ZS5iaW5kaW5ncy5sZW5ndGh9KTwvc3Ryb25nPlxuICAgICAgICAgICAge3N0YXRlLmJpbmRpbmdzLmxlbmd0aCA9PT0gMCA/IChcbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBvcGFjaXR5OiAwLjY1IH19Plx1NjY4Mlx1NjVFMCBJTSBcdTRGMUFcdThCRERcdTdFRDFcdTVCOUFcdTMwMDJcdTU0MTFcdTRFRkJcdTYxMEZcdTVERjJcdTU0MkZcdTc1MjhcdTc2ODRcdTY3M0FcdTU2NjhcdTRFQkFcdTUzRDFcdTZEODhcdTYwNkZcdTUzNzNcdTUzRUZcdTgxRUFcdTUyQThcdTUyMUJcdTVFRkFcdTMwMDI8L2Rpdj5cbiAgICAgICAgICAgICkgOiAoXG4gICAgICAgICAgICAgIHN0YXRlLmJpbmRpbmdzLm1hcCgoYikgPT4gKFxuICAgICAgICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgICAgICAgIGtleT17Yi5rZXl9XG4gICAgICAgICAgICAgICAgICBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiAnZmxleCcsXG4gICAgICAgICAgICAgICAgICAgIGp1c3RpZnlDb250ZW50OiAnc3BhY2UtYmV0d2VlbicsXG4gICAgICAgICAgICAgICAgICAgIGFsaWduSXRlbXM6ICdjZW50ZXInLFxuICAgICAgICAgICAgICAgICAgICBwYWRkaW5nOiAnOHB4IDEwcHgnLFxuICAgICAgICAgICAgICAgICAgICBib3JkZXJSYWRpdXM6IDYsXG4gICAgICAgICAgICAgICAgICAgIGJvcmRlcjogJzFweCBzb2xpZCByZ2JhKDEyOCwxMjgsMTI4LDAuMiknLFxuICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgICAgICA8c3Ryb25nPntiLnBsYXRmb3JtfTwvc3Ryb25nPiAvIDxjb2RlPntiLmNoYXRJZH08L2NvZGU+IFx1MjE5MiBTZXNzaW9uIDxjb2RlPntiLnNlc3Npb25JZH08L2NvZGU+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDExLCBvcGFjaXR5OiAwLjcgfX0+XHU1REU1XHU0RjVDXHU1MzNBXHVGRjFBe2Iud29ya3NwYWNlUGF0aH08L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJpbWJvdC1idG5cIiBvbkNsaWNrPXsoKSA9PiBkZWxldGVCaW5kaW5nKGIucGxhdGZvcm0sIGIuY2hhdElkKX0+XG4gICAgICAgICAgICAgICAgICAgIFx1ODlFM1x1N0VEMVx1OTFDRFx1N0Y2RVxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICkpXG4gICAgICAgICAgICApfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICl9XG5cbiAgICAgIHt0YWIgPT09ICdsb2dzJyAmJiAoXG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtY2FyZFwiPlxuICAgICAgICAgIDxzdHJvbmc+XHU2NzAwXHU4RkQxXHU4RkQwXHU4ODRDXHU2NUU1XHU1RkQ3XHVGRjA4XHU2QkNGIDMgXHU3OUQyXHU4MUVBXHU1MkE4XHU1MjM3XHU2NUIwXHVGRjA5PC9zdHJvbmc+XG4gICAgICAgICAgeyFzdGF0ZS5sb2dzIHx8IHN0YXRlLmxvZ3MubGVuZ3RoID09PSAwID8gKFxuICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBvcGFjaXR5OiAwLjY1IH19Plx1NjY4Mlx1NjVFMFx1NjVFNVx1NUZEN1x1RkYwQ1x1NTQxMVx1NjczQVx1NTY2OFx1NEVCQVx1NTNEMVx1OTAwMVx1NEUwMFx1Njc2MVx1NkQ4OFx1NjA2Rlx1NTQwRVx1NkI2NFx1NTkwNFx1NEYxQVx1NUI5RVx1NjVGNlx1NjYzRVx1NzkzQVx1NjUzNlx1NTNEMVx1NEUwRSBEU0ggXHU0RjFBXHU4QkREXHU0RThCXHU0RUY2XHUzMDAyPC9kaXY+XG4gICAgICAgICAgKSA6IChcbiAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiA2LCBtYXhIZWlnaHQ6IDQ4MCwgb3ZlcmZsb3dZOiAnYXV0bycsIGZvbnRGYW1pbHk6ICdtb25vc3BhY2UnLCBmb250U2l6ZTogMTIgfX0+XG4gICAgICAgICAgICAgIHtzdGF0ZS5sb2dzLm1hcCgoZW50cnksIGlkeCkgPT4gKFxuICAgICAgICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgICAgICAgIGtleT17YCR7ZW50cnkudGltZX0tJHtpZHh9YH1cbiAgICAgICAgICAgICAgICAgIHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6ICc2cHggOHB4JyxcbiAgICAgICAgICAgICAgICAgICAgYm9yZGVyUmFkaXVzOiA2LFxuICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOlxuICAgICAgICAgICAgICAgICAgICAgIGVudHJ5LmxldmVsID09PSAnZXJyb3InXG4gICAgICAgICAgICAgICAgICAgICAgICA/ICdyZ2JhKDIzOSw2OCw2OCwwLjEyKSdcbiAgICAgICAgICAgICAgICAgICAgICAgIDogZW50cnkubGV2ZWwgPT09ICd3YXJuJ1xuICAgICAgICAgICAgICAgICAgICAgICAgICA/ICdyZ2JhKDI0NSwxNTgsMTEsMC4xMiknXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDogJ3JnYmEoMTI4LDEyOCwxMjgsMC4wOCknLFxuICAgICAgICAgICAgICAgICAgICBjb2xvcjogZW50cnkubGV2ZWwgPT09ICdlcnJvcicgPyAnI2VmNDQ0NCcgOiAnaW5oZXJpdCcsXG4gICAgICAgICAgICAgICAgICAgIHdvcmRCcmVhazogJ2JyZWFrLWFsbCcsXG4gICAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIFt7bmV3IERhdGUoZW50cnkudGltZSkudG9Mb2NhbGVUaW1lU3RyaW5nKCl9XSBbe2VudHJ5LnNjb3BlfV0ge2VudHJ5Lm1lc3NhZ2V9XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuICAgIDwvZGl2PlxuICApO1xuXG4gIGlmIChmdWxsUGFnZSkge1xuICAgIHJldHVybiAoXG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXBhZ2VcIj5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1wYWdlLWlubmVyXCI+e2NvbnRlbnR9PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICApO1xuICB9XG4gIHJldHVybiBjb250ZW50O1xufVxuXG5leHBvcnQgY29uc3QgaW5qZWN0ID0gWydzbG90cycsICdsb2NhbGUnLCAnY29ubmVjdGlvbiddO1xuXG5leHBvcnQgZnVuY3Rpb24gYXBwbHkoY3R4OiBhbnkpOiB2b2lkIHtcbiAgY3R4LmVmZmVjdCgoKSA9PiBjdHgubG9jYWxlLnJlZ2lzdGVyKE5TLCB7IHpoLCBlbiB9KSwgJ2RzaC1pbWJvdDogZGljdGlvbmFyaWVzJyk7XG4gIGNvbnN0IHQgPSBjdHgubG9jYWxlLmJpbmQoTlMpO1xuICBjb25zdCBjb25uZWN0aW9uID0gdHlwZW9mIGN0eC5nZXQgPT09ICdmdW5jdGlvbicgPyBjdHguZ2V0KCdjb25uZWN0aW9uJykgOiBjdHguY29ubmVjdGlvbjtcblxuICAvLyAxLiBQcmltYXJ5IGVudHJ5OiBMZWZ0IG1haW4gc2lkZWJhciB1bmRlciBcIlx1NjNEMlx1NEVGNlwiIChvcmRlcjogMCkgKyBmdWxsLXdpZHRoIG1haW4gcGFnZVxuICBjdHguc2xvdHMuaW5qZWN0KCdtYWluJywgKCkgPT5cbiAgICBjdHguc2xvdHMucmVnaXN0ZXIoXG4gICAgICB7XG4gICAgICAgIG5hbWU6ICdtYWluJyxcbiAgICAgICAga2V5OiBQQU5FTF9JRCxcbiAgICAgICAgbG9jYWxlOiBOUyxcbiAgICAgICAgaW5qZWN0OiAoKSA9PiAoeyBjb25uZWN0aW9uLCBmdWxsUGFnZTogdHJ1ZSB9KSxcbiAgICAgIH0sXG4gICAgICBJbUJvdFNldHRpbmdzU2VjdGlvbixcbiAgICApLFxuICApO1xuXG4gIGN0eC5zbG90cy5pbmplY3QoJ3NpZGViYXIucGFuZWxsaXN0JywgKCkgPT5cbiAgICBjdHguc2xvdHMucmVnaXN0ZXIoXG4gICAgICB7XG4gICAgICAgIG5hbWU6ICdzaWRlYmFyLnBhbmVsbGlzdCcsXG4gICAgICAgIGlkOiBQQU5FTF9JRCxcbiAgICAgICAgb3JkZXI6IDUsXG4gICAgICAgIGxhYmVsOiAoKSA9PiB0KCduYXYnKSxcbiAgICAgICAgbG9jYWxlOiBOUyxcbiAgICAgIH0sXG4gICAgICBJbUJvdFBhbmVsSWNvbixcbiAgICApLFxuICApO1xuXG4gIC8vIDIuIFNlY29uZGFyeSBlbnRyeTogS2VlcCBTZXR0aW5ncyAtPiBJTSBCb3QgYXZhaWxhYmxlIGFzIHdlbGxcbiAgY3R4LnNsb3RzLmluamVjdCgnc2V0dGluZ3Muc2VjdGlvbicsICgpID0+XG4gICAgY3R4LnNsb3RzLnJlZ2lzdGVyKFxuICAgICAge1xuICAgICAgICBuYW1lOiAnc2V0dGluZ3Muc2VjdGlvbicsXG4gICAgICAgIGlkOiBQQU5FTF9JRCxcbiAgICAgICAgb3JkZXI6IDYwLFxuICAgICAgICBsYWJlbDogKCkgPT4gdCgnbmF2JyksXG4gICAgICAgIGxvY2FsZTogTlMsXG4gICAgICAgIGluamVjdDogKCkgPT4gKHsgY29ubmVjdGlvbiwgZnVsbFBhZ2U6IGZhbHNlIH0pLFxuICAgICAgfSxcbiAgICAgIEltQm90U2V0dGluZ3NTZWN0aW9uLFxuICAgICksXG4gICk7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLG1CQUFpRTtBQThWN0Q7QUFuVkosSUFBTSxLQUFLO0FBQ1gsSUFBTSxXQUFXO0FBRWpCLElBQU0sS0FBSztBQUFBLEVBQ1QsS0FBSztBQUFBLEVBQ0wsT0FBTztBQUFBLEVBQ1AsVUFBVTtBQUNaO0FBRUEsSUFBTSxLQUFLO0FBQUEsRUFDVCxLQUFLO0FBQUEsRUFDTCxPQUFPO0FBQUEsRUFDUCxVQUFVO0FBQ1o7QUFjQSxJQUFNLFdBQVc7QUFDakIsSUFBTSxXQUFXO0FBQ2pCLElBQU0sU0FBUztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQThNZixTQUFTLGVBQXFCO0FBQzVCLE1BQUksT0FBTyxhQUFhLFlBQWE7QUFDckMsTUFBSSxTQUFTLGNBQWMsMEJBQTBCLFFBQVEsSUFBSSxFQUFHO0FBQ3BFLFFBQU0sTUFBTSxTQUFTLGNBQWMsT0FBTztBQUMxQyxNQUFJLFFBQVEsU0FBUztBQUNyQixNQUFJLFFBQVEsWUFBWTtBQUN4QixNQUFJLGNBQWM7QUFDbEIsV0FBUyxLQUFLLFlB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

    return module.exports;
  }
});
