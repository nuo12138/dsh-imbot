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
              "\u663E\u793A\u5DE5\u5177\u8C03\u7528"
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
              "\u663E\u793A\u601D\u8003\u8FC7\u7A0B"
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL2NsaWVudC9pbmRleC50c3giXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCBSZWFjdCwgeyB1c2VDYWxsYmFjaywgdXNlRWZmZWN0LCB1c2VNZW1vLCB1c2VTdGF0ZSB9IGZyb20gJ3JlYWN0JztcbmltcG9ydCB0eXBlIHtcbiAgQ2hhbm5lbFN0YXR1c1NuYXBzaG90LFxuICBDaGF0QmluZGluZyxcbiAgSW1Cb3RDb25maWcsXG4gIFBlbmRpbmdBcHByb3ZhbFN1bW1hcnksXG4gIFBsYXRmb3JtRGVzY3JpcHRvcixcbiAgUGxhdGZvcm1JZCxcbiAgUXJMb2dpblN0YXRlLFxufSBmcm9tICcuLi9zaGFyZWQvdHlwZXMuanMnO1xuXG5jb25zdCBOUyA9ICdkc2gtaW1ib3QnO1xuY29uc3QgQVBJX0JBU0UgPSAnL2FwaS9pbWJvdCc7XG5cbmNvbnN0IHpoID0ge1xuICBuYXY6ICdJTSBcdTY3M0FcdTU2NjhcdTRFQkEnLFxuICB0aXRsZTogJ0lNIFx1NjczQVx1NTY2OFx1NEVCQVx1ODA1QVx1NTQwOFx1NjNBNVx1NTE2NSAoZHNoLWltYm90KScsXG4gIHN1YnRpdGxlOiAnXHU1QzA2XHU1RkFFXHU0RkUxXHUzMDAxXHU5OERFXHU0RTY2XHUzMDAxXHU0RjAxXHU1RkFFXHUzMDAxXHU5NDg5XHU5NDg5XHUzMDAxUVFcdTMwMDFUZWxlZ3JhbVx1MzAwMVdoYXRzQXBwXHUzMDAxU2xhY2tcdTMwMDFEaXNjb3JkXHUzMDAxTWF0cml4IFx1NjNBNVx1NTE2NSBEZWVwU2VlayBIYXJuZXNzJyxcbn07XG5cbmNvbnN0IGVuID0ge1xuICBuYXY6ICdJTSBCb3QnLFxuICB0aXRsZTogJ0lNIEJvdCBCcmlkZ2UgKGRzaC1pbWJvdCknLFxuICBzdWJ0aXRsZTogJ0Nvbm5lY3QgV2VDaGF0LCBGZWlzaHUsIFdlQ29tLCBEaW5nVGFsaywgUVEsIFRlbGVncmFtLCBXaGF0c0FwcCwgU2xhY2ssIERpc2NvcmQgJiBNYXRyaXggdG8gRFNIJyxcbn07XG5cbmludGVyZmFjZSBBcGlTdGF0ZVBheWxvYWQge1xuICBjb25maWc6IEltQm90Q29uZmlnO1xuICBzdGF0dXNlczogUmVjb3JkPFBsYXRmb3JtSWQsIENoYW5uZWxTdGF0dXNTbmFwc2hvdD47XG4gIGJpbmRpbmdzOiBDaGF0QmluZGluZ1tdO1xuICBhcHByb3ZhbHM6IFBlbmRpbmdBcHByb3ZhbFN1bW1hcnlbXTtcbiAgZGVzY3JpcHRvcnM6IFBsYXRmb3JtRGVzY3JpcHRvcltdO1xuICB3b3Jrc3BhY2VzOiBBcnJheTx7IGlkOiBzdHJpbmc7IHBhdGg6IHN0cmluZzsgdGl0bGU/OiBzdHJpbmcgfT47XG4gIHByZXNldHM6IEFycmF5PHsgaWQ6IHN0cmluZzsgbmFtZT86IHN0cmluZyB9PjtcbiAgZGVmYXVsdE1vZGVsPzogeyBwcm92aWRlcjogc3RyaW5nOyBtb2RlbDogc3RyaW5nIH07XG59XG5cbmNvbnN0IFBBTkVMX0lEID0gJ2ltYm90JztcbmNvbnN0IFNUWUxFX0lEID0gJ2RzaC1pbWJvdC9zZXR0aW5ncy5jc3MnO1xuY29uc3QgU1RZTEVTID0gYFxuLmltYm90LXBhZ2Uge1xuICBoZWlnaHQ6IDEwMCU7XG4gIHdpZHRoOiAxMDAlO1xuICBvdmVyZmxvdy15OiBhdXRvO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBwYWRkaW5nOiAyOHB4IDM2cHggNDBweDtcbn1cbi5pbWJvdC1wYWdlLWlubmVyIHtcbiAgbWF4LXdpZHRoOiAxMDgwcHg7XG4gIG1hcmdpbjogMCBhdXRvO1xufVxuLmltYm90LXJvb3Qge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBnYXA6IDE2cHg7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy1sYWJlbC1wcmltYXJ5LCB2YXIoLS1kc3ctYWxpYXMtdGV4dC1wcmltYXJ5LCAjMWYyOTM3KSk7XG4gIHBhZGRpbmctYm90dG9tOiAyNHB4O1xuICBtaW4td2lkdGg6IDA7XG59XG4uaW1ib3QtaGVhZGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBnYXA6IDEycHg7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLXByaW1hcnksIHJnYmEoMTI4LDEyOCwxMjgsMC4yMikpO1xuICBwYWRkaW5nLWJvdHRvbTogMTJweDtcbn1cbi5pbWJvdC10aXRsZSB7IGZvbnQtc2l6ZTogMThweDsgZm9udC13ZWlnaHQ6IDYwMDsgbWFyZ2luOiAwIDAgNHB4IDA7IH1cbi5pbWJvdC1zdWIgeyBmb250LXNpemU6IDEycHg7IG9wYWNpdHk6IDAuNzI7IG1hcmdpbjogMDsgfVxuLmltYm90LXRhYnMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBnYXA6IDZweDtcbiAgZmxleC13cmFwOiB3cmFwO1xufVxuLmltYm90LXRhYiB7XG4gIHBhZGRpbmc6IDZweCAxMnB4O1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItcHJpbWFyeSwgcmdiYSgxMjgsMTI4LDEyOCwwLjI1KSk7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICBjb2xvcjogaW5oZXJpdDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBmb250LXNpemU6IDEycHg7XG59XG4uaW1ib3QtdGFiLmFjdGl2ZSB7XG4gIGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1icmFuZC1wcmltYXJ5LCAjNGY2ZWY3KTtcbiAgYm9yZGVyLWNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtYnJhbmQtcHJpbWFyeSwgIzRmNmVmNyk7XG4gIGNvbG9yOiAjZmZmO1xufVxuLmltYm90LWxheW91dCB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMjQwcHggbWlubWF4KDAsIDFmcik7XG4gIGdhcDogMThweDtcbiAgbWluLWhlaWdodDogNTIwcHg7XG59XG4uaW1ib3QtbGF5b3V0LmNvbXBhY3Qge1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDE4NXB4IG1pbm1heCgwLCAxZnIpO1xuICBnYXA6IDEycHg7XG59XG5AbWVkaWEgKG1heC13aWR0aDogNzIwcHgpIHtcbiAgLmltYm90LWxheW91dCwgLmltYm90LWxheW91dC5jb21wYWN0IHsgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7IH1cbn1cbi5pbWJvdC1saXN0IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgZ2FwOiA1cHg7XG4gIGJvcmRlci1yaWdodDogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItcHJpbWFyeSwgcmdiYSgxMjgsMTI4LDEyOCwwLjIpKTtcbiAgcGFkZGluZy1yaWdodDogMTJweDtcbiAgbWluLXdpZHRoOiAwO1xufVxuLmltYm90LWdyb3VwLWxhYmVsIHtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBmb250LXdlaWdodDogNjAwO1xuICBvcGFjaXR5OiAwLjY7XG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gIG1hcmdpbjogOHB4IDRweCAycHg7XG59XG4uaW1ib3QtaXRlbSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgZ2FwOiA2cHg7XG4gIHBhZGRpbmc6IDhweCAxMHB4O1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHRyYW5zcGFyZW50O1xuICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgY29sb3I6IGluaGVyaXQ7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdGV4dC1hbGlnbjogbGVmdDtcbiAgbWluLXdpZHRoOiAwO1xufVxuLmltYm90LWl0ZW06aG92ZXIge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtaW50ZXJhY3RpdmUtYmctaG92ZXIsIHJnYmEoMTI4LDEyOCwxMjgsMC4xKSk7XG59XG4uaW1ib3QtaXRlbS5hY3RpdmUge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctc3BlY2lmaWMtc2lkZWJhci1uYXYtaXRlbS1hY3RpdmUsIHJnYmEoNzksMTEwLDI0NywwLjE0KSk7XG4gIGJvcmRlci1jb2xvcjogdmFyKC0tZHN3LWFsaWFzLWJyYW5kLXByaW1hcnksICM0ZjZlZjcpO1xufVxuLmltYm90LWRvdCB7XG4gIHdpZHRoOiA4cHg7XG4gIGhlaWdodDogOHB4O1xuICBib3JkZXItcmFkaXVzOiA1MCU7XG4gIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgbWFyZ2luLXJpZ2h0OiA4cHg7XG4gIGZsZXg6IG5vbmU7XG59XG4uaW1ib3QtZG90LmNvbm5lY3RlZCB7IGJhY2tncm91bmQ6ICMyMmM1NWU7IH1cbi5pbWJvdC1kb3QuY29ubmVjdGluZywgLmltYm90LWRvdC5xcl9yZXF1aXJlZCB7IGJhY2tncm91bmQ6ICNmNTllMGI7IH1cbi5pbWJvdC1kb3QuZXJyb3IgeyBiYWNrZ3JvdW5kOiAjZWY0NDQ0OyB9XG4uaW1ib3QtZG90LmRpc2FibGVkLCAuaW1ib3QtZG90LmRpc2Nvbm5lY3RlZCB7IGJhY2tncm91bmQ6ICM5Y2EzYWY7IH1cbi5pbWJvdC1jYXJkIHtcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1wcmltYXJ5LCByZ2JhKDEyOCwxMjgsMTI4LDAuMjIpKTtcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcbiAgcGFkZGluZzogMTZweCAxOHB4O1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBnYXA6IDEycHg7XG4gIG1pbi13aWR0aDogMDtcbn1cbi5pbWJvdC1yb3cge1xuICBkaXNwbGF5OiBncmlkO1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDE0OHB4IG1pbm1heCgwLCAxZnIpO1xuICBnYXA6IDEwcHg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG4uaW1ib3QtbGFiZWwgeyBmb250LXNpemU6IDEycHg7IGZvbnQtd2VpZ2h0OiA1MDA7IG9wYWNpdHk6IDAuODU7IH1cbi5pbWJvdC1pbnB1dCwgLmltYm90LXNlbGVjdCwgLmltYm90LXRleHRhcmVhIHtcbiAgd2lkdGg6IDEwMCU7XG4gIG1pbi13aWR0aDogMDtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgcGFkZGluZzogN3B4IDEwcHg7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1wcmltYXJ5LCByZ2JhKDEyOCwxMjgsMTI4LDAuMzIpKTtcbiAgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJnLWlucHV0LCB0cmFuc3BhcmVudCk7XG4gIGNvbG9yOiBpbmhlcml0O1xuICBmb250LXNpemU6IDEycHg7XG59XG4uaW1ib3QtYWN0aW9ucyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGdhcDogOHB4O1xuICBmbGV4LXdyYXA6IHdyYXA7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG4uaW1ib3QtYnRuIHtcbiAgcGFkZGluZzogNnB4IDEzcHg7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1wcmltYXJ5LCByZ2JhKDEyOCwxMjgsMTI4LDAuMykpO1xuICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgY29sb3I6IGluaGVyaXQ7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgZm9udC1zaXplOiAxMnB4O1xuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xufVxuLmltYm90LWJ0bi5wcmltYXJ5IHtcbiAgYmFja2dyb3VuZDogdmFyKC0tZHN3LWFsaWFzLWJyYW5kLXByaW1hcnksICM0ZjZlZjcpO1xuICBib3JkZXItY29sb3I6IHZhcigtLWRzdy1hbGlhcy1icmFuZC1wcmltYXJ5LCAjNGY2ZWY3KTtcbiAgY29sb3I6ICNmZmY7XG59XG4uaW1ib3QtYnRuLmRhbmdlciB7XG4gIGJhY2tncm91bmQ6ICNlZjQ0NDQ7XG4gIGJvcmRlci1jb2xvcjogI2VmNDQ0NDtcbiAgY29sb3I6ICNmZmY7XG59XG4uaW1ib3QtYnRuOmRpc2FibGVkIHsgb3BhY2l0eTogMC41OyBjdXJzb3I6IG5vdC1hbGxvd2VkOyB9XG4uaW1ib3QtaGludCB7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgcGFkZGluZzogOXB4IDEycHg7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgYmFja2dyb3VuZDogcmdiYSg3OSwxMTAsMjQ3LDAuMDgpO1xuICBsaW5lLWhlaWdodDogMS41O1xufVxuLmltYm90LWVyciB7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgcGFkZGluZzogOXB4IDEycHg7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgYmFja2dyb3VuZDogcmdiYSgyMzksNjgsNjgsMC4xMik7XG4gIGNvbG9yOiAjZWY0NDQ0O1xuICB3b3JkLWJyZWFrOiBicmVhay13b3JkO1xufVxuLmltYm90LXFyLWJveCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAgZ2FwOiAxNnB4O1xuICBwYWRkaW5nOiAxNHB4O1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICBib3JkZXI6IDFweCBkYXNoZWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1wcmltYXJ5LCByZ2JhKDEyOCwxMjgsMTI4LDAuNCkpO1xufVxuLmltYm90LXFyLWltZyB7XG4gIHdpZHRoOiAxODBweDtcbiAgaGVpZ2h0OiAxODBweDtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICBiYWNrZ3JvdW5kOiAjZmZmO1xuICBwYWRkaW5nOiA2cHg7XG59XG4uaW1ib3QtYmFkZ2Uge1xuICBmb250LXNpemU6IDExcHg7XG4gIHBhZGRpbmc6IDJweCA3cHg7XG4gIGJvcmRlci1yYWRpdXM6IDk5cHg7XG4gIGJhY2tncm91bmQ6IHJnYmEoMTI4LDEyOCwxMjgsMC4xNSk7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5gO1xuXG5mdW5jdGlvbiBpbmplY3RTdHlsZXMoKTogdm9pZCB7XG4gIGlmICh0eXBlb2YgZG9jdW1lbnQgPT09ICd1bmRlZmluZWQnKSByZXR1cm47XG4gIGlmIChkb2N1bWVudC5xdWVyeVNlbGVjdG9yKGBzdHlsZVtkYXRhLXBsdWdpbi1jc3M9XCIke1NUWUxFX0lEfVwiXWApKSByZXR1cm47XG4gIGNvbnN0IHRhZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3N0eWxlJyk7XG4gIHRhZy5kYXRhc2V0LnBsdWdpbiA9IE5TO1xuICB0YWcuZGF0YXNldC5wbHVnaW5Dc3MgPSBTVFlMRV9JRDtcbiAgdGFnLnRleHRDb250ZW50ID0gU1RZTEVTO1xuICBkb2N1bWVudC5oZWFkLmFwcGVuZENoaWxkKHRhZyk7XG59XG5cbmludGVyZmFjZSBDbGllbnRDb25uZWN0aW9uTGlrZSB7XG4gIHJwYz86IHtcbiAgICBjYWxsKFxuICAgICAgY2hhbm5lbDogc3RyaW5nLFxuICAgICAgZW5kcG9pbnQ6IHN0cmluZyxcbiAgICAgIHBheWxvYWQ6IHVua25vd24sXG4gICAgKTogUHJvbWlzZTx7IG9rOiB0cnVlOyB2YWx1ZTogdW5rbm93biB9IHwgeyBvazogZmFsc2U7IGVycm9yOiB7IG1lc3NhZ2U/OiBzdHJpbmcgfSB9PjtcbiAgfTtcbn1cblxuLyoqXG4gKiBDcm9zcy1zdXJmYWNlIGhvc3QgY2FsbGVyOlxuICogMSkgT2ZmaWNpYWwgRFNIIENvbm5lY3Rpb24gUlBDIChgY29ubmVjdGlvbi5ycGMuY2FsbCgnL2ltYm90JywgZW5kcG9pbnQsIHBheWxvYWQpYCkgLT4gd29ya3Mgb24gV2ViICYgRGVza3RvcCBFbGVjdHJvblxuICogMikgRFNIIDAuMi4yKyBDb25uZWN0aW9uIEZldGNoIChgUE9TVCAvYXBpL2ltYm90LnJwY2ApXG4gKiAzKSBEaXJlY3QgYGh0dHBTZXJ2ZXJgIFJFU1QgZmFsbGJhY2sgKGAvYXBpL2ltYm90Ly4uLmApXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGNhbGxIb3N0PFQ+KFxuICBjb25uZWN0aW9uOiBDbGllbnRDb25uZWN0aW9uTGlrZSB8IHVuZGVmaW5lZCxcbiAgZW5kcG9pbnQ6IHN0cmluZyxcbiAgcGF5bG9hZDogUmVjb3JkPHN0cmluZywgdW5rbm93bj4sXG4gIHJlc3RGYWxsYmFjazogeyBwYXRoOiBzdHJpbmc7IG1ldGhvZD86IHN0cmluZzsgYm9keT86IHVua25vd24gfSxcbik6IFByb21pc2U8VD4ge1xuICBjb25zdCBlcnJvcnM6IHN0cmluZ1tdID0gW107XG5cbiAgLy8gMS4gUHJpbWFyeTogRFNIIENvbm5lY3Rpb24gRmV0Y2ggcm91dGUgKC9hcGkvaW1ib3QucnBjKSBcdTIwMTQgdmVyaWZpZWQgbGl2ZSBvbiBEU0ggMC4yLjIrIERlc2t0b3AgJiBXZWJcbiAgdHJ5IHtcbiAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaCgnL2FwaS9pbWJvdC5ycGMnLCB7XG4gICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgIGhlYWRlcnM6IHsgJ2NvbnRlbnQtdHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9LFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBlbmRwb2ludCwgcGF5bG9hZCB9KSxcbiAgICB9KTtcbiAgICBpZiAocmVzLnN0YXR1cyAhPT0gNDA0ICYmIHJlcy5zdGF0dXMgIT09IDQwNSkge1xuICAgICAgY29uc3QganNvbiA9IChhd2FpdCByZXMuanNvbigpKSBhcyB7IG9rPzogYm9vbGVhbjsgdmFsdWU/OiBUOyBlcnJvcj86IHsgbWVzc2FnZT86IHN0cmluZyB9IH07XG4gICAgICBpZiAoIXJlcy5vayB8fCAhanNvbi5vaykge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoanNvbi5lcnJvcj8ubWVzc2FnZSB8fCBgSFRUUCAke3Jlcy5zdGF0dXN9YCk7XG4gICAgICB9XG4gICAgICByZXR1cm4ganNvbi52YWx1ZSBhcyBUO1xuICAgIH1cbiAgICBlcnJvcnMucHVzaChgZmV0Y2goL2FwaS9pbWJvdC5ycGMpOiBIVFRQICR7cmVzLnN0YXR1c31gKTtcbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgY29uc3QgbXNnID0gZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpO1xuICAgIGlmICghbXNnLmluY2x1ZGVzKCdIVFRQIDQwNCcpICYmICFtc2cuaW5jbHVkZXMoJ0hUVFAgNDA1JykpIHtcbiAgICAgIHRocm93IGVycjtcbiAgICB9XG4gICAgZXJyb3JzLnB1c2goYGZldGNoKC9hcGkvaW1ib3QucnBjKTogJHttc2d9YCk7XG4gIH1cblxuICAvLyAyLiBGYWxsYmFjazogT2ZmaWNpYWwgRFNIIENvbm5lY3Rpb24gUlBDICgvaW1ib3QpXG4gIGlmIChjb25uZWN0aW9uPy5ycGM/LmNhbGwpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcmVzID0gYXdhaXQgY29ubmVjdGlvbi5ycGMuY2FsbCgnL2ltYm90JywgZW5kcG9pbnQsIHBheWxvYWQpO1xuICAgICAgaWYgKHJlcyAmJiByZXMub2spIHJldHVybiByZXMudmFsdWUgYXMgVDtcbiAgICAgIGNvbnN0IGVyck1zZyA9IHJlcyAmJiAhcmVzLm9rID8gcmVzLmVycm9yPy5tZXNzYWdlIHx8ICdSUEMgZXJyb3InIDogJ0ludmFsaWQgUlBDIHJlc3BvbnNlJztcbiAgICAgIHRocm93IG5ldyBFcnJvcihlcnJNc2cpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgY29uc3QgbXNnID0gZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpO1xuICAgICAgaWYgKCFtc2cuaW5jbHVkZXMoJ0hUVFAgNDA0JykgJiYgIW1zZy5pbmNsdWRlcygnSFRUUCA0MDUnKSAmJiAhbXNnLmluY2x1ZGVzKCd0cmFuc3BvcnQgZmFpbHVyZScpKSB7XG4gICAgICAgIHRocm93IGVycjtcbiAgICAgIH1cbiAgICAgIGVycm9ycy5wdXNoKGBycGMoL2ltYm90LyR7ZW5kcG9pbnR9KTogJHttc2d9YCk7XG4gICAgfVxuICB9XG5cbiAgLy8gMy4gRmFsbGJhY2s6IERpcmVjdCBodHRwU2VydmVyIFJFU1QgKC9hcGkvaW1ib3QvKilcbiAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goYCR7QVBJX0JBU0V9JHtyZXN0RmFsbGJhY2sucGF0aH1gLCB7XG4gICAgbWV0aG9kOiByZXN0RmFsbGJhY2subWV0aG9kID8/ICdHRVQnLFxuICAgIGhlYWRlcnM6IHsgJ2NvbnRlbnQtdHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9LFxuICAgIC4uLihyZXN0RmFsbGJhY2suYm9keSAhPT0gdW5kZWZpbmVkID8geyBib2R5OiBKU09OLnN0cmluZ2lmeShyZXN0RmFsbGJhY2suYm9keSkgfSA6IHt9KSxcbiAgfSk7XG4gIGNvbnN0IHRleHQgPSBhd2FpdCByZXMudGV4dCgpO1xuICBsZXQganNvbjogeyBvaz86IGJvb2xlYW47IGRhdGE/OiBUOyBlcnJvcj86IHN0cmluZzsgbWVzc2FnZT86IHN0cmluZyB9O1xuICB0cnkge1xuICAgIGpzb24gPSBKU09OLnBhcnNlKHRleHQpIGFzIHsgb2s/OiBib29sZWFuOyBkYXRhPzogVDsgZXJyb3I/OiBzdHJpbmc7IG1lc3NhZ2U/OiBzdHJpbmcgfTtcbiAgfSBjYXRjaCB7XG4gICAgY29uc3QgZGV0YWlsID0gZXJyb3JzLmxlbmd0aCA+IDAgPyBgICgke2Vycm9ycy5qb2luKCcgfCAnKX0pYCA6ICcnO1xuICAgIHRocm93IG5ldyBFcnJvcihgSFRUUCAke3Jlcy5zdGF0dXN9OiAke3RleHQuc2xpY2UoMCwgMTIwKSB8fCByZXMuc3RhdHVzVGV4dH0ke2RldGFpbH1gKTtcbiAgfVxuICBpZiAoIXJlcy5vayB8fCAhanNvbi5vaykge1xuICAgIHRocm93IG5ldyBFcnJvcihqc29uLmVycm9yIHx8IGpzb24ubWVzc2FnZSB8fCBgSFRUUCAke3Jlcy5zdGF0dXN9YCk7XG4gIH1cbiAgcmV0dXJuIGpzb24uZGF0YSBhcyBUO1xufVxuXG5jb25zdCBTVEFURV9MQUJFTFM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGNvbm5lY3RlZDogJ1x1NURGMlx1OEZERVx1NjNBNScsXG4gIGNvbm5lY3Rpbmc6ICdcdThGREVcdTYzQTVcdTRFMkQnLFxuICBxcl9yZXF1aXJlZDogJ1x1NUY4NVx1NjI2Qlx1NzgwMScsXG4gIGVycm9yOiAnXHU1RjAyXHU1RTM4JyxcbiAgZGlzY29ubmVjdGVkOiAnXHU2NzJBXHU4RkRFXHU2M0E1JyxcbiAgZGlzYWJsZWQ6ICdcdTY3MkFcdTU0MkZcdTc1MjgnLFxufTtcblxuZnVuY3Rpb24gSW1Cb3RQYW5lbEljb24oeyBzaXplID0gMTYgfTogeyBzaXplPzogbnVtYmVyIH0pIHtcbiAgcmV0dXJuIChcbiAgICA8c3ZnXG4gICAgICB3aWR0aD17c2l6ZX1cbiAgICAgIGhlaWdodD17c2l6ZX1cbiAgICAgIHZpZXdCb3g9XCIwIDAgMjQgMjRcIlxuICAgICAgZmlsbD1cIm5vbmVcIlxuICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgIHN0cm9rZVdpZHRoPVwiMS44XCJcbiAgICAgIHN0cm9rZUxpbmVjYXA9XCJyb3VuZFwiXG4gICAgICBzdHJva2VMaW5lam9pbj1cInJvdW5kXCJcbiAgICAgIGFyaWEtaGlkZGVuPVwidHJ1ZVwiXG4gICAgPlxuICAgICAgPHJlY3QgeD1cIjNcIiB5PVwiNlwiIHdpZHRoPVwiMThcIiBoZWlnaHQ9XCIxMlwiIHJ4PVwiNFwiIC8+XG4gICAgICA8Y2lyY2xlIGN4PVwiOVwiIGN5PVwiMTJcIiByPVwiMS40XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIHN0cm9rZT1cIm5vbmVcIiAvPlxuICAgICAgPGNpcmNsZSBjeD1cIjE1XCIgY3k9XCIxMlwiIHI9XCIxLjRcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlPVwibm9uZVwiIC8+XG4gICAgICA8cGF0aCBkPVwiTTEyIDN2M1wiIC8+XG4gICAgICA8cGF0aCBkPVwiTTggMjFsMi0zaDRsMiAzXCIgLz5cbiAgICA8L3N2Zz5cbiAgKTtcbn1cblxuZnVuY3Rpb24gSW1Cb3RTZXR0aW5nc1NlY3Rpb24ocHJvcHM6IHsgY29ubmVjdGlvbj86IENsaWVudENvbm5lY3Rpb25MaWtlOyBmdWxsUGFnZT86IGJvb2xlYW4gfSkge1xuICBjb25zdCBjb25uZWN0aW9uID0gcHJvcHMuY29ubmVjdGlvbjtcbiAgY29uc3QgZnVsbFBhZ2UgPSBCb29sZWFuKHByb3BzLmZ1bGxQYWdlKTtcbiAgY29uc3QgW3RhYiwgc2V0VGFiXSA9IHVzZVN0YXRlPCdjaGFubmVscycgfCAnZ2xvYmFsJyB8ICdzZXNzaW9ucyc+KCdjaGFubmVscycpO1xuICBjb25zdCBbc2VsZWN0ZWRQbGF0Zm9ybSwgc2V0U2VsZWN0ZWRQbGF0Zm9ybV0gPSB1c2VTdGF0ZTxQbGF0Zm9ybUlkPignd2VjaGF0Jyk7XG4gIGNvbnN0IFtzdGF0ZSwgc2V0U3RhdGVdID0gdXNlU3RhdGU8QXBpU3RhdGVQYXlsb2FkIHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IFtkcmFmdENoYW5uZWwsIHNldERyYWZ0Q2hhbm5lbF0gPSB1c2VTdGF0ZTxSZWNvcmQ8c3RyaW5nLCBhbnk+IHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IFtkcmFmdEdsb2JhbCwgc2V0RHJhZnRHbG9iYWxdID0gdXNlU3RhdGU8SW1Cb3RDb25maWdbJ2dsb2JhbCddIHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IFtsb2FkaW5nLCBzZXRMb2FkaW5nXSA9IHVzZVN0YXRlKHRydWUpO1xuICBjb25zdCBbc2F2aW5nLCBzZXRTYXZpbmddID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBbbm90aWNlLCBzZXROb3RpY2VdID0gdXNlU3RhdGU8c3RyaW5nIHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IFtlcnJvciwgc2V0RXJyb3JdID0gdXNlU3RhdGU8c3RyaW5nIHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IFt0ZXN0Q2hhdElkLCBzZXRUZXN0Q2hhdElkXSA9IHVzZVN0YXRlKCcnKTtcbiAgY29uc3QgW3Rlc3RUZXh0LCBzZXRUZXN0VGV4dF0gPSB1c2VTdGF0ZSgnXHVEODNEXHVEQzRCIFx1NEY2MFx1NTk3RFx1RkYwQ1x1OEZEOVx1NjYyRlx1Njc2NVx1ODFFQSBEZWVwU2VlayBIYXJuZXNzIChkc2gtaW1ib3QpIFx1NzY4NFx1NkQ0Qlx1OEJENVx1NkQ4OFx1NjA2Rlx1RkYwMScpO1xuICBjb25zdCBbdGVzdE1lZGlhS2luZCwgc2V0VGVzdE1lZGlhS2luZF0gPSB1c2VTdGF0ZTwnaW1hZ2UnIHwgJ3ZvaWNlJyB8ICdmaWxlJz4oJ2ltYWdlJyk7XG4gIGNvbnN0IFt0ZXN0TWVkaWFUYXJnZXQsIHNldFRlc3RNZWRpYVRhcmdldF0gPSB1c2VTdGF0ZSgnJyk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpbmplY3RTdHlsZXMoKTtcbiAgfSwgW10pO1xuXG4gIGNvbnN0IHJlZnJlc2ggPSB1c2VDYWxsYmFjayhhc3luYyAoc3luY0RyYWZ0cyA9IGZhbHNlKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsSG9zdDxBcGlTdGF0ZVBheWxvYWQ+KGNvbm5lY3Rpb24sICdzdGF0ZScsIHt9LCB7IHBhdGg6ICcvc3RhdGUnLCBtZXRob2Q6ICdHRVQnIH0pO1xuICAgICAgc2V0U3RhdGUoZGF0YSk7XG4gICAgICBpZiAoc3luY0RyYWZ0cykge1xuICAgICAgICBzZXREcmFmdEdsb2JhbCh7IC4uLmRhdGEuY29uZmlnLmdsb2JhbCB9KTtcbiAgICAgICAgc2V0RHJhZnRDaGFubmVsKHsgLi4uKGRhdGEuY29uZmlnLmNoYW5uZWxzW3NlbGVjdGVkUGxhdGZvcm1dIGFzIFJlY29yZDxzdHJpbmcsIGFueT4pIH0pO1xuICAgICAgfVxuICAgICAgc2V0RXJyb3IobnVsbCk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBzZXRFcnJvcihlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycikpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRMb2FkaW5nKGZhbHNlKTtcbiAgICB9XG4gIH0sIFtjb25uZWN0aW9uLCBzZWxlY3RlZFBsYXRmb3JtXSk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICB2b2lkIHJlZnJlc2godHJ1ZSk7XG4gICAgY29uc3QgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB7XG4gICAgICB2b2lkIHJlZnJlc2goZmFsc2UpO1xuICAgIH0sIDMwMDApO1xuICAgIHJldHVybiAoKSA9PiBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfSwgW3JlZnJlc2hdKTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmIChzdGF0ZSkge1xuICAgICAgc2V0RHJhZnRDaGFubmVsKHsgLi4uKHN0YXRlLmNvbmZpZy5jaGFubmVsc1tzZWxlY3RlZFBsYXRmb3JtXSBhcyBSZWNvcmQ8c3RyaW5nLCBhbnk+KSB9KTtcbiAgICAgIHNldE5vdGljZShudWxsKTtcbiAgICB9XG4gIH0sIFtzZWxlY3RlZFBsYXRmb3JtLCBzdGF0ZT8uY29uZmlnLmNoYW5uZWxzW3NlbGVjdGVkUGxhdGZvcm1dPy5tb2RlXSk7XG5cbiAgY29uc3Qgc2VsZWN0UGxhdGZvcm0gPSAocDogUGxhdGZvcm1JZCkgPT4ge1xuICAgIHNldFNlbGVjdGVkUGxhdGZvcm0ocCk7XG4gICAgaWYgKHN0YXRlKSB7XG4gICAgICBzZXREcmFmdENoYW5uZWwoeyAuLi4oc3RhdGUuY29uZmlnLmNoYW5uZWxzW3BdIGFzIFJlY29yZDxzdHJpbmcsIGFueT4pIH0pO1xuICAgIH1cbiAgICBzZXROb3RpY2UobnVsbCk7XG4gICAgc2V0RXJyb3IobnVsbCk7XG4gIH07XG5cbiAgY29uc3QgZGVzY3JpcHRvciA9IHVzZU1lbW8oXG4gICAgKCkgPT4gc3RhdGU/LmRlc2NyaXB0b3JzLmZpbmQoKGQpID0+IGQuaWQgPT09IHNlbGVjdGVkUGxhdGZvcm0pLFxuICAgIFtzdGF0ZSwgc2VsZWN0ZWRQbGF0Zm9ybV0sXG4gICk7XG4gIGNvbnN0IHN0YXR1cyA9IHN0YXRlPy5zdGF0dXNlc1tzZWxlY3RlZFBsYXRmb3JtXTtcblxuICBjb25zdCB1cGRhdGVGaWVsZCA9IChrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pID0+IHtcbiAgICBzZXREcmFmdENoYW5uZWwoKHByZXYpID0+IChwcmV2ID8geyAuLi5wcmV2LCBba2V5XTogdmFsdWUgfSA6IHByZXYpKTtcbiAgfTtcblxuICBjb25zdCBzYXZlQ2hhbm5lbCA9IGFzeW5jICgpID0+IHtcbiAgICBpZiAoIWRyYWZ0Q2hhbm5lbCkgcmV0dXJuO1xuICAgIHNldFNhdmluZyh0cnVlKTtcbiAgICBzZXRFcnJvcihudWxsKTtcbiAgICBzZXROb3RpY2UobnVsbCk7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0KFxuICAgICAgICBjb25uZWN0aW9uLFxuICAgICAgICAnY2hhbm5lbC51cGRhdGUnLFxuICAgICAgICB7IHBsYXRmb3JtOiBzZWxlY3RlZFBsYXRmb3JtLCBwYXRjaDogZHJhZnRDaGFubmVsIH0sXG4gICAgICAgIHsgcGF0aDogYC9jaGFubmVscy8ke3NlbGVjdGVkUGxhdGZvcm19YCwgbWV0aG9kOiAnUFVUJywgYm9keTogZHJhZnRDaGFubmVsIH0sXG4gICAgICApO1xuICAgICAgc2V0Tm90aWNlKGBcdTVERjJcdTRGRERcdTVCNTggJHtkZXNjcmlwdG9yPy5uYW1lWmggPz8gc2VsZWN0ZWRQbGF0Zm9ybX0gXHU5MTREXHU3RjZFXHU1RTc2XHU1NDBDXHU2QjY1XHU4RkQwXHU4ODRDXHU3MkI2XHU2MDAxXHUzMDAyYCk7XG4gICAgICBhd2FpdCByZWZyZXNoKHRydWUpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgc2V0RXJyb3IoZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0U2F2aW5nKGZhbHNlKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgdG9nZ2xlQ2hhbm5lbCA9IGFzeW5jIChzdGFydDogYm9vbGVhbikgPT4ge1xuICAgIHNldFNhdmluZyh0cnVlKTtcbiAgICBzZXRFcnJvcihudWxsKTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3QoXG4gICAgICAgIGNvbm5lY3Rpb24sXG4gICAgICAgIHN0YXJ0ID8gJ2NoYW5uZWwuc3RhcnQnIDogJ2NoYW5uZWwuc3RvcCcsXG4gICAgICAgIHsgcGxhdGZvcm06IHNlbGVjdGVkUGxhdGZvcm0gfSxcbiAgICAgICAgeyBwYXRoOiBgL2NoYW5uZWxzLyR7c2VsZWN0ZWRQbGF0Zm9ybX0vJHtzdGFydCA/ICdzdGFydCcgOiAnc3RvcCd9YCwgbWV0aG9kOiAnUE9TVCcgfSxcbiAgICAgICk7XG4gICAgICBhd2FpdCByZWZyZXNoKHRydWUpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgc2V0RXJyb3IoZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0U2F2aW5nKGZhbHNlKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgdHJpZ2dlclFyID0gYXN5bmMgKCkgPT4ge1xuICAgIHNldFNhdmluZyh0cnVlKTtcbiAgICBzZXRFcnJvcihudWxsKTtcbiAgICBzZXROb3RpY2UobnVsbCk7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHFyID0gYXdhaXQgY2FsbEhvc3Q8UXJMb2dpblN0YXRlPihcbiAgICAgICAgY29ubmVjdGlvbixcbiAgICAgICAgJ2NoYW5uZWwucXInLFxuICAgICAgICB7IHBsYXRmb3JtOiBzZWxlY3RlZFBsYXRmb3JtIH0sXG4gICAgICAgIHsgcGF0aDogYC9jaGFubmVscy8ke3NlbGVjdGVkUGxhdGZvcm19L3FyYCwgbWV0aG9kOiAnUE9TVCcgfSxcbiAgICAgICk7XG4gICAgICBzZXROb3RpY2UocXIubWVzc2FnZSB8fCAnXHU0RThDXHU3RUY0XHU3ODAxXHU1REYyXHU3NTFGXHU2MjEwXHVGRjBDXHU4QkY3XHU0RjdGXHU3NTI4XHU2MjRCXHU2NzNBXHU2MjZCXHU3ODAxXHU3ODZFXHU4QkE0XHUzMDAyJyk7XG4gICAgICBhd2FpdCByZWZyZXNoKGZhbHNlKTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHNldEVycm9yKGVyciBpbnN0YW5jZW9mIEVycm9yID8gZXJyLm1lc3NhZ2UgOiBTdHJpbmcoZXJyKSk7XG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIHNldFNhdmluZyhmYWxzZSk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IHNlbmRUZXN0ID0gYXN5bmMgKCkgPT4ge1xuICAgIGlmICghdGVzdENoYXRJZC50cmltKCkpIHtcbiAgICAgIHNldEVycm9yKCdcdThCRjdcdTUxNDhcdTU4NkJcdTUxOTlcdTZENEJcdThCRDVcdTc2RUVcdTY4MDcgQ2hhdCBJRCAvIFVzZXIgSUQnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc2V0U2F2aW5nKHRydWUpO1xuICAgIHNldEVycm9yKG51bGwpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBwYXlsb2FkID0geyBjaGF0SWQ6IHRlc3RDaGF0SWQudHJpbSgpLCB0ZXh0OiB0ZXN0VGV4dCB9O1xuICAgICAgYXdhaXQgY2FsbEhvc3QoXG4gICAgICAgIGNvbm5lY3Rpb24sXG4gICAgICAgICdjaGFubmVsLnRlc3QnLFxuICAgICAgICB7IHBsYXRmb3JtOiBzZWxlY3RlZFBsYXRmb3JtLCAuLi5wYXlsb2FkIH0sXG4gICAgICAgIHsgcGF0aDogYC9jaGFubmVscy8ke3NlbGVjdGVkUGxhdGZvcm19L3Rlc3RgLCBtZXRob2Q6ICdQT1NUJywgYm9keTogcGF5bG9hZCB9LFxuICAgICAgKTtcbiAgICAgIHNldE5vdGljZSgnXHU2RDRCXHU4QkQ1XHU2RDg4XHU2MDZGXHU1REYyXHU1M0QxXHU5MDAxXHUzMDAyJyk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBzZXRFcnJvcihlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycikpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRTYXZpbmcoZmFsc2UpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBzZW5kVGVzdE1lZGlhID0gYXN5bmMgKCkgPT4ge1xuICAgIGlmICghdGVzdENoYXRJZC50cmltKCkgfHwgIXRlc3RNZWRpYVRhcmdldC50cmltKCkpIHtcbiAgICAgIHNldEVycm9yKCdcdThCRjdcdTU4NkJcdTUxOTlcdTc2RUVcdTY4MDcgQ2hhdCBJRCBcdTU0OENcdTY3MkNcdTU3MzBcdTY1ODdcdTRFRjZcdThERUZcdTVGODRcdUZGMDhcdTYyMTYgVVJMXHVGRjA5Jyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHNldFNhdmluZyh0cnVlKTtcbiAgICBzZXRFcnJvcihudWxsKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gdGVzdE1lZGlhVGFyZ2V0LnRyaW0oKTtcbiAgICAgIGNvbnN0IGlzVXJsID0gL15odHRwcz86XFwvXFwvL2kudGVzdCh0YXJnZXQpO1xuICAgICAgY29uc3QgYm9keSA9IHtcbiAgICAgICAgY2hhdElkOiB0ZXN0Q2hhdElkLnRyaW0oKSxcbiAgICAgICAga2luZDogdGVzdE1lZGlhS2luZCxcbiAgICAgICAgLi4uKGlzVXJsID8geyB1cmw6IHRhcmdldCB9IDogeyBsb2NhbFBhdGg6IHRhcmdldCB9KSxcbiAgICAgICAgY2FwdGlvbjogdGVzdFRleHQudHJpbSgpIHx8IHVuZGVmaW5lZCxcbiAgICAgIH07XG4gICAgICBhd2FpdCBjYWxsSG9zdChcbiAgICAgICAgY29ubmVjdGlvbixcbiAgICAgICAgJ2NoYW5uZWwubWVkaWEnLFxuICAgICAgICB7IHBsYXRmb3JtOiBzZWxlY3RlZFBsYXRmb3JtLCAuLi5ib2R5IH0sXG4gICAgICAgIHsgcGF0aDogYC9jaGFubmVscy8ke3NlbGVjdGVkUGxhdGZvcm19L21lZGlhYCwgbWV0aG9kOiAnUE9TVCcsIGJvZHkgfSxcbiAgICAgICk7XG4gICAgICBzZXROb3RpY2UoYFx1NURGMlx1NTNEMVx1OTAwMSAke3Rlc3RNZWRpYUtpbmR9IFx1NTkxQVx1NUE5Mlx1NEY1M1x1NkQ0Qlx1OEJENVx1OTY0NFx1NEVGNlx1MzAwMmApO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgc2V0RXJyb3IoZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0U2F2aW5nKGZhbHNlKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3Qgc2F2ZUdsb2JhbCA9IGFzeW5jICgpID0+IHtcbiAgICBpZiAoIWRyYWZ0R2xvYmFsKSByZXR1cm47XG4gICAgc2V0U2F2aW5nKHRydWUpO1xuICAgIHNldEVycm9yKG51bGwpO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdChcbiAgICAgICAgY29ubmVjdGlvbixcbiAgICAgICAgJ2NvbmZpZy5nbG9iYWwudXBkYXRlJyxcbiAgICAgICAgZHJhZnRHbG9iYWwgYXMgdW5rbm93biBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPixcbiAgICAgICAgeyBwYXRoOiAnL2NvbmZpZy9nbG9iYWwnLCBtZXRob2Q6ICdQVVQnLCBib2R5OiBkcmFmdEdsb2JhbCB9LFxuICAgICAgKTtcbiAgICAgIHNldE5vdGljZSgnXHU1MTY4XHU1QzQwXHU4QkJFXHU3RjZFXHU1REYyXHU0RkREXHU1QjU4XHUzMDAyJyk7XG4gICAgICBhd2FpdCByZWZyZXNoKHRydWUpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgc2V0RXJyb3IoZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0U2F2aW5nKGZhbHNlKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgZGVjaWRlQXBwcm92YWwgPSBhc3luYyAoaWQ6IHN0cmluZywgZGVjaXNpb246ICdhcHByb3ZlZCcgfCAncmVqZWN0ZWQnKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0KFxuICAgICAgICBjb25uZWN0aW9uLFxuICAgICAgICAnYXBwcm92YWwuZGVjaWRlJyxcbiAgICAgICAgeyBpZCwgZGVjaXNpb24gfSxcbiAgICAgICAgeyBwYXRoOiBgL2FwcHJvdmFscy8ke2lkfS9kZWNpZGVgLCBtZXRob2Q6ICdQT1NUJywgYm9keTogeyBkZWNpc2lvbiB9IH0sXG4gICAgICApO1xuICAgICAgYXdhaXQgcmVmcmVzaChmYWxzZSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBzZXRFcnJvcihlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycikpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBkZWxldGVCaW5kaW5nID0gYXN5bmMgKHBsYXRmb3JtOiBQbGF0Zm9ybUlkLCBjaGF0SWQ6IHN0cmluZykgPT4ge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdChcbiAgICAgICAgY29ubmVjdGlvbixcbiAgICAgICAgJ2JpbmRpbmcuZGVsZXRlJyxcbiAgICAgICAgeyBwbGF0Zm9ybSwgY2hhdElkIH0sXG4gICAgICAgIHsgcGF0aDogYC9iaW5kaW5ncy8ke3BsYXRmb3JtfS8ke2VuY29kZVVSSUNvbXBvbmVudChjaGF0SWQpfWAsIG1ldGhvZDogJ0RFTEVURScgfSxcbiAgICAgICk7XG4gICAgICBhd2FpdCByZWZyZXNoKGZhbHNlKTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHNldEVycm9yKGVyciBpbnN0YW5jZW9mIEVycm9yID8gZXJyLm1lc3NhZ2UgOiBTdHJpbmcoZXJyKSk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IHJlbmRlclBsYXRmb3JtU3BlY2lmaWNGaWVsZHMgPSAoKSA9PiB7XG4gICAgaWYgKCFkcmFmdENoYW5uZWwpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IG1vZGUgPSBTdHJpbmcoZHJhZnRDaGFubmVsLm1vZGUgfHwgJycpO1xuXG4gICAgY29uc3QgdGV4dEZpZWxkID0gKGtleTogc3RyaW5nLCBsYWJlbDogc3RyaW5nLCBwbGFjZWhvbGRlciA9ICcnLCBzZWNyZXQgPSBmYWxzZSkgPT4gKFxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIiBrZXk9e2tleX0+XG4gICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+e2xhYmVsfTwvc3Bhbj5cbiAgICAgICAgPGlucHV0XG4gICAgICAgICAgY2xhc3NOYW1lPVwiaW1ib3QtaW5wdXRcIlxuICAgICAgICAgIHR5cGU9e3NlY3JldCA/ICdwYXNzd29yZCcgOiAndGV4dCd9XG4gICAgICAgICAgdmFsdWU9e1N0cmluZyhkcmFmdENoYW5uZWxba2V5XSA/PyAnJyl9XG4gICAgICAgICAgcGxhY2Vob2xkZXI9e3BsYWNlaG9sZGVyfVxuICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoa2V5LCBlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgIC8+XG4gICAgICA8L2Rpdj5cbiAgICApO1xuXG4gICAgc3dpdGNoIChzZWxlY3RlZFBsYXRmb3JtKSB7XG4gICAgICBjYXNlICd3ZWNoYXQnOlxuICAgICAgICByZXR1cm4gbW9kZSA9PT0gJ2lsaW5rJyA/IChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnaWxpbmtCYXNlVXJsJywgJ2lMaW5rIEFQSSBcdTU3MzBcdTU3NDAnLCAnaHR0cHM6Ly9pbGlua2FpLndlaXhpbi5xcS5jb20nKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2lsaW5rQ2RuQmFzZVVybCcsICdpTGluayBDRE4gXHU1QTkyXHU0RjUzXHU1NzMwXHU1NzQwJywgJ2h0dHBzOi8vbm92YWMyYy5jZG4ud2VpeGluLnFxLmNvbS9jMmMnKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2JvdFRva2VuJywgJ0JvdCBUb2tlbiAoXHU2MjZCXHU3ODAxXHU4MUVBXHU1MkE4XHU1ODZCXHU1MTY1KScsICdcdTYyNkJcdTc4MDFcdTc2N0JcdTVGNTVcdTU0MEVcdTgxRUFcdTUyQThcdTRGRERcdTVCNTgnLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2JvdEFjY291bnRJZCcsICdcdTdFRDFcdTVCOUFcdThEMjZcdTUzRjcgSUQnLCAnXHU4MUVBXHU1MkE4XHU4M0I3XHU1M0Q2Jyl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICkgOiAoXG4gICAgICAgICAgPD5cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FwcElkJywgJ1x1NTE2Q1x1NEYxN1x1NTNGNyAvIFx1NUJBMlx1NjcwRCBBcHBJRCcpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnYXBwU2VjcmV0JywgJ0FwcFNlY3JldCcsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ3dlYmhvb2tUb2tlbicsICdXZWJob29rIFRva2VuJywgJycsIHRydWUpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnZW5jb2RpbmdBZXNLZXknLCAnRW5jb2RpbmdBRVNLZXkgKFx1NTNFRlx1OTAwOSknLCAnNDMgXHU0RjREXHU1MkEwXHU1QkM2XHU1QkM2XHU5NEE1JywgdHJ1ZSl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ2ZlaXNodSc6XG4gICAgICAgIHJldHVybiAoXG4gICAgICAgICAgPD5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU2NzBEXHU1MkExXHU1MzNBXHU1N0RGPC9zcGFuPlxuICAgICAgICAgICAgICA8c2VsZWN0XG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1ib3Qtc2VsZWN0XCJcbiAgICAgICAgICAgICAgICB2YWx1ZT17U3RyaW5nKGRyYWZ0Q2hhbm5lbC5kb21haW4gfHwgJ2ZlaXNodScpfVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ2RvbWFpbicsIGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJmZWlzaHVcIj5cdTk4REVcdTRFNjZcdTRFMkRcdTU2RkQgKG9wZW4uZmVpc2h1LmNuKTwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJsYXJrXCI+TGFyayBcdTU2RkRcdTk2NDVcdTcyNDggKG9wZW4ubGFya3N1aXRlLmNvbSk8L29wdGlvbj5cbiAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FwcElkJywgJ0FwcCBJRCcsICdjbGlfLi4uJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdhcHBTZWNyZXQnLCAnQXBwIFNlY3JldCcsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIHttb2RlID09PSAnd2ViaG9vaycgJiYgdGV4dEZpZWxkKCd2ZXJpZmljYXRpb25Ub2tlbicsICdWZXJpZmljYXRpb24gVG9rZW4nLCAnJywgdHJ1ZSl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ3dlY29tJzpcbiAgICAgICAgcmV0dXJuIG1vZGUgPT09ICdhaWJvdF93cycgPyAoXG4gICAgICAgICAgPD5cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ3dzVXJsJywgJ1x1OTU3Rlx1OEZERVx1NjNBNVx1N0Y1MVx1NTE3MycsICd3c3M6Ly9vcGVud3Mud29yay53ZWl4aW4ucXEuY29tJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdib3RJZCcsICdcdTY2N0FcdTgwRkRcdTY3M0FcdTU2NjhcdTRFQkEgQm90IElEJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdib3RTZWNyZXQnLCAnXHU2NjdBXHU4MEZEXHU2NzNBXHU1NjY4XHU0RUJBIFNlY3JldCcsICcnLCB0cnVlKX1cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKSA6IChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnY29ycElkJywgJ1x1NEYwMVx1NEUxQSBDb3JwSUQnKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FnZW50SWQnLCAnXHU4MUVBXHU1RUZBXHU1RTk0XHU3NTI4IEFnZW50SUQnKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2NvcnBTZWNyZXQnLCAnXHU4MUVBXHU1RUZBXHU1RTk0XHU3NTI4IFNlY3JldCcsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2NhbGxiYWNrVG9rZW4nLCAnXHU1NkRFXHU4QzAzIFRva2VuJywgJycsIHRydWUpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnZW5jb2RpbmdBZXNLZXknLCAnRW5jb2RpbmdBRVNLZXknLCAnNDMgXHU0RjREXHU1QjU3XHU3QjI2JywgdHJ1ZSl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ2Rpbmd0YWxrJzpcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnY2xpZW50SWQnLCAnQ2xpZW50IElEIChBcHBLZXkpJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdjbGllbnRTZWNyZXQnLCAnQ2xpZW50IFNlY3JldCAoQXBwU2VjcmV0KScsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ3JvYm90Q29kZScsICdSb2JvdCBDb2RlIChcdTUzRUZcdTkwMDkpJywgJ1x1OUVEOFx1OEJBNFx1NTQwQyBDbGllbnQgSUQnKX1cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKTtcblxuICAgICAgY2FzZSAncXEnOlxuICAgICAgICByZXR1cm4gbW9kZSA9PT0gJ29mZmljaWFsJyA/IChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnYXBwSWQnLCAnUVEgQm90IEFwcElEJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdhcHBTZWNyZXQnLCAnUVEgQm90IEFwcFNlY3JldCcsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU2Qzk5XHU3QkIxXHU3M0FGXHU1ODgzPC9zcGFuPlxuICAgICAgICAgICAgICA8bGFiZWw+XG4gICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgY2hlY2tlZD17Qm9vbGVhbihkcmFmdENoYW5uZWwuc2FuZGJveCl9XG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZUZpZWxkKCdzYW5kYm94JywgZS50YXJnZXQuY2hlY2tlZCl9XG4gICAgICAgICAgICAgICAgLz57JyAnfVxuICAgICAgICAgICAgICAgIFx1NEY3Rlx1NzUyOFx1NkM5OVx1N0JCMVx1N0Y1MVx1NTE3MyAoc2FuZGJveC5hcGkuc2dyb3VwLnFxLmNvbSlcbiAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvPlxuICAgICAgICApIDogKFxuICAgICAgICAgIDw+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPk9uZUJvdCBXUyBcdTY1QjlcdTU0MTE8L3NwYW4+XG4gICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1zZWxlY3RcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXtTdHJpbmcoZHJhZnRDaGFubmVsLm9uZWJvdE1vZGUgfHwgJ2ZvcndhcmQnKX1cbiAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZUZpZWxkKCdvbmVib3RNb2RlJywgZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImZvcndhcmRcIj5cdTZCNjNcdTU0MTEgV1MgKERTSCBcdTRFM0JcdTUyQThcdThGREVcdTYzQTUgTmFwQ2F0IC8gTGFncmFuZ2UpPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cInJldmVyc2VcIj5cdTUzQ0RcdTU0MTEgV1MgKFx1NzZEMVx1NTQyQyAvYXBpL2ltYm90L29uZWJvdCk8L29wdGlvbj5cbiAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIHtkcmFmdENoYW5uZWwub25lYm90TW9kZSAhPT0gJ3JldmVyc2UnICYmXG4gICAgICAgICAgICAgIHRleHRGaWVsZCgnb25lYm90V3NVcmwnLCAnT25lQm90IFdTIFx1NTczMFx1NTc0MCcsICd3czovLzEyNy4wLjAuMTozMDAxJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdvbmVib3RUb2tlbicsICdBY2Nlc3MgVG9rZW4gKFx1NTNFRlx1OTAwOSknLCAnJywgdHJ1ZSl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ3RlbGVncmFtJzpcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnYm90VG9rZW4nLCAnQm90IFRva2VuJywgJzEyMzQ1NjpBQkMtREVGLi4uJywgdHJ1ZSl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdhcGlCYXNlVXJsJywgJ0JvdCBBUEkgXHU1NzMwXHU1NzQwJywgJ2h0dHBzOi8vYXBpLnRlbGVncmFtLm9yZycpfVxuICAgICAgICAgICAge21vZGUgPT09ICd3ZWJob29rJyAmJiB0ZXh0RmllbGQoJ3dlYmhvb2tTZWNyZXQnLCAnV2ViaG9vayBTZWNyZXQgVG9rZW4nLCAnJywgdHJ1ZSl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ3doYXRzYXBwJzpcbiAgICAgICAgcmV0dXJuIG1vZGUgPT09ICdjbG91ZF9hcGknID8gKFxuICAgICAgICAgIDw+XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdwaG9uZU51bWJlcklkJywgJ1Bob25lIE51bWJlciBJRCcpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnYWNjZXNzVG9rZW4nLCAnUGVybWFuZW50IEFjY2VzcyBUb2tlbicsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ3ZlcmlmeVRva2VuJywgJ1dlYmhvb2sgVmVyaWZ5IFRva2VuJywgJycsIHRydWUpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnYXBwU2VjcmV0JywgJ01ldGEgQXBwIFNlY3JldCAoXHU1M0VGXHU5MDA5XHU3QjdFXHU1NDBEXHU2ODIxXHU5QThDKScsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FwaVZlcnNpb24nLCAnR3JhcGggQVBJIFx1NzI0OFx1NjcyQycsICd2MjEuMCcpfVxuICAgICAgICAgIDwvPlxuICAgICAgICApIDogKFxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtaGludFwiPlxuICAgICAgICAgICAgXHU1OTFBXHU4QkJFXHU1OTA3XHU2MjZCXHU3ODAxXHU3NkY0XHU4RkRFXHU2QTIxXHU1RjBGXHU2NUUwXHU5NzAwIEFQSSBUb2tlblx1MzAwMlx1Nzg2RVx1NEZERFx1NURGMlx1NUI4OVx1ODhDNVx1NTNFRlx1OTAwOVx1NEY5RFx1OEQ1NiA8Y29kZT5Ad2hpc2tleXNvY2tldHMvYmFpbGV5czwvY29kZT4gXHU1NDBFXHU3MEI5XHU1MUZCXHU0RTBCXHU2NUI5XHUzMDBDXHU3NTFGXHU2MjEwXHU2MjZCXHU3ODAxXHU0RThDXHU3RUY0XHU3ODAxXHUzMDBEXHUzMDAyXG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ3NsYWNrJzpcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnYm90VG9rZW4nLCAnQm90IFVzZXIgT0F1dGggVG9rZW4nLCAneG94Yi0uLi4nLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FwcFRva2VuJywgJ0FwcC1MZXZlbCBUb2tlbiAoU29ja2V0IE1vZGUpJywgJ3hhcHAtLi4uJywgdHJ1ZSl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ2Rpc2NvcmQnOlxuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgIDw+XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdib3RUb2tlbicsICdCb3QgVG9rZW4nLCAnJywgdHJ1ZSl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdhcHBsaWNhdGlvbklkJywgJ0FwcGxpY2F0aW9uIElEIChcdTUzRUZcdTkwMDkpJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdpbnRlbnRzJywgJ0dhdGV3YXkgSW50ZW50cyBcdTRGNERcdTYzQTlcdTc4MDEnLCAnMzczNzcnKX1cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKTtcblxuICAgICAgY2FzZSAnbWF0cml4JzpcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnaG9tZXNlcnZlclVybCcsICdIb21lc2VydmVyIFVSTCcsICdodHRwczovL21hdHJpeC5vcmcnKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ3VzZXJJZCcsICdNYXRyaXggVXNlciBJRCcsICdAYm90Om1hdHJpeC5vcmcnKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FjY2Vzc1Rva2VuJywgJ0FjY2VzcyBUb2tlbicsICdzeXRfLi4uJywgdHJ1ZSl9XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1ODFFQVx1NTJBOFx1NTJBMFx1NTE2NVx1OTA4MFx1OEJGNzwvc3Bhbj5cbiAgICAgICAgICAgICAgPGxhYmVsPlxuICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e0Jvb2xlYW4oZHJhZnRDaGFubmVsLmF1dG9Kb2luKX1cbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ2F1dG9Kb2luJywgZS50YXJnZXQuY2hlY2tlZCl9XG4gICAgICAgICAgICAgICAgLz57JyAnfVxuICAgICAgICAgICAgICAgIFx1NjUzNlx1NTIzMFx1NjIzRlx1OTVGNFx1OTA4MFx1OEJGN1x1NjVGNlx1ODFFQVx1NTJBOFx1NTJBMFx1NTE2NVxuICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG4gICAgfVxuICB9O1xuXG4gIGlmIChsb2FkaW5nIHx8ICFzdGF0ZSkge1xuICAgIHJldHVybiAoXG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvb3RcIj5cbiAgICAgICAgPGRpdj5cdTZCNjNcdTU3MjhcdTUyQTBcdThGN0QgSU0gQm90IFx1OTE0RFx1N0Y2RVx1MjAyNjwvZGl2PlxuICAgICAgICB7ZXJyb3IgJiYgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1lcnJcIj57ZXJyb3J9PC9kaXY+fVxuICAgICAgPC9kaXY+XG4gICAgKTtcbiAgfVxuXG4gIGNvbnN0IGNuUGxhdGZvcm1zID0gc3RhdGUuZGVzY3JpcHRvcnMuZmlsdGVyKChkKSA9PiBkLnJlZ2lvbiA9PT0gJ2NuJyk7XG4gIGNvbnN0IGdsb2JhbFBsYXRmb3JtcyA9IHN0YXRlLmRlc2NyaXB0b3JzLmZpbHRlcigoZCkgPT4gZC5yZWdpb24gPT09ICdnbG9iYWwnKTtcblxuICBjb25zdCBjb250ZW50ID0gKFxuICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm9vdFwiPlxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1oZWFkZXJcIj5cbiAgICAgICAgPGRpdj5cbiAgICAgICAgICA8aDMgY2xhc3NOYW1lPVwiaW1ib3QtdGl0bGVcIj57emgudGl0bGV9PC9oMz5cbiAgICAgICAgICA8cCBjbGFzc05hbWU9XCJpbWJvdC1zdWJcIj57emguc3VidGl0bGV9PC9wPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC10YWJzXCI+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9e2BpbWJvdC10YWIgJHt0YWIgPT09ICdjaGFubmVscycgPyAnYWN0aXZlJyA6ICcnfWB9IG9uQ2xpY2s9eygpID0+IHNldFRhYignY2hhbm5lbHMnKX0+XG4gICAgICAgICAgICBcdTZFMjBcdTkwNTNcdTYzQTVcdTUxNjUgKDEwKVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPXtgaW1ib3QtdGFiICR7dGFiID09PSAnZ2xvYmFsJyA/ICdhY3RpdmUnIDogJyd9YH0gb25DbGljaz17KCkgPT4gc2V0VGFiKCdnbG9iYWwnKX0+XG4gICAgICAgICAgICBcdTUxNjhcdTVDNDBcdTRFMEVcdTVCODlcdTUxNjhcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT17YGltYm90LXRhYiAke3RhYiA9PT0gJ3Nlc3Npb25zJyA/ICdhY3RpdmUnIDogJyd9YH0gb25DbGljaz17KCkgPT4gc2V0VGFiKCdzZXNzaW9ucycpfT5cbiAgICAgICAgICAgIFx1NEYxQVx1OEJERFx1NEUwRVx1NUJBMVx1NjI3OSAoe3N0YXRlLmJpbmRpbmdzLmxlbmd0aH0gLyB7c3RhdGUuYXBwcm92YWxzLmxlbmd0aH0pXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIHtlcnJvciAmJiA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWVyclwiPlx1MjZBMFx1RkUwRiB7ZXJyb3J9PC9kaXY+fVxuICAgICAge25vdGljZSAmJiA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWhpbnRcIj5cdTI3MDUge25vdGljZX08L2Rpdj59XG5cbiAgICAgIHt0YWIgPT09ICdjaGFubmVscycgJiYgZHJhZnRDaGFubmVsICYmIGRlc2NyaXB0b3IgJiYgc3RhdHVzICYmIChcbiAgICAgICAgPGRpdiBjbGFzc05hbWU9e2BpbWJvdC1sYXlvdXQgJHtmdWxsUGFnZSA/ICcnIDogJ2NvbXBhY3QnfWB9PlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtbGlzdFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1ncm91cC1sYWJlbFwiPlx1NTZGRFx1NTE4NVx1NEUzQlx1NkQ0MSBJTTwvZGl2PlxuICAgICAgICAgICAge2NuUGxhdGZvcm1zLm1hcCgocCkgPT4ge1xuICAgICAgICAgICAgICBjb25zdCBzdCA9IHN0YXRlLnN0YXR1c2VzW3AuaWRdO1xuICAgICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgIGtleT17cC5pZH1cbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YGltYm90LWl0ZW0gJHtzZWxlY3RlZFBsYXRmb3JtID09PSBwLmlkID8gJ2FjdGl2ZScgOiAnJ31gfVxuICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gc2VsZWN0UGxhdGZvcm0ocC5pZCl9XG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPHNwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT17YGltYm90LWRvdCAke3N0LnN0YXRlfWB9IC8+XG4gICAgICAgICAgICAgICAgICAgIHtwLm5hbWVaaH1cbiAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWJhZGdlXCI+e1NUQVRFX0xBQkVMU1tzdC5zdGF0ZV0gPz8gc3Quc3RhdGV9PC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgfSl9XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWdyb3VwLWxhYmVsXCI+XHU1NkZEXHU5NjQ1ICYgXHU4MUVBXHU1RUZBIElNPC9kaXY+XG4gICAgICAgICAgICB7Z2xvYmFsUGxhdGZvcm1zLm1hcCgocCkgPT4ge1xuICAgICAgICAgICAgICBjb25zdCBzdCA9IHN0YXRlLnN0YXR1c2VzW3AuaWRdO1xuICAgICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgIGtleT17cC5pZH1cbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YGltYm90LWl0ZW0gJHtzZWxlY3RlZFBsYXRmb3JtID09PSBwLmlkID8gJ2FjdGl2ZScgOiAnJ31gfVxuICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gc2VsZWN0UGxhdGZvcm0ocC5pZCl9XG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPHNwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT17YGltYm90LWRvdCAke3N0LnN0YXRlfWB9IC8+XG4gICAgICAgICAgICAgICAgICAgIHtwLm5hbWVaaH1cbiAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWJhZGdlXCI+e1NUQVRFX0xBQkVMU1tzdC5zdGF0ZV0gPz8gc3Quc3RhdGV9PC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgfSl9XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWNhcmRcIj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBqdXN0aWZ5Q29udGVudDogJ3NwYWNlLWJldHdlZW4nLCBhbGlnbkl0ZW1zOiAnY2VudGVyJyB9fT5cbiAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICA8c3Ryb25nPntkZXNjcmlwdG9yLm5hbWVaaH08L3N0cm9uZz57JyAnfVxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWJhZGdlXCI+e1NUQVRFX0xBQkVMU1tzdGF0dXMuc3RhdGVdID8/IHN0YXR1cy5zdGF0ZX08L3NwYW4+XG4gICAgICAgICAgICAgICAge3N0YXR1cy5ib3ROYW1lICYmIDxzcGFuIHN0eWxlPXt7IG1hcmdpbkxlZnQ6IDgsIG9wYWNpdHk6IDAuNyB9fT57c3RhdHVzLmJvdE5hbWV9PC9zcGFuPn1cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IGZvbnRTaXplOiAxMSwgb3BhY2l0eTogMC43IH19PlxuICAgICAgICAgICAgICAgICAgXHU2NTM2IHtzdGF0dXMubWVzc2FnZXNJbn0gLyBcdTUzRDEge3N0YXR1cy5tZXNzYWdlc091dH1cbiAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAge3N0YXR1cy5lbmFibGVkID8gKFxuICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJpbWJvdC1idG5cIiBkaXNhYmxlZD17c2F2aW5nfSBvbkNsaWNrPXsoKSA9PiB0b2dnbGVDaGFubmVsKGZhbHNlKX0+XG4gICAgICAgICAgICAgICAgICAgIFx1NTA1Q1x1NkI2MlxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgKSA6IChcbiAgICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiaW1ib3QtYnRuIHByaW1hcnlcIiBkaXNhYmxlZD17c2F2aW5nfSBvbkNsaWNrPXsoKSA9PiB0b2dnbGVDaGFubmVsKHRydWUpfT5cbiAgICAgICAgICAgICAgICAgICAgXHU1NDJGXHU1MkE4XG4gICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWhpbnRcIj57ZGVzY3JpcHRvci5kb2NzSGludFpofTwvZGl2PlxuICAgICAgICAgICAge3N0YXR1cy5sYXN0RXJyb3IgJiYgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1lcnJcIj5cdTY3MDBcdThGRDFcdTk1MTlcdThCRUZcdUZGMUF7c3RhdHVzLmxhc3RFcnJvcn08L2Rpdj59XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU1NDJGXHU3NTI4XHU2RTIwXHU5MDUzPC9zcGFuPlxuICAgICAgICAgICAgICA8bGFiZWw+XG4gICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgY2hlY2tlZD17Qm9vbGVhbihkcmFmdENoYW5uZWwuZW5hYmxlZCl9XG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZUZpZWxkKCdlbmFibGVkJywgZS50YXJnZXQuY2hlY2tlZCl9XG4gICAgICAgICAgICAgICAgLz57JyAnfVxuICAgICAgICAgICAgICAgIFx1NTQyRlx1NTJBOCBEU0ggXHU2NUY2XHU4MUVBXHU1MkE4XHU4RkRFXHU2M0E1XHU4QkU1XHU2RTIwXHU5MDUzXG4gICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTYzQTVcdTUxNjVcdTUzNEZcdThCQUVcdTZBMjFcdTVGMEY8L3NwYW4+XG4gICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1zZWxlY3RcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXtTdHJpbmcoZHJhZnRDaGFubmVsLm1vZGUpfVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ21vZGUnLCBlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICB7ZGVzY3JpcHRvci5tb2Rlcy5tYXAoKG0pID0+IChcbiAgICAgICAgICAgICAgICAgIDxvcHRpb24ga2V5PXttLnZhbHVlfSB2YWx1ZT17bS52YWx1ZX0+XG4gICAgICAgICAgICAgICAgICAgIHttLmxhYmVsWmh9XG4gICAgICAgICAgICAgICAgICA8L29wdGlvbj5cbiAgICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAge2Rlc2NyaXB0b3Iud2ViaG9va1BhdGggJiYgKFxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+V2ViaG9vayAvIFdTIFx1OERFRlx1NUY4NDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LWlucHV0XCJcbiAgICAgICAgICAgICAgICAgIHJlYWRPbmx5XG4gICAgICAgICAgICAgICAgICB2YWx1ZT17YCR7dHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgPyB3aW5kb3cubG9jYXRpb24ub3JpZ2luIDogJyd9JHtkZXNjcmlwdG9yLndlYmhvb2tQYXRofWB9XG4gICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApfVxuXG4gICAgICAgICAgICB7cmVuZGVyUGxhdGZvcm1TcGVjaWZpY0ZpZWxkcygpfVxuXG4gICAgICAgICAgICB7ZGVzY3JpcHRvci5zdXBwb3J0c1FyICYmXG4gICAgICAgICAgICAgICgoc2VsZWN0ZWRQbGF0Zm9ybSA9PT0gJ3dlY2hhdCcgJiYgZHJhZnRDaGFubmVsLm1vZGUgPT09ICdpbGluaycpIHx8XG4gICAgICAgICAgICAgICAgKHNlbGVjdGVkUGxhdGZvcm0gPT09ICd3aGF0c2FwcCcgJiYgZHJhZnRDaGFubmVsLm1vZGUgPT09ICdiYWlsZXlzJykpICYmIChcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXFyLWJveFwiPlxuICAgICAgICAgICAgICAgICAge3N0YXR1cy5xcj8ucXJEYXRhVXJsID8gKFxuICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzTmFtZT1cImltYm90LXFyLWltZ1wiIHNyYz17c3RhdHVzLnFyLnFyRGF0YVVybH0gYWx0PVwiTG9naW4gUVIgQ29kZVwiIC8+XG4gICAgICAgICAgICAgICAgICApIDogbnVsbH1cbiAgICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiA4IH19PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2PntzdGF0dXMucXI/Lm1lc3NhZ2UgfHwgJ1x1NzBCOVx1NTFGQlx1NEUwQlx1NjVCOVx1NjMwOVx1OTRBRVx1NzUxRlx1NjIxMFx1NjI2Qlx1NzgwMVx1NzY3Qlx1NUY1NVx1NEU4Q1x1N0VGNFx1NzgwMSd9PC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJpbWJvdC1idG4gcHJpbWFyeVwiIGRpc2FibGVkPXtzYXZpbmd9IG9uQ2xpY2s9e3RyaWdnZXJRcn0+XG4gICAgICAgICAgICAgICAgICAgICAgICBcdTc1MUZcdTYyMTAgLyBcdTUyMzdcdTY1QjBcdTYyNkJcdTc4MDFcdTRFOENcdTdFRjRcdTc4MDFcbiAgICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgKX1cblxuICAgICAgICAgICAgPGhyIHN0eWxlPXt7IGJvcmRlcjogMCwgYm9yZGVyVG9wOiAnMXB4IHNvbGlkIHJnYmEoMTI4LDEyOCwxMjgsMC4yKScsIHdpZHRoOiAnMTAwJScgfX0gLz5cblxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTc5QzFcdTgwNEFcdTY3NDNcdTk2NTBcdTdCNTZcdTc1NjU8L3NwYW4+XG4gICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1zZWxlY3RcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXtTdHJpbmcoZHJhZnRDaGFubmVsLmRtUG9saWN5KX1cbiAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZUZpZWxkKCdkbVBvbGljeScsIGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJvcGVuXCI+XHU1RjAwXHU2NTNFIChcdTUxNDFcdThCQjhcdTYyNDBcdTY3MDlcdTc5QzFcdTgwNEFcdTc1MjhcdTYyMzcpPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImFsbG93bGlzdFwiPlx1NzY3RFx1NTQwRFx1NTM1NSAoXHU0RUM1XHU1MTQxXHU4QkI4XHU0RTBCXHU2NUI5XHU3NTI4XHU2MjM3IElEKTwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJkaXNhYmxlZFwiPlx1Nzk4MVx1NzUyOFx1NzlDMVx1ODA0QTwvb3B0aW9uPlxuICAgICAgICAgICAgICA8L3NlbGVjdD5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1N0ZBNFx1ODA0QVx1ODlFNlx1NTNEMVx1N0I1Nlx1NzU2NTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNlbGVjdFxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LXNlbGVjdFwiXG4gICAgICAgICAgICAgICAgdmFsdWU9e1N0cmluZyhkcmFmdENoYW5uZWwuZ3JvdXBQb2xpY3kpfVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ2dyb3VwUG9saWN5JywgZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cIm1lbnRpb25cIj5cdTRFQzUgQFx1NjczQVx1NTY2OFx1NEVCQSBcdTYyMTZcdTY1OUNcdTY3NjBcdTYzMDdcdTRFRTRcdTg5RTZcdTUzRDE8L29wdGlvbj5cbiAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwib3BlblwiPlx1NTRDRFx1NUU5NFx1NjI0MFx1NjcwOVx1N0ZBNFx1NkQ4OFx1NjA2Rjwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJhbGxvd2xpc3RcIj5cdTRFQzVcdTc2N0RcdTU0MERcdTUzNTVcdTdGQTRcdTgwNEE8L29wdGlvbj5cbiAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiZGlzYWJsZWRcIj5cdTc5ODFcdTc1MjhcdTdGQTRcdTgwNEE8L29wdGlvbj5cbiAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTc1MjhcdTYyMzdcdTc2N0RcdTU0MERcdTUzNTUgKFx1OTAxN1x1NTNGN1x1NTIwNlx1OTY5NCk8L3NwYW4+XG4gICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LWlucHV0XCJcbiAgICAgICAgICAgICAgICB2YWx1ZT17KGRyYWZ0Q2hhbm5lbC5hbGxvd1VzZXJzIHx8IFtdKS5qb2luKCcsICcpfVxuICAgICAgICAgICAgICAgIHBsYWNlaG9sZGVyPVwidXNlcl9pZF8xLCB1c2VyX2lkXzJcIlxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT5cbiAgICAgICAgICAgICAgICAgIHVwZGF0ZUZpZWxkKFxuICAgICAgICAgICAgICAgICAgICAnYWxsb3dVc2VycycsXG4gICAgICAgICAgICAgICAgICAgIGUudGFyZ2V0LnZhbHVlXG4gICAgICAgICAgICAgICAgICAgICAgLnNwbGl0KCcsJylcbiAgICAgICAgICAgICAgICAgICAgICAubWFwKChzKSA9PiBzLnRyaW0oKSlcbiAgICAgICAgICAgICAgICAgICAgICAuZmlsdGVyKEJvb2xlYW4pLFxuICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1N0ZBNFx1ODA0QVx1NzY3RFx1NTQwRFx1NTM1NSAoXHU5MDE3XHU1M0Y3XHU1MjA2XHU5Njk0KTwvc3Bhbj5cbiAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1ib3QtaW5wdXRcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXsoZHJhZnRDaGFubmVsLmFsbG93R3JvdXBzIHx8IFtdKS5qb2luKCcsICcpfVxuICAgICAgICAgICAgICAgIHBsYWNlaG9sZGVyPVwiZ3JvdXBfaWRfMSwgZ3JvdXBfaWRfMlwiXG4gICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PlxuICAgICAgICAgICAgICAgICAgdXBkYXRlRmllbGQoXG4gICAgICAgICAgICAgICAgICAgICdhbGxvd0dyb3VwcycsXG4gICAgICAgICAgICAgICAgICAgIGUudGFyZ2V0LnZhbHVlXG4gICAgICAgICAgICAgICAgICAgICAgLnNwbGl0KCcsJylcbiAgICAgICAgICAgICAgICAgICAgICAubWFwKChzKSA9PiBzLnRyaW0oKSlcbiAgICAgICAgICAgICAgICAgICAgICAuZmlsdGVyKEJvb2xlYW4pLFxuICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1N0VEMVx1NUI5QVx1NURFNVx1NEY1Q1x1NTMzQTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNlbGVjdFxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LXNlbGVjdFwiXG4gICAgICAgICAgICAgICAgdmFsdWU9e1N0cmluZyhkcmFmdENoYW5uZWwuZGVmYXVsdFdvcmtzcGFjZSB8fCAnJyl9XG4gICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVGaWVsZCgnZGVmYXVsdFdvcmtzcGFjZScsIGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJcIj5cdThEREZcdTk2OEZcdTUxNjhcdTVDNDBcdTlFRDhcdThCQTRcdTVERTVcdTRGNUNcdTUzM0E8L29wdGlvbj5cbiAgICAgICAgICAgICAgICB7c3RhdGUud29ya3NwYWNlcy5tYXAoKHdzKSA9PiAoXG4gICAgICAgICAgICAgICAgICA8b3B0aW9uIGtleT17d3MuaWR9IHZhbHVlPXt3cy5wYXRofT5cbiAgICAgICAgICAgICAgICAgICAge3dzLnRpdGxlID8gYCR7d3MudGl0bGV9ICgke3dzLnBhdGh9KWAgOiB3cy5wYXRofVxuICAgICAgICAgICAgICAgICAgPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU4RjkzXHU1MUZBXHU0RTBFXHU2RDQxXHU1RjBGXHU5MDA5XHU5ODc5PC9zcGFuPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWFjdGlvbnNcIj5cbiAgICAgICAgICAgICAgICA8bGFiZWw+XG4gICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17Qm9vbGVhbihkcmFmdENoYW5uZWwuc3RyZWFtaW5nKX1cbiAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVGaWVsZCgnc3RyZWFtaW5nJywgZS50YXJnZXQuY2hlY2tlZCl9XG4gICAgICAgICAgICAgICAgICAvPnsnICd9XG4gICAgICAgICAgICAgICAgICBcdTZENDFcdTVGMEZcdTU2REVcdTU5MERcbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICAgIDxsYWJlbD5cbiAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXtCb29sZWFuKGRyYWZ0Q2hhbm5lbC5zaG93VG9vbENhbGxzKX1cbiAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVGaWVsZCgnc2hvd1Rvb2xDYWxscycsIGUudGFyZ2V0LmNoZWNrZWQpfVxuICAgICAgICAgICAgICAgICAgLz57JyAnfVxuICAgICAgICAgICAgICAgICAgXHU2NjNFXHU3OTNBXHU1REU1XHU1MTc3XHU4QzAzXHU3NTI4XG4gICAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgICA8bGFiZWw+XG4gICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17Qm9vbGVhbihkcmFmdENoYW5uZWwuc2hvd1JlYXNvbmluZyl9XG4gICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ3Nob3dSZWFzb25pbmcnLCBlLnRhcmdldC5jaGVja2VkKX1cbiAgICAgICAgICAgICAgICAgIC8+eycgJ31cbiAgICAgICAgICAgICAgICAgIFx1NjYzRVx1NzkzQVx1NjAxRFx1ODAwM1x1OEZDN1x1N0EwQlxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cImltYm90LWJ0biBwcmltYXJ5XCIgZGlzYWJsZWQ9e3NhdmluZ30gb25DbGljaz17c2F2ZUNoYW5uZWx9PlxuICAgICAgICAgICAgICAgIFx1NEZERFx1NUI1OFx1NUU3Nlx1NUU5NFx1NzUyOFx1OTE0RFx1N0Y2RVxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8aHIgc3R5bGU9e3sgYm9yZGVyOiAwLCBib3JkZXJUb3A6ICcxcHggc29saWQgcmdiYSgxMjgsMTI4LDEyOCwwLjIpJywgd2lkdGg6ICcxMDAlJyB9fSAvPlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1NTNEMVx1OTAwMVx1NkQ0Qlx1OEJENVx1NkQ4OFx1NjA2Rjwvc3Bhbj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1hY3Rpb25zXCI+XG4gICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1pbnB1dFwiXG4gICAgICAgICAgICAgICAgICBzdHlsZT17eyBtYXhXaWR0aDogMjAwIH19XG4gICAgICAgICAgICAgICAgICBwbGFjZWhvbGRlcj1cIlx1NzZFRVx1NjgwNyBDaGF0IElEIC8gVXNlciBJRFwiXG4gICAgICAgICAgICAgICAgICB2YWx1ZT17dGVzdENoYXRJZH1cbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0VGVzdENoYXRJZChlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LWlucHV0XCJcbiAgICAgICAgICAgICAgICAgIHN0eWxlPXt7IGZsZXg6IDEsIG1pbldpZHRoOiAxNjAgfX1cbiAgICAgICAgICAgICAgICAgIHZhbHVlPXt0ZXN0VGV4dH1cbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0VGVzdFRleHQoZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJpbWJvdC1idG5cIiBkaXNhYmxlZD17c2F2aW5nfSBvbkNsaWNrPXtzZW5kVGVzdH0+XG4gICAgICAgICAgICAgICAgICBcdTUzRDFcdTkwMDFcdTY1ODdcdTY3MkNcbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTUzRDFcdTkwMDFcdTU5MUFcdTVBOTJcdTRGNTNcdTZENEJcdThCRDU8L3NwYW4+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LXNlbGVjdFwiXG4gICAgICAgICAgICAgICAgICBzdHlsZT17eyBtYXhXaWR0aDogMTEwIH19XG4gICAgICAgICAgICAgICAgICB2YWx1ZT17dGVzdE1lZGlhS2luZH1cbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0VGVzdE1lZGlhS2luZChlLnRhcmdldC52YWx1ZSBhcyAnaW1hZ2UnIHwgJ3ZvaWNlJyB8ICdmaWxlJyl9XG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImltYWdlXCI+XHU1NkZFXHU3MjQ3PC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwidm9pY2VcIj5cdThCRURcdTk3RjM8L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJmaWxlXCI+XHU2NTg3XHU0RUY2PC9vcHRpb24+XG4gICAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1pbnB1dFwiXG4gICAgICAgICAgICAgICAgICBzdHlsZT17eyBmbGV4OiAxLCBtaW5XaWR0aDogMTgwIH19XG4gICAgICAgICAgICAgICAgICBwbGFjZWhvbGRlcj1cIlx1NjcyQ1x1NTczMFx1N0VERFx1NUJGOVx1OERFRlx1NUY4NFx1NjIxNlx1NTZGRVx1NzI0Ny9cdTY1ODdcdTRFRjYgVVJMXCJcbiAgICAgICAgICAgICAgICAgIHZhbHVlPXt0ZXN0TWVkaWFUYXJnZXR9XG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldFRlc3RNZWRpYVRhcmdldChlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cImltYm90LWJ0blwiIGRpc2FibGVkPXtzYXZpbmd9IG9uQ2xpY2s9e3NlbmRUZXN0TWVkaWF9PlxuICAgICAgICAgICAgICAgICAgXHU1M0QxXHU5MDAxXHU5NjQ0XHU0RUY2XG4gICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgKX1cblxuICAgICAge3RhYiA9PT0gJ2dsb2JhbCcgJiYgZHJhZnRHbG9iYWwgJiYgKFxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTUxNjhcdTVDNDBcdTlFRDhcdThCQTRcdTVERTVcdTRGNUNcdTUzM0E8L3NwYW4+XG4gICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1ib3QtaW5wdXRcIlxuICAgICAgICAgICAgICB2YWx1ZT17ZHJhZnRHbG9iYWwuZGVmYXVsdFdvcmtzcGFjZX1cbiAgICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCJcdTc1NTlcdTdBN0FcdTUyMTlcdTgxRUFcdTUyQThcdTRGN0ZcdTc1MjggRFNIIFx1N0IyQ1x1NEUwMFx1NEUyQVx1NURFNVx1NEY1Q1x1NTMzQVwiXG4gICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0RHJhZnRHbG9iYWwoeyAuLi5kcmFmdEdsb2JhbCwgZGVmYXVsdFdvcmtzcGFjZTogZS50YXJnZXQudmFsdWUgfSl9XG4gICAgICAgICAgICAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1NTE2OFx1NUM0MFx1OUVEOFx1OEJBNCBBZ2VudCBcdTk4ODRcdThCQkU8L3NwYW4+XG4gICAgICAgICAgICA8c2VsZWN0XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LXNlbGVjdFwiXG4gICAgICAgICAgICAgIHZhbHVlPXtkcmFmdEdsb2JhbC5kZWZhdWx0UHJlc2V0fVxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldERyYWZ0R2xvYmFsKHsgLi4uZHJhZnRHbG9iYWwsIGRlZmF1bHRQcmVzZXQ6IGUudGFyZ2V0LnZhbHVlIH0pfVxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiXCI+XHU4RERGXHU5NjhGIERTSCBcdTlFRDhcdThCQTRcdTk4ODRcdThCQkU8L29wdGlvbj5cbiAgICAgICAgICAgICAge3N0YXRlLnByZXNldHMubWFwKChwKSA9PiAoXG4gICAgICAgICAgICAgICAgPG9wdGlvbiBrZXk9e3AuaWR9IHZhbHVlPXtwLmlkfT5cbiAgICAgICAgICAgICAgICAgIHtwLm5hbWUgPyBgJHtwLm5hbWV9ICgke3AuaWR9KWAgOiBwLmlkfVxuICAgICAgICAgICAgICAgIDwvb3B0aW9uPlxuICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPklNIFx1OEZEQ1x1N0EwQlx1NURFNVx1NTE3N1x1NUJBMVx1NjI3OTwvc3Bhbj5cbiAgICAgICAgICAgIDxsYWJlbD5cbiAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICBjaGVja2VkPXtkcmFmdEdsb2JhbC5yZW1vdGVBcHByb3ZhbEVuYWJsZWR9XG4gICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiBzZXREcmFmdEdsb2JhbCh7IC4uLmRyYWZ0R2xvYmFsLCByZW1vdGVBcHByb3ZhbEVuYWJsZWQ6IGUudGFyZ2V0LmNoZWNrZWQgfSl9XG4gICAgICAgICAgICAgIC8+eycgJ31cbiAgICAgICAgICAgICAgXHU2MkU2XHU2MjJBXHU2NTRGXHU2MTFGXHU1REU1XHU1MTc3XHU2MjY3XHU4ODRDXHU1RTc2XHU5MDFBXHU4RkM3IElNIFx1NjMwOVx1OTRBRVx1NjIxNiAvYXBwcm92ZSBcdThGRENcdTdBMEJcdTVCQTFcdTYyNzlcbiAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU1QkExXHU2Mjc5XHU4RDg1XHU2NUY2XHU2NUY2XHU5NUY0IChcdTc5RDIpPC9zcGFuPlxuICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LWlucHV0XCJcbiAgICAgICAgICAgICAgdHlwZT1cIm51bWJlclwiXG4gICAgICAgICAgICAgIG1pbj17MTV9XG4gICAgICAgICAgICAgIG1heD17NjAwfVxuICAgICAgICAgICAgICB2YWx1ZT17ZHJhZnRHbG9iYWwuYXBwcm92YWxUaW1lb3V0U2VjfVxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldERyYWZ0R2xvYmFsKHsgLi4uZHJhZnRHbG9iYWwsIGFwcHJvdmFsVGltZW91dFNlYzogTnVtYmVyKGUudGFyZ2V0LnZhbHVlKSB8fCAxMjAgfSl9XG4gICAgICAgICAgICAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1NTM1NVx1Njc2MVx1NkQ4OFx1NjA2Rlx1NTIwNlx1NkJCNVx1NEUwQVx1OTY1MDwvc3Bhbj5cbiAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1pbnB1dFwiXG4gICAgICAgICAgICAgIHR5cGU9XCJudW1iZXJcIlxuICAgICAgICAgICAgICBtaW49ezUwMH1cbiAgICAgICAgICAgICAgbWF4PXsxMDAwMH1cbiAgICAgICAgICAgICAgdmFsdWU9e2RyYWZ0R2xvYmFsLm1heENodW5rQ2hhcnN9XG4gICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0RHJhZnRHbG9iYWwoeyAuLi5kcmFmdEdsb2JhbCwgbWF4Q2h1bmtDaGFyczogTnVtYmVyKGUudGFyZ2V0LnZhbHVlKSB8fCAzNTAwIH0pfVxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWFjdGlvbnNcIj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiaW1ib3QtYnRuIHByaW1hcnlcIiBkaXNhYmxlZD17c2F2aW5nfSBvbkNsaWNrPXtzYXZlR2xvYmFsfT5cbiAgICAgICAgICAgICAgXHU0RkREXHU1QjU4XHU1MTY4XHU1QzQwXHU4QkJFXHU3RjZFXG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuXG4gICAgICB7dGFiID09PSAnc2Vzc2lvbnMnICYmIChcbiAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGZsZXhEaXJlY3Rpb246ICdjb2x1bW4nLCBnYXA6IDE0IH19PlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtY2FyZFwiPlxuICAgICAgICAgICAgPHN0cm9uZz5cdTVGODVcdTU5MDRcdTc0MDZcdTc2ODRcdTVERTVcdTUxNzdcdTVCQTFcdTYyNzkgKHtzdGF0ZS5hcHByb3ZhbHMubGVuZ3RofSk8L3N0cm9uZz5cbiAgICAgICAgICAgIHtzdGF0ZS5hcHByb3ZhbHMubGVuZ3RoID09PSAwID8gKFxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IG9wYWNpdHk6IDAuNjUgfX0+XHU1RjUzXHU1MjREXHU2Q0ExXHU2NzA5XHU1Rjg1XHU1OTA0XHU3NDA2XHU3Njg0XHU1REU1XHU1MTc3XHU2MjY3XHU4ODRDXHU1QkExXHU2Mjc5XHU4QkY3XHU2QzQyXHUzMDAyPC9kaXY+XG4gICAgICAgICAgICApIDogKFxuICAgICAgICAgICAgICBzdGF0ZS5hcHByb3ZhbHMubWFwKChhKSA9PiAoXG4gICAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgICAga2V5PXthLmlkfVxuICAgICAgICAgICAgICAgICAgc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogJ2ZsZXgnLFxuICAgICAgICAgICAgICAgICAgICBqdXN0aWZ5Q29udGVudDogJ3NwYWNlLWJldHdlZW4nLFxuICAgICAgICAgICAgICAgICAgICBhbGlnbkl0ZW1zOiAnY2VudGVyJyxcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogJzhweCAxMHB4JyxcbiAgICAgICAgICAgICAgICAgICAgYm9yZGVyUmFkaXVzOiA2LFxuICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kOiAncmdiYSgyNDUsMTU4LDExLDAuMSknLFxuICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgICAgICA8c3Ryb25nPiN7YS5pZH08L3N0cm9uZz4gW3thLnBsYXRmb3JtfV0gXHU1REU1XHU1MTc3IDxjb2RlPnthLnRvb2xOYW1lfTwvY29kZT5cbiAgICAgICAgICAgICAgICAgICAge2EucmVhc29uID8gYCBcdTIwMTQgJHthLnJlYXNvbn1gIDogJyd9XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cImltYm90LWJ0biBwcmltYXJ5XCIgb25DbGljaz17KCkgPT4gZGVjaWRlQXBwcm92YWwoYS5pZCwgJ2FwcHJvdmVkJyl9PlxuICAgICAgICAgICAgICAgICAgICAgIFx1NjI3OVx1NTFDNlxuICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJpbWJvdC1idG4gZGFuZ2VyXCIgb25DbGljaz17KCkgPT4gZGVjaWRlQXBwcm92YWwoYS5pZCwgJ3JlamVjdGVkJyl9PlxuICAgICAgICAgICAgICAgICAgICAgIFx1NjJEMlx1N0VERFxuICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICApKVxuICAgICAgICAgICAgKX1cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtY2FyZFwiPlxuICAgICAgICAgICAgPHN0cm9uZz5cdTZEM0JcdThEQzNcdTRGMUFcdThCRERcdTdFRDFcdTVCOUEgKHtzdGF0ZS5iaW5kaW5ncy5sZW5ndGh9KTwvc3Ryb25nPlxuICAgICAgICAgICAge3N0YXRlLmJpbmRpbmdzLmxlbmd0aCA9PT0gMCA/IChcbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBvcGFjaXR5OiAwLjY1IH19Plx1NjY4Mlx1NjVFMCBJTSBcdTRGMUFcdThCRERcdTdFRDFcdTVCOUFcdTMwMDJcdTU0MTFcdTRFRkJcdTYxMEZcdTVERjJcdTU0MkZcdTc1MjhcdTc2ODRcdTY3M0FcdTU2NjhcdTRFQkFcdTUzRDFcdTZEODhcdTYwNkZcdTUzNzNcdTUzRUZcdTgxRUFcdTUyQThcdTUyMUJcdTVFRkFcdTMwMDI8L2Rpdj5cbiAgICAgICAgICAgICkgOiAoXG4gICAgICAgICAgICAgIHN0YXRlLmJpbmRpbmdzLm1hcCgoYikgPT4gKFxuICAgICAgICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgICAgICAgIGtleT17Yi5rZXl9XG4gICAgICAgICAgICAgICAgICBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiAnZmxleCcsXG4gICAgICAgICAgICAgICAgICAgIGp1c3RpZnlDb250ZW50OiAnc3BhY2UtYmV0d2VlbicsXG4gICAgICAgICAgICAgICAgICAgIGFsaWduSXRlbXM6ICdjZW50ZXInLFxuICAgICAgICAgICAgICAgICAgICBwYWRkaW5nOiAnOHB4IDEwcHgnLFxuICAgICAgICAgICAgICAgICAgICBib3JkZXJSYWRpdXM6IDYsXG4gICAgICAgICAgICAgICAgICAgIGJvcmRlcjogJzFweCBzb2xpZCByZ2JhKDEyOCwxMjgsMTI4LDAuMiknLFxuICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgICAgICA8c3Ryb25nPntiLnBsYXRmb3JtfTwvc3Ryb25nPiAvIDxjb2RlPntiLmNoYXRJZH08L2NvZGU+IFx1MjE5MiBTZXNzaW9uIDxjb2RlPntiLnNlc3Npb25JZH08L2NvZGU+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDExLCBvcGFjaXR5OiAwLjcgfX0+XHU1REU1XHU0RjVDXHU1MzNBXHVGRjFBe2Iud29ya3NwYWNlUGF0aH08L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJpbWJvdC1idG5cIiBvbkNsaWNrPXsoKSA9PiBkZWxldGVCaW5kaW5nKGIucGxhdGZvcm0sIGIuY2hhdElkKX0+XG4gICAgICAgICAgICAgICAgICAgIFx1ODlFM1x1N0VEMVx1OTFDRFx1N0Y2RVxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICkpXG4gICAgICAgICAgICApfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICl9XG4gICAgPC9kaXY+XG4gICk7XG5cbiAgaWYgKGZ1bGxQYWdlKSB7XG4gICAgcmV0dXJuIChcbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtcGFnZVwiPlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXBhZ2UtaW5uZXJcIj57Y29udGVudH08L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICk7XG4gIH1cbiAgcmV0dXJuIGNvbnRlbnQ7XG59XG5cbmV4cG9ydCBjb25zdCBpbmplY3QgPSBbJ3Nsb3RzJywgJ2xvY2FsZScsICdjb25uZWN0aW9uJ107XG5cbmV4cG9ydCBmdW5jdGlvbiBhcHBseShjdHg6IGFueSk6IHZvaWQge1xuICBjdHguZWZmZWN0KCgpID0+IGN0eC5sb2NhbGUucmVnaXN0ZXIoTlMsIHsgemgsIGVuIH0pLCAnZHNoLWltYm90OiBkaWN0aW9uYXJpZXMnKTtcbiAgY29uc3QgdCA9IGN0eC5sb2NhbGUuYmluZChOUyk7XG4gIGNvbnN0IGNvbm5lY3Rpb24gPSB0eXBlb2YgY3R4LmdldCA9PT0gJ2Z1bmN0aW9uJyA/IGN0eC5nZXQoJ2Nvbm5lY3Rpb24nKSA6IGN0eC5jb25uZWN0aW9uO1xuXG4gIC8vIDEuIFByaW1hcnkgZW50cnk6IExlZnQgbWFpbiBzaWRlYmFyIHVuZGVyIFwiXHU2M0QyXHU0RUY2XCIgKG9yZGVyOiAwKSArIGZ1bGwtd2lkdGggbWFpbiBwYWdlXG4gIGN0eC5zbG90cy5pbmplY3QoJ21haW4nLCAoKSA9PlxuICAgIGN0eC5zbG90cy5yZWdpc3RlcihcbiAgICAgIHtcbiAgICAgICAgbmFtZTogJ21haW4nLFxuICAgICAgICBrZXk6IFBBTkVMX0lELFxuICAgICAgICBsb2NhbGU6IE5TLFxuICAgICAgICBpbmplY3Q6ICgpID0+ICh7IGNvbm5lY3Rpb24sIGZ1bGxQYWdlOiB0cnVlIH0pLFxuICAgICAgfSxcbiAgICAgIEltQm90U2V0dGluZ3NTZWN0aW9uLFxuICAgICksXG4gICk7XG5cbiAgY3R4LnNsb3RzLmluamVjdCgnc2lkZWJhci5wYW5lbGxpc3QnLCAoKSA9PlxuICAgIGN0eC5zbG90cy5yZWdpc3RlcihcbiAgICAgIHtcbiAgICAgICAgbmFtZTogJ3NpZGViYXIucGFuZWxsaXN0JyxcbiAgICAgICAgaWQ6IFBBTkVMX0lELFxuICAgICAgICBvcmRlcjogNSxcbiAgICAgICAgbGFiZWw6ICgpID0+IHQoJ25hdicpLFxuICAgICAgICBsb2NhbGU6IE5TLFxuICAgICAgfSxcbiAgICAgIEltQm90UGFuZWxJY29uLFxuICAgICksXG4gICk7XG5cbiAgLy8gMi4gU2Vjb25kYXJ5IGVudHJ5OiBLZWVwIFNldHRpbmdzIC0+IElNIEJvdCBhdmFpbGFibGUgYXMgd2VsbFxuICBjdHguc2xvdHMuaW5qZWN0KCdzZXR0aW5ncy5zZWN0aW9uJywgKCkgPT5cbiAgICBjdHguc2xvdHMucmVnaXN0ZXIoXG4gICAgICB7XG4gICAgICAgIG5hbWU6ICdzZXR0aW5ncy5zZWN0aW9uJyxcbiAgICAgICAgaWQ6IFBBTkVMX0lELFxuICAgICAgICBvcmRlcjogNjAsXG4gICAgICAgIGxhYmVsOiAoKSA9PiB0KCduYXYnKSxcbiAgICAgICAgbG9jYWxlOiBOUyxcbiAgICAgICAgaW5qZWN0OiAoKSA9PiAoeyBjb25uZWN0aW9uLCBmdWxsUGFnZTogZmFsc2UgfSksXG4gICAgICB9LFxuICAgICAgSW1Cb3RTZXR0aW5nc1NlY3Rpb24sXG4gICAgKSxcbiAgKTtcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsbUJBQWlFO0FBNlY3RDtBQWxWSixJQUFNLEtBQUs7QUFDWCxJQUFNLFdBQVc7QUFFakIsSUFBTSxLQUFLO0FBQUEsRUFDVCxLQUFLO0FBQUEsRUFDTCxPQUFPO0FBQUEsRUFDUCxVQUFVO0FBQ1o7QUFFQSxJQUFNLEtBQUs7QUFBQSxFQUNULEtBQUs7QUFBQSxFQUNMLE9BQU87QUFBQSxFQUNQLFVBQVU7QUFDWjtBQWFBLElBQU0sV0FBVztBQUNqQixJQUFNLFdBQVc7QUFDakIsSUFBTSxTQUFTO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBOE1mLFNBQVMsZUFBcUI7QUFDNUIsTUFBSSxPQUFPLGFBQWEsWUFBYTtBQUNyQyxNQUFJLFNBQVMsY0FBYywwQkFBMEIsUUFBUSxJQUFJLEVBQUc7QUFDcEUsUUFBTSxNQUFNLFNBQVMsY0FBYyxPQUFPO0FBQzFDLE1BQUksUUFBUSxTQUFTO0FBQ3JCLE1BQUksUUFBUSxZQUFZO0FBQ3hCLE1BQUksY0FBYztBQUNsQixXQUFTLEtBQUssWUFBWSxHQUFHO0FBQy9CO0FBa0JBLGVBQWUsU0FDYixZQUNBLFVBQ0EsU0FDQSxjQUNZO0FBQ1osUUFBTSxTQUFtQixDQUFDO0FBRzFCLE1BQUk7QUFDRixVQUFNQSxPQUFNLE1BQU0sTUFBTSxrQkFBa0I7QUFBQSxNQUN4QyxRQUFRO0FBQUEsTUFDUixTQUFTLEVBQUUsZ0JBQWdCLG1CQUFtQjtBQUFBLE1BQzlDLE1BQU0sS0FBSyxVQUFVLEVBQUUsVUFBVSxRQUFRLENBQUM7QUFBQSxJQUM1QyxDQUFDO0FBQ0QsUUFBSUEsS0FBSSxXQUFXLE9BQU9BLEtBQUksV0FBVyxLQUFLO0FBQzVDLFlBQU1DLFFBQVEsTUFBTUQsS0FBSSxLQUFLO0FBQzdCLFVBQUksQ0FBQ0EsS0FBSSxNQUFNLENBQUNDLE1BQUssSUFBSTtBQUN2QixjQUFNLElBQUksTUFBTUEsTUFBSyxPQUFPLFdBQVcsUUFBUUQsS0FBSSxNQUFNLEVBQUU7QUFBQSxNQUM3RDtBQUNBLGFBQU9DLE1BQUs7QUFBQSxJQUNkO0FBQ0EsV0FBTyxLQUFLLCtCQUErQkQsS0FBSSxNQUFNLEVBQUU7QUFBQSxFQUN6RCxTQUFTLEtBQUs7QUFDWixVQUFNLE1BQU0sZUFBZSxRQUFRLElBQUksVUFBVSxPQUFPLEdBQUc7QUFDM0QsUUFBSSxDQUFDLElBQUksU0FBUyxVQUFVLEtBQUssQ0FBQyxJQUFJLFNBQVMsVUFBVSxHQUFHO0FBQzFELFlBQU07QUFBQSxJQUNSO0FBQ0EsV0FBTyxLQUFLLDBCQUEwQixHQUFHLEVBQUU7QUFBQSxFQUM3QztBQUdBLE1BQUksWUFBWSxLQUFLLE1BQU07QUFDekIsUUFBSTtBQUNGLFlBQU1BLE9BQU0sTUFBTSxXQUFXLElBQUksS0FBSyxVQUFVLFVBQVUsT0FBTztBQUNqRSxVQUFJQSxRQUFPQSxLQUFJLEdBQUksUUFBT0EsS0FBSTtBQUM5QixZQUFNLFNBQVNBLFFBQU8sQ0FBQ0EsS0FBSSxLQUFLQSxLQUFJLE9BQU8sV0FBVyxjQUFjO0FBQ3BFLFlBQU0sSUFBSSxNQUFNLE1BQU07QUFBQSxJQUN4QixTQUFTLEtBQUs7QUFDWixZQUFNLE1BQU0sZUFBZSxRQUFRLElBQUksVUFBVSxPQUFPLEdBQUc7QUFDM0QsVUFBSSxDQUFDLElBQUksU0FBUyxVQUFVLEtBQUssQ0FBQyxJQUFJLFNBQVMsVUFBVSxLQUFLLENBQUMsSUFBSSxTQUFTLG1CQUFtQixHQUFHO0FBQ2hHLGNBQU07QUFBQSxNQUNSO0FBQ0EsYUFBTyxLQUFLLGNBQWMsUUFBUSxNQUFNLEdBQUcsRUFBRTtBQUFBLElBQy9DO0FBQUEsRUFDRjtBQUdBLFFBQU0sTUFBTSxNQUFNLE1BQU0sR0FBRyxRQUFRLEdBQUcsYUFBYSxJQUFJLElBQUk7QUFBQSxJQUN6RCxRQUFRLGFBQWEsVUFBVTtBQUFBLElBQy9CLFNBQVMsRUFBRSxnQkFBZ0IsbUJBQW1CO0FBQUEsSUFDOUMsR0FBSSxhQUFhLFNBQVMsU0FBWSxFQUFFLE1BQU0sS0FBSyxVQUFVLGFBQWEsSUFBSSxFQUFFLElBQUksQ0FBQztBQUFBLEVBQ3ZGLENBQUM7QUFDRCxRQUFNLE9BQU8sTUFBTSxJQUFJLEtBQUs7QUFDNUIsTUFBSTtBQUNKLE1BQUk7QUFDRixXQUFPLEtBQUssTUFBTSxJQUFJO0FBQUEsRUFDeEIsUUFBUTtBQUNOLFVBQU0sU0FBUyxPQUFPLFNBQVMsSUFBSSxLQUFLLE9BQU8sS0FBSyxLQUFLLENBQUMsTUFBTTtBQUNoRSxVQUFNLElBQUksTUFBTSxRQUFRLElBQUksTUFBTSxLQUFLLEtBQUssTUFBTSxHQUFHLEdBQUcsS0FBSyxJQUFJLFVBQVUsR0FBRyxNQUFNLEVBQUU7QUFBQSxFQUN4RjtBQUNBLE1BQUksQ0FBQyxJQUFJLE1BQU0sQ0FBQyxLQUFLLElBQUk7QUFDdkIsVUFBTSxJQUFJLE1BQU0sS0FBSyxTQUFTLEtBQUssV0FBVyxRQUFRLElBQUksTUFBTSxFQUFFO0FBQUEsRUFDcEU7QUFDQSxTQUFPLEtBQUs7QUFDZDtBQUVBLElBQU0sZUFBdUM7QUFBQSxFQUMzQyxXQUFXO0FBQUEsRUFDWCxZQUFZO0FBQUEsRUFDWixhQUFhO0FBQUEsRUFDYixPQUFPO0FBQUEsRUFDUCxjQUFjO0FBQUEsRUFDZCxVQUFVO0FBQ1o7QUFFQSxTQUFTLGVBQWUsRUFBRSxPQUFPLEdBQUcsR0FBc0I7QUFDeEQsU0FDRTtBQUFBLElBQUM7QUFBQTtBQUFBLE1BQ0MsT0FBTztBQUFBLE1BQ1AsUUFBUTtBQUFBLE1BQ1IsU0FBUTtBQUFBLE1BQ1IsTUFBSztBQUFBLE1BQ0wsUUFBTztBQUFBLE1BQ1AsYUFBWTtBQUFBLE1BQ1osZUFBYztBQUFBLE1BQ2QsZ0JBQWU7QUFBQSxNQUNmLGVBQVk7QUFBQSxNQUVaO0FBQUEsb0RBQUMsVUFBSyxHQUFFLEtBQUksR0FBRSxLQUFJLE9BQU0sTUFBSyxRQUFPLE1BQUssSUFBRyxLQUFJO0FBQUEsUUFDaEQsNENBQUMsWUFBTyxJQUFHLEtBQUksSUFBRyxNQUFLLEdBQUUsT0FBTSxNQUFLLGdCQUFlLFFBQU8sUUFBTztBQUFBLFFBQ2pFLDRDQUFDLFlBQU8sSUFBRyxNQUFLLElBQUcsTUFBSyxHQUFFLE9BQU0sTUFBSyxnQkFBZSxRQUFPLFFBQU87QUFBQSxRQUNsRSw0Q0FBQyxVQUFLLEdBQUUsV0FBVTtBQUFBLFFBQ2xCLDRDQUFDLFVBQUssR0FBRSxtQkFBa0I7QUFBQTtBQUFBO0FBQUEsRUFDNUI7QUFFSjtBQUVBLFNBQVMscUJBQXFCLE9BQWtFO0FBQzlGLFFBQU0sYUFBYSxNQUFNO0FBQ3pCLFFBQU0sV0FBVyxRQUFRLE1BQU0sUUFBUTtBQUN2QyxRQUFNLENBQUMsS0FBSyxNQUFNLFFBQUksdUJBQTZDLFVBQVU7QUFDN0UsUUFBTSxDQUFDLGtCQUFrQixtQkFBbUIsUUFBSSx1QkFBcUIsUUFBUTtBQUM3RSxRQUFNLENBQUMsT0FBTyxRQUFRLFFBQUksdUJBQWlDLElBQUk7QUFDL0QsUUFBTSxDQUFDLGNBQWMsZUFBZSxRQUFJLHVCQUFxQyxJQUFJO0FBQ2pGLFFBQU0sQ0FBQyxhQUFhLGNBQWMsUUFBSSx1QkFBdUMsSUFBSTtBQUNqRixRQUFNLENBQUMsU0FBUyxVQUFVLFFBQUksdUJBQVMsSUFBSTtBQUMzQyxRQUFNLENBQUMsUUFBUSxTQUFTLFFBQUksdUJBQVMsS0FBSztBQUMxQyxRQUFNLENBQUMsUUFBUSxTQUFTLFFBQUksdUJBQXdCLElBQUk7QUFDeEQsUUFBTSxDQUFDLE9BQU8sUUFBUSxRQUFJLHVCQUF3QixJQUFJO0FBQ3RELFFBQU0sQ0FBQyxZQUFZLGFBQWEsUUFBSSx1QkFBUyxFQUFFO0FBQy9DLFFBQU0sQ0FBQyxVQUFVLFdBQVcsUUFBSSx1QkFBUyx3SEFBZ0Q7QUFDekYsUUFBTSxDQUFDLGVBQWUsZ0JBQWdCLFFBQUksdUJBQXFDLE9BQU87QUFDdEYsUUFBTSxDQUFDLGlCQUFpQixrQkFBa0IsUUFBSSx1QkFBUyxFQUFFO0FBRXpELDhCQUFVLE1BQU07QUFDZCxpQkFBYTtBQUFBLEVBQ2YsR0FBRyxDQUFDLENBQUM7QUFFTCxRQUFNLGNBQVUsMEJBQVksT0FBTyxhQUFhLFVBQVU7QUFDeEQsUUFBSTtBQUNGLFlBQU0sT0FBTyxNQUFNLFNBQTBCLFlBQVksU0FBUyxDQUFDLEdBQUcsRUFBRSxNQUFNLFVBQVUsUUFBUSxNQUFNLENBQUM7QUFDdkcsZUFBUyxJQUFJO0FBQ2IsVUFBSSxZQUFZO0FBQ2QsdUJBQWUsRUFBRSxHQUFHLEtBQUssT0FBTyxPQUFPLENBQUM7QUFDeEMsd0JBQWdCLEVBQUUsR0FBSSxLQUFLLE9BQU8sU0FBUyxnQkFBZ0IsRUFBMEIsQ0FBQztBQUFBLE1BQ3hGO0FBQ0EsZUFBUyxJQUFJO0FBQUEsSUFDZixTQUFTLEtBQUs7QUFDWixlQUFTLGVBQWUsUUFBUSxJQUFJLFVBQVUsT0FBTyxHQUFHLENBQUM7QUFBQSxJQUMzRCxVQUFFO0FBQ0EsaUJBQVcsS0FBSztBQUFBLElBQ2xCO0FBQUEsRUFDRixHQUFHLENBQUMsWUFBWSxnQkFBZ0IsQ0FBQztBQUVqQyw4QkFBVSxNQUFNO0FBQ2QsU0FBSyxRQUFRLElBQUk7QUFDakIsVUFBTSxRQUFRLFlBQVksTUFBTTtBQUM5QixXQUFLLFFBQVEsS0FBSztBQUFBLElBQ3BCLEdBQUcsR0FBSTtBQUNQLFdBQU8sTUFBTSxjQUFjLEtBQUs7QUFBQSxFQUNsQyxHQUFHLENBQUMsT0FBTyxDQUFDO0FBRVosOEJBQVUsTUFBTTtBQUNkLFFBQUksT0FBTztBQUNULHNCQUFnQixFQUFFLEdBQUksTUFBTSxPQUFPLFNBQVMsZ0JBQWdCLEVBQTBCLENBQUM7QUFDdkYsZ0JBQVUsSUFBSTtBQUFBLElBQ2hCO0FBQUEsRUFDRixHQUFHLENBQUMsa0JBQWtCLE9BQU8sT0FBTyxTQUFTLGdCQUFnQixHQUFHLElBQUksQ0FBQztBQUVyRSxRQUFNLGlCQUFpQixDQUFDLE1BQWtCO0FBQ3hDLHdCQUFvQixDQUFDO0FBQ3JCLFFBQUksT0FBTztBQUNULHNCQUFnQixFQUFFLEdBQUksTUFBTSxPQUFPLFNBQVMsQ0FBQyxFQUEwQixDQUFDO0FBQUEsSUFDMUU7QUFDQSxjQUFVLElBQUk7QUFDZCxhQUFTLElBQUk7QUFBQSxFQUNmO0FBRUEsUUFBTSxpQkFBYTtBQUFBLElBQ2pCLE1BQU0sT0FBTyxZQUFZLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxnQkFBZ0I7QUFBQSxJQUM5RCxDQUFDLE9BQU8sZ0JBQWdCO0FBQUEsRUFDMUI7QUFDQSxRQUFNLFNBQVMsT0FBTyxTQUFTLGdCQUFnQjtBQUUvQyxRQUFNLGNBQWMsQ0FBQyxLQUFhLFVBQW1CO0FBQ25ELG9CQUFnQixDQUFDLFNBQVUsT0FBTyxFQUFFLEdBQUcsTUFBTSxDQUFDLEdBQUcsR0FBRyxNQUFNLElBQUksSUFBSztBQUFBLEVBQ3JFO0FBRUEsUUFBTSxjQUFjLFlBQVk7QUFDOUIsUUFBSSxDQUFDLGFBQWM7QUFDbkIsY0FBVSxJQUFJO0FBQ2QsYUFBUyxJQUFJO0FBQ2IsY0FBVSxJQUFJO0FBQ2QsUUFBSTtBQUNGLFlBQU07QUFBQSxRQUNKO0FBQUEsUUFDQTtBQUFBLFFBQ0EsRUFBRSxVQUFVLGtCQUFrQixPQUFPLGFBQWE7QUFBQSxRQUNsRCxFQUFFLE1BQU0sYUFBYSxnQkFBZ0IsSUFBSSxRQUFRLE9BQU8sTUFBTSxhQUFhO0FBQUEsTUFDN0U7QUFDQSxnQkFBVSxzQkFBTyxZQUFZLFVBQVUsZ0JBQWdCLCtEQUFhO0FBQ3BFLFlBQU0sUUFBUSxJQUFJO0FBQUEsSUFDcEIsU0FBUyxLQUFLO0FBQ1osZUFBUyxlQUFlLFFBQVEsSUFBSSxVQUFVLE9BQU8sR0FBRyxDQUFDO0FBQUEsSUFDM0QsVUFBRTtBQUNBLGdCQUFVLEtBQUs7QUFBQSxJQUNqQjtBQUFBLEVBQ0Y7QUFFQSxRQUFNLGdCQUFnQixPQUFPLFVBQW1CO0FBQzlDLGNBQVUsSUFBSTtBQUNkLGFBQVMsSUFBSTtBQUNiLFFBQUk7QUFDRixZQUFNO0FBQUEsUUFDSjtBQUFBLFFBQ0EsUUFBUSxrQkFBa0I7QUFBQSxRQUMxQixFQUFFLFVBQVUsaUJBQWlCO0FBQUEsUUFDN0IsRUFBRSxNQUFNLGFBQWEsZ0JBQWdCLElBQUksUUFBUSxVQUFVLE1BQU0sSUFBSSxRQUFRLE9BQU87QUFBQSxNQUN0RjtBQUNBLFlBQU0sUUFBUSxJQUFJO0FBQUEsSUFDcEIsU0FBUyxLQUFLO0FBQ1osZUFBUyxlQUFlLFFBQVEsSUFBSSxVQUFVLE9BQU8sR0FBRyxDQUFDO0FBQUEsSUFDM0QsVUFBRTtBQUNBLGdCQUFVLEtBQUs7QUFBQSxJQUNqQjtBQUFBLEVBQ0Y7QUFFQSxRQUFNLFlBQVksWUFBWTtBQUM1QixjQUFVLElBQUk7QUFDZCxhQUFTLElBQUk7QUFDYixjQUFVLElBQUk7QUFDZCxRQUFJO0FBQ0YsWUFBTSxLQUFLLE1BQU07QUFBQSxRQUNmO0FBQUEsUUFDQTtBQUFBLFFBQ0EsRUFBRSxVQUFVLGlCQUFpQjtBQUFBLFFBQzdCLEVBQUUsTUFBTSxhQUFhLGdCQUFnQixPQUFPLFFBQVEsT0FBTztBQUFBLE1BQzdEO0FBQ0EsZ0JBQVUsR0FBRyxXQUFXLHdHQUFtQjtBQUMzQyxZQUFNLFFBQVEsS0FBSztBQUFBLElBQ3JCLFNBQVMsS0FBSztBQUNaLGVBQVMsZUFBZSxRQUFRLElBQUksVUFBVSxPQUFPLEdBQUcsQ0FBQztBQUFBLElBQzNELFVBQUU7QUFDQSxnQkFBVSxLQUFLO0FBQUEsSUFDakI7QUFBQSxFQUNGO0FBRUEsUUFBTSxXQUFXLFlBQVk7QUFDM0IsUUFBSSxDQUFDLFdBQVcsS0FBSyxHQUFHO0FBQ3RCLGVBQVMsb0VBQTRCO0FBQ3JDO0FBQUEsSUFDRjtBQUNBLGNBQVUsSUFBSTtBQUNkLGFBQVMsSUFBSTtBQUNiLFFBQUk7QUFDRixZQUFNLFVBQVUsRUFBRSxRQUFRLFdBQVcsS0FBSyxHQUFHLE1BQU0sU0FBUztBQUM1RCxZQUFNO0FBQUEsUUFDSjtBQUFBLFFBQ0E7QUFBQSxRQUNBLEVBQUUsVUFBVSxrQkFBa0IsR0FBRyxRQUFRO0FBQUEsUUFDekMsRUFBRSxNQUFNLGFBQWEsZ0JBQWdCLFNBQVMsUUFBUSxRQUFRLE1BQU0sUUFBUTtBQUFBLE1BQzlFO0FBQ0EsZ0JBQVUsa0RBQVU7QUFBQSxJQUN0QixTQUFTLEtBQUs7QUFDWixlQUFTLGVBQWUsUUFBUSxJQUFJLFVBQVUsT0FBTyxHQUFHLENBQUM7QUFBQSxJQUMzRCxVQUFFO0FBQ0EsZ0JBQVUsS0FBSztBQUFBLElBQ2pCO0FBQUEsRUFDRjtBQUVBLFFBQU0sZ0JBQWdCLFlBQVk7QUFDaEMsUUFBSSxDQUFDLFdBQVcsS0FBSyxLQUFLLENBQUMsZ0JBQWdCLEtBQUssR0FBRztBQUNqRCxlQUFTLHlHQUE4QjtBQUN2QztBQUFBLElBQ0Y7QUFDQSxjQUFVLElBQUk7QUFDZCxhQUFTLElBQUk7QUFDYixRQUFJO0FBQ0YsWUFBTSxTQUFTLGdCQUFnQixLQUFLO0FBQ3BDLFlBQU0sUUFBUSxnQkFBZ0IsS0FBSyxNQUFNO0FBQ3pDLFlBQU0sT0FBTztBQUFBLFFBQ1gsUUFBUSxXQUFXLEtBQUs7QUFBQSxRQUN4QixNQUFNO0FBQUEsUUFDTixHQUFJLFFBQVEsRUFBRSxLQUFLLE9BQU8sSUFBSSxFQUFFLFdBQVcsT0FBTztBQUFBLFFBQ2xELFNBQVMsU0FBUyxLQUFLLEtBQUs7QUFBQSxNQUM5QjtBQUNBLFlBQU07QUFBQSxRQUNKO0FBQUEsUUFDQTtBQUFBLFFBQ0EsRUFBRSxVQUFVLGtCQUFrQixHQUFHLEtBQUs7QUFBQSxRQUN0QyxFQUFFLE1BQU0sYUFBYSxnQkFBZ0IsVUFBVSxRQUFRLFFBQVEsS0FBSztBQUFBLE1BQ3RFO0FBQ0EsZ0JBQVUsc0JBQU8sYUFBYSxtREFBVztBQUFBLElBQzNDLFNBQVMsS0FBSztBQUNaLGVBQVMsZUFBZSxRQUFRLElBQUksVUFBVSxPQUFPLEdBQUcsQ0FBQztBQUFBLElBQzNELFVBQUU7QUFDQSxnQkFBVSxLQUFLO0FBQUEsSUFDakI7QUFBQSxFQUNGO0FBRUEsUUFBTSxhQUFhLFlBQVk7QUFDN0IsUUFBSSxDQUFDLFlBQWE7QUFDbEIsY0FBVSxJQUFJO0FBQ2QsYUFBUyxJQUFJO0FBQ2IsUUFBSTtBQUNGLFlBQU07QUFBQSxRQUNKO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBLEVBQUUsTUFBTSxrQkFBa0IsUUFBUSxPQUFPLE1BQU0sWUFBWTtBQUFBLE1BQzdEO0FBQ0EsZ0JBQVUsa0RBQVU7QUFDcEIsWUFBTSxRQUFRLElBQUk7QUFBQSxJQUNwQixTQUFTLEtBQUs7QUFDWixlQUFTLGVBQWUsUUFBUSxJQUFJLFVBQVUsT0FBTyxHQUFHLENBQUM7QUFBQSxJQUMzRCxVQUFFO0FBQ0EsZ0JBQVUsS0FBSztBQUFBLElBQ2pCO0FBQUEsRUFDRjtBQUVBLFFBQU0saUJBQWlCLE9BQU8sSUFBWSxhQUFzQztBQUM5RSxRQUFJO0FBQ0YsWUFBTTtBQUFBLFFBQ0o7QUFBQSxRQUNBO0FBQUEsUUFDQSxFQUFFLElBQUksU0FBUztBQUFBLFFBQ2YsRUFBRSxNQUFNLGNBQWMsRUFBRSxXQUFXLFFBQVEsUUFBUSxNQUFNLEVBQUUsU0FBUyxFQUFFO0FBQUEsTUFDeEU7QUFDQSxZQUFNLFFBQVEsS0FBSztBQUFBLElBQ3JCLFNBQVMsS0FBSztBQUNaLGVBQVMsZUFBZSxRQUFRLElBQUksVUFBVSxPQUFPLEdBQUcsQ0FBQztBQUFBLElBQzNEO0FBQUEsRUFDRjtBQUVBLFFBQU0sZ0JBQWdCLE9BQU8sVUFBc0IsV0FBbUI7QUFDcEUsUUFBSTtBQUNGLFlBQU07QUFBQSxRQUNKO0FBQUEsUUFDQTtBQUFBLFFBQ0EsRUFBRSxVQUFVLE9BQU87QUFBQSxRQUNuQixFQUFFLE1BQU0sYUFBYSxRQUFRLElBQUksbUJBQW1CLE1BQU0sQ0FBQyxJQUFJLFFBQVEsU0FBUztBQUFBLE1BQ2xGO0FBQ0EsWUFBTSxRQUFRLEtBQUs7QUFBQSxJQUNyQixTQUFTLEtBQUs7QUFDWixlQUFTLGVBQWUsUUFBUSxJQUFJLFVBQVUsT0FBTyxHQUFHLENBQUM7QUFBQSxJQUMzRDtBQUFBLEVBQ0Y7QUFFQSxRQUFNLCtCQUErQixNQUFNO0FBQ3pDLFFBQUksQ0FBQyxhQUFjLFFBQU87QUFDMUIsVUFBTSxPQUFPLE9BQU8sYUFBYSxRQUFRLEVBQUU7QUFFM0MsVUFBTSxZQUFZLENBQUMsS0FBYSxPQUFlLGNBQWMsSUFBSSxTQUFTLFVBQ3hFLDZDQUFDLFNBQUksV0FBVSxhQUNiO0FBQUEsa0RBQUMsVUFBSyxXQUFVLGVBQWUsaUJBQU07QUFBQSxNQUNyQztBQUFBLFFBQUM7QUFBQTtBQUFBLFVBQ0MsV0FBVTtBQUFBLFVBQ1YsTUFBTSxTQUFTLGFBQWE7QUFBQSxVQUM1QixPQUFPLE9BQU8sYUFBYSxHQUFHLEtBQUssRUFBRTtBQUFBLFVBQ3JDO0FBQUEsVUFDQSxVQUFVLENBQUMsTUFBTSxZQUFZLEtBQUssRUFBRSxPQUFPLEtBQUs7QUFBQTtBQUFBLE1BQ2xEO0FBQUEsU0FSOEIsR0FTaEM7QUFHRixZQUFRLGtCQUFrQjtBQUFBLE1BQ3hCLEtBQUs7QUFDSCxlQUFPLFNBQVMsVUFDZCw0RUFDRztBQUFBLG9CQUFVLGdCQUFnQiwwQkFBZ0IsK0JBQStCO0FBQUEsVUFDekUsVUFBVSxtQkFBbUIsc0NBQWtCLHVDQUF1QztBQUFBLFVBQ3RGLFVBQVUsWUFBWSxvREFBc0IsMERBQWEsSUFBSTtBQUFBLFVBQzdELFVBQVUsZ0JBQWdCLCtCQUFXLDBCQUFNO0FBQUEsV0FDOUMsSUFFQSw0RUFDRztBQUFBLG9CQUFVLFNBQVMseUNBQWdCO0FBQUEsVUFDbkMsVUFBVSxhQUFhLGFBQWEsSUFBSSxJQUFJO0FBQUEsVUFDNUMsVUFBVSxnQkFBZ0IsaUJBQWlCLElBQUksSUFBSTtBQUFBLFVBQ25ELFVBQVUsa0JBQWtCLGlDQUF1QixxQ0FBWSxJQUFJO0FBQUEsV0FDdEU7QUFBQSxNQUdKLEtBQUs7QUFDSCxlQUNFLDRFQUNFO0FBQUEsdURBQUMsU0FBSSxXQUFVLGFBQ2I7QUFBQSx3REFBQyxVQUFLLFdBQVUsZUFBYyxzQ0FBSTtBQUFBLFlBQ2xDO0FBQUEsY0FBQztBQUFBO0FBQUEsZ0JBQ0MsV0FBVTtBQUFBLGdCQUNWLE9BQU8sT0FBTyxhQUFhLFVBQVUsUUFBUTtBQUFBLGdCQUM3QyxVQUFVLENBQUMsTUFBTSxZQUFZLFVBQVUsRUFBRSxPQUFPLEtBQUs7QUFBQSxnQkFFckQ7QUFBQSw4REFBQyxZQUFPLE9BQU0sVUFBUyx1REFBcUI7QUFBQSxrQkFDNUMsNENBQUMsWUFBTyxPQUFNLFFBQU8sMERBQTZCO0FBQUE7QUFBQTtBQUFBLFlBQ3BEO0FBQUEsYUFDRjtBQUFBLFVBQ0MsVUFBVSxTQUFTLFVBQVUsU0FBUztBQUFBLFVBQ3RDLFVBQVUsYUFBYSxjQUFjLElBQUksSUFBSTtBQUFBLFVBQzdDLFNBQVMsYUFBYSxVQUFVLHFCQUFxQixzQkFBc0IsSUFBSSxJQUFJO0FBQUEsV0FDdEY7QUFBQSxNQUdKLEtBQUs7QUFDSCxlQUFPLFNBQVMsYUFDZCw0RUFDRztBQUFBLG9CQUFVLFNBQVMsa0NBQVMsaUNBQWlDO0FBQUEsVUFDN0QsVUFBVSxTQUFTLHVDQUFjO0FBQUEsVUFDakMsVUFBVSxhQUFhLHlDQUFnQixJQUFJLElBQUk7QUFBQSxXQUNsRCxJQUVBLDRFQUNHO0FBQUEsb0JBQVUsVUFBVSxxQkFBVztBQUFBLFVBQy9CLFVBQVUsV0FBVyxrQ0FBYztBQUFBLFVBQ25DLFVBQVUsY0FBYyxtQ0FBZSxJQUFJLElBQUk7QUFBQSxVQUMvQyxVQUFVLGlCQUFpQixzQkFBWSxJQUFJLElBQUk7QUFBQSxVQUMvQyxVQUFVLGtCQUFrQixrQkFBa0IseUJBQVUsSUFBSTtBQUFBLFdBQy9EO0FBQUEsTUFHSixLQUFLO0FBQ0gsZUFDRSw0RUFDRztBQUFBLG9CQUFVLFlBQVksb0JBQW9CO0FBQUEsVUFDMUMsVUFBVSxnQkFBZ0IsNkJBQTZCLElBQUksSUFBSTtBQUFBLFVBQy9ELFVBQVUsYUFBYSw2QkFBbUIsOEJBQWU7QUFBQSxXQUM1RDtBQUFBLE1BR0osS0FBSztBQUNILGVBQU8sU0FBUyxhQUNkLDRFQUNHO0FBQUEsb0JBQVUsU0FBUyxjQUFjO0FBQUEsVUFDakMsVUFBVSxhQUFhLG9CQUFvQixJQUFJLElBQUk7QUFBQSxVQUNwRCw2Q0FBQyxTQUFJLFdBQVUsYUFDYjtBQUFBLHdEQUFDLFVBQUssV0FBVSxlQUFjLHNDQUFJO0FBQUEsWUFDbEMsNkNBQUMsV0FDQztBQUFBO0FBQUEsZ0JBQUM7QUFBQTtBQUFBLGtCQUNDLE1BQUs7QUFBQSxrQkFDTCxTQUFTLFFBQVEsYUFBYSxPQUFPO0FBQUEsa0JBQ3JDLFVBQVUsQ0FBQyxNQUFNLFlBQVksV0FBVyxFQUFFLE9BQU8sT0FBTztBQUFBO0FBQUEsY0FDMUQ7QUFBQSxjQUFHO0FBQUEsY0FBSTtBQUFBLGVBRVQ7QUFBQSxhQUNGO0FBQUEsV0FDRixJQUVBLDRFQUNFO0FBQUEsdURBQUMsU0FBSSxXQUFVLGFBQ2I7QUFBQSx3REFBQyxVQUFLLFdBQVUsZUFBYyxvQ0FBWTtBQUFBLFlBQzFDO0FBQUEsY0FBQztBQUFBO0FBQUEsZ0JBQ0MsV0FBVTtBQUFBLGdCQUNWLE9BQU8sT0FBTyxhQUFhLGNBQWMsU0FBUztBQUFBLGdCQUNsRCxVQUFVLENBQUMsTUFBTSxZQUFZLGNBQWMsRUFBRSxPQUFPLEtBQUs7QUFBQSxnQkFFekQ7QUFBQSw4REFBQyxZQUFPLE9BQU0sV0FBVSw4RUFBa0M7QUFBQSxrQkFDMUQsNENBQUMsWUFBTyxPQUFNLFdBQVUsOERBQTRCO0FBQUE7QUFBQTtBQUFBLFlBQ3REO0FBQUEsYUFDRjtBQUFBLFVBQ0MsYUFBYSxlQUFlLGFBQzNCLFVBQVUsZUFBZSwwQkFBZ0IscUJBQXFCO0FBQUEsVUFDL0QsVUFBVSxlQUFlLCtCQUFxQixJQUFJLElBQUk7QUFBQSxXQUN6RDtBQUFBLE1BR0osS0FBSztBQUNILGVBQ0UsNEVBQ0c7QUFBQSxvQkFBVSxZQUFZLGFBQWEscUJBQXFCLElBQUk7QUFBQSxVQUM1RCxVQUFVLGNBQWMsd0JBQWMsMEJBQTBCO0FBQUEsVUFDaEUsU0FBUyxhQUFhLFVBQVUsaUJBQWlCLHdCQUF3QixJQUFJLElBQUk7QUFBQSxXQUNwRjtBQUFBLE1BR0osS0FBSztBQUNILGVBQU8sU0FBUyxjQUNkLDRFQUNHO0FBQUEsb0JBQVUsaUJBQWlCLGlCQUFpQjtBQUFBLFVBQzVDLFVBQVUsZUFBZSwwQkFBMEIsSUFBSSxJQUFJO0FBQUEsVUFDM0QsVUFBVSxlQUFlLHdCQUF3QixJQUFJLElBQUk7QUFBQSxVQUN6RCxVQUFVLGFBQWEsMERBQTRCLElBQUksSUFBSTtBQUFBLFVBQzNELFVBQVUsY0FBYywwQkFBZ0IsT0FBTztBQUFBLFdBQ2xELElBRUEsNkNBQUMsU0FBSSxXQUFVLGNBQWE7QUFBQTtBQUFBLFVBQ00sNENBQUMsVUFBSyxxQ0FBdUI7QUFBQSxVQUFPO0FBQUEsV0FDdEU7QUFBQSxNQUdKLEtBQUs7QUFDSCxlQUNFLDRFQUNHO0FBQUEsb0JBQVUsWUFBWSx3QkFBd0IsWUFBWSxJQUFJO0FBQUEsVUFDOUQsVUFBVSxZQUFZLGlDQUFpQyxZQUFZLElBQUk7QUFBQSxXQUMxRTtBQUFBLE1BR0osS0FBSztBQUNILGVBQ0UsNEVBQ0c7QUFBQSxvQkFBVSxZQUFZLGFBQWEsSUFBSSxJQUFJO0FBQUEsVUFDM0MsVUFBVSxpQkFBaUIsK0JBQXFCO0FBQUEsVUFDaEQsVUFBVSxXQUFXLHNDQUF1QixPQUFPO0FBQUEsV0FDdEQ7QUFBQSxNQUdKLEtBQUs7QUFDSCxlQUNFLDRFQUNHO0FBQUEsb0JBQVUsaUJBQWlCLGtCQUFrQixvQkFBb0I7QUFBQSxVQUNqRSxVQUFVLFVBQVUsa0JBQWtCLGlCQUFpQjtBQUFBLFVBQ3ZELFVBQVUsZUFBZSxnQkFBZ0IsV0FBVyxJQUFJO0FBQUEsVUFDekQsNkNBQUMsU0FBSSxXQUFVLGFBQ2I7QUFBQSx3REFBQyxVQUFLLFdBQVUsZUFBYyxrREFBTTtBQUFBLFlBQ3BDLDZDQUFDLFdBQ0M7QUFBQTtBQUFBLGdCQUFDO0FBQUE7QUFBQSxrQkFDQyxNQUFLO0FBQUEsa0JBQ0wsU0FBUyxRQUFRLGFBQWEsUUFBUTtBQUFBLGtCQUN0QyxVQUFVLENBQUMsTUFBTSxZQUFZLFlBQVksRUFBRSxPQUFPLE9BQU87QUFBQTtBQUFBLGNBQzNEO0FBQUEsY0FBRztBQUFBLGNBQUk7QUFBQSxlQUVUO0FBQUEsYUFDRjtBQUFBLFdBQ0Y7QUFBQSxJQUVOO0FBQUEsRUFDRjtBQUVBLE1BQUksV0FBVyxDQUFDLE9BQU87QUFDckIsV0FDRSw2Q0FBQyxTQUFJLFdBQVUsY0FDYjtBQUFBLGtEQUFDLFNBQUksZ0VBQWU7QUFBQSxNQUNuQixTQUFTLDRDQUFDLFNBQUksV0FBVSxhQUFhLGlCQUFNO0FBQUEsT0FDOUM7QUFBQSxFQUVKO0FBRUEsUUFBTSxjQUFjLE1BQU0sWUFBWSxPQUFPLENBQUMsTUFBTSxFQUFFLFdBQVcsSUFBSTtBQUNyRSxRQUFNLGtCQUFrQixNQUFNLFlBQVksT0FBTyxDQUFDLE1BQU0sRUFBRSxXQUFXLFFBQVE7QUFFN0UsUUFBTSxVQUNKLDZDQUFDLFNBQUksV0FBVSxjQUNiO0FBQUEsaURBQUMsU0FBSSxXQUFVLGdCQUNiO0FBQUEsbURBQUMsU0FDQztBQUFBLG9EQUFDLFFBQUcsV0FBVSxlQUFlLGFBQUcsT0FBTTtBQUFBLFFBQ3RDLDRDQUFDLE9BQUUsV0FBVSxhQUFhLGFBQUcsVUFBUztBQUFBLFNBQ3hDO0FBQUEsTUFDQSw2Q0FBQyxTQUFJLFdBQVUsY0FDYjtBQUFBLG9EQUFDLFlBQU8sV0FBVyxhQUFhLFFBQVEsYUFBYSxXQUFXLEVBQUUsSUFBSSxTQUFTLE1BQU0sT0FBTyxVQUFVLEdBQUcsMkNBRXpHO0FBQUEsUUFDQSw0Q0FBQyxZQUFPLFdBQVcsYUFBYSxRQUFRLFdBQVcsV0FBVyxFQUFFLElBQUksU0FBUyxNQUFNLE9BQU8sUUFBUSxHQUFHLDRDQUVyRztBQUFBLFFBQ0EsNkNBQUMsWUFBTyxXQUFXLGFBQWEsUUFBUSxhQUFhLFdBQVcsRUFBRSxJQUFJLFNBQVMsTUFBTSxPQUFPLFVBQVUsR0FBRztBQUFBO0FBQUEsVUFDL0YsTUFBTSxTQUFTO0FBQUEsVUFBTztBQUFBLFVBQUksTUFBTSxVQUFVO0FBQUEsVUFBTztBQUFBLFdBQzNEO0FBQUEsU0FDRjtBQUFBLE9BQ0Y7QUFBQSxJQUVDLFNBQVMsNkNBQUMsU0FBSSxXQUFVLGFBQVk7QUFBQTtBQUFBLE1BQUk7QUFBQSxPQUFNO0FBQUEsSUFDOUMsVUFBVSw2Q0FBQyxTQUFJLFdBQVUsY0FBYTtBQUFBO0FBQUEsTUFBRztBQUFBLE9BQU87QUFBQSxJQUVoRCxRQUFRLGNBQWMsZ0JBQWdCLGNBQWMsVUFDbkQsNkNBQUMsU0FBSSxXQUFXLGdCQUFnQixXQUFXLEtBQUssU0FBUyxJQUN2RDtBQUFBLG1EQUFDLFNBQUksV0FBVSxjQUNiO0FBQUEsb0RBQUMsU0FBSSxXQUFVLHFCQUFvQix5Q0FBTztBQUFBLFFBQ3pDLFlBQVksSUFBSSxDQUFDLE1BQU07QUFDdEIsZ0JBQU0sS0FBSyxNQUFNLFNBQVMsRUFBRSxFQUFFO0FBQzlCLGlCQUNFO0FBQUEsWUFBQztBQUFBO0FBQUEsY0FFQyxXQUFXLGNBQWMscUJBQXFCLEVBQUUsS0FBSyxXQUFXLEVBQUU7QUFBQSxjQUNsRSxTQUFTLE1BQU0sZUFBZSxFQUFFLEVBQUU7QUFBQSxjQUVsQztBQUFBLDZEQUFDLFVBQ0M7QUFBQSw4REFBQyxVQUFLLFdBQVcsYUFBYSxHQUFHLEtBQUssSUFBSTtBQUFBLGtCQUN6QyxFQUFFO0FBQUEsbUJBQ0w7QUFBQSxnQkFDQSw0Q0FBQyxVQUFLLFdBQVUsZUFBZSx1QkFBYSxHQUFHLEtBQUssS0FBSyxHQUFHLE9BQU07QUFBQTtBQUFBO0FBQUEsWUFSN0QsRUFBRTtBQUFBLFVBU1Q7QUFBQSxRQUVKLENBQUM7QUFBQSxRQUNELDRDQUFDLFNBQUksV0FBVSxxQkFBb0IsNENBQVU7QUFBQSxRQUM1QyxnQkFBZ0IsSUFBSSxDQUFDLE1BQU07QUFDMUIsZ0JBQU0sS0FBSyxNQUFNLFNBQVMsRUFBRSxFQUFFO0FBQzlCLGlCQUNFO0FBQUEsWUFBQztBQUFBO0FBQUEsY0FFQyxXQUFXLGNBQWMscUJBQXFCLEVBQUUsS0FBSyxXQUFXLEVBQUU7QUFBQSxjQUNsRSxTQUFTLE1BQU0sZUFBZSxFQUFFLEVBQUU7QUFBQSxjQUVsQztBQUFBLDZEQUFDLFVBQ0M7QUFBQSw4REFBQyxVQUFLLFdBQVcsYUFBYSxHQUFHLEtBQUssSUFBSTtBQUFBLGtCQUN6QyxFQUFFO0FBQUEsbUJBQ0w7QUFBQSxnQkFDQSw0Q0FBQyxVQUFLLFdBQVUsZUFBZSx1QkFBYSxHQUFHLEtBQUssS0FBSyxHQUFHLE9BQU07QUFBQTtBQUFBO0FBQUEsWUFSN0QsRUFBRTtBQUFBLFVBU1Q7QUFBQSxRQUVKLENBQUM7QUFBQSxTQUNIO0FBQUEsTUFFQSw2Q0FBQyxTQUFJLFdBQVUsY0FDYjtBQUFBLHFEQUFDLFNBQUksT0FBTyxFQUFFLFNBQVMsUUFBUSxnQkFBZ0IsaUJBQWlCLFlBQVksU0FBUyxHQUNuRjtBQUFBLHVEQUFDLFNBQ0M7QUFBQSx3REFBQyxZQUFRLHFCQUFXLFFBQU87QUFBQSxZQUFVO0FBQUEsWUFDckMsNENBQUMsVUFBSyxXQUFVLGVBQWUsdUJBQWEsT0FBTyxLQUFLLEtBQUssT0FBTyxPQUFNO0FBQUEsWUFDekUsT0FBTyxXQUFXLDRDQUFDLFVBQUssT0FBTyxFQUFFLFlBQVksR0FBRyxTQUFTLElBQUksR0FBSSxpQkFBTyxTQUFRO0FBQUEsYUFDbkY7QUFBQSxVQUNBLDZDQUFDLFNBQUksV0FBVSxpQkFDYjtBQUFBLHlEQUFDLFVBQUssT0FBTyxFQUFFLFVBQVUsSUFBSSxTQUFTLElBQUksR0FBRztBQUFBO0FBQUEsY0FDeEMsT0FBTztBQUFBLGNBQVc7QUFBQSxjQUFNLE9BQU87QUFBQSxlQUNwQztBQUFBLFlBQ0MsT0FBTyxVQUNOLDRDQUFDLFlBQU8sV0FBVSxhQUFZLFVBQVUsUUFBUSxTQUFTLE1BQU0sY0FBYyxLQUFLLEdBQUcsMEJBRXJGLElBRUEsNENBQUMsWUFBTyxXQUFVLHFCQUFvQixVQUFVLFFBQVEsU0FBUyxNQUFNLGNBQWMsSUFBSSxHQUFHLDBCQUU1RjtBQUFBLGFBRUo7QUFBQSxXQUNGO0FBQUEsUUFFQSw0Q0FBQyxTQUFJLFdBQVUsY0FBYyxxQkFBVyxZQUFXO0FBQUEsUUFDbEQsT0FBTyxhQUFhLDZDQUFDLFNBQUksV0FBVSxhQUFZO0FBQUE7QUFBQSxVQUFNLE9BQU87QUFBQSxXQUFVO0FBQUEsUUFFdkUsNkNBQUMsU0FBSSxXQUFVLGFBQ2I7QUFBQSxzREFBQyxVQUFLLFdBQVUsZUFBYyxzQ0FBSTtBQUFBLFVBQ2xDLDZDQUFDLFdBQ0M7QUFBQTtBQUFBLGNBQUM7QUFBQTtBQUFBLGdCQUNDLE1BQUs7QUFBQSxnQkFDTCxTQUFTLFFBQVEsYUFBYSxPQUFPO0FBQUEsZ0JBQ3JDLFVBQVUsQ0FBQyxNQUFNLFlBQVksV0FBVyxFQUFFLE9BQU8sT0FBTztBQUFBO0FBQUEsWUFDMUQ7QUFBQSxZQUFHO0FBQUEsWUFBSTtBQUFBLGFBRVQ7QUFBQSxXQUNGO0FBQUEsUUFFQSw2Q0FBQyxTQUFJLFdBQVUsYUFDYjtBQUFBLHNEQUFDLFVBQUssV0FBVSxlQUFjLGtEQUFNO0FBQUEsVUFDcEM7QUFBQSxZQUFDO0FBQUE7QUFBQSxjQUNDLFdBQVU7QUFBQSxjQUNWLE9BQU8sT0FBTyxhQUFhLElBQUk7QUFBQSxjQUMvQixVQUFVLENBQUMsTUFBTSxZQUFZLFFBQVEsRUFBRSxPQUFPLEtBQUs7QUFBQSxjQUVsRCxxQkFBVyxNQUFNLElBQUksQ0FBQyxNQUNyQiw0Q0FBQyxZQUFxQixPQUFPLEVBQUUsT0FDNUIsWUFBRSxXQURRLEVBQUUsS0FFZixDQUNEO0FBQUE7QUFBQSxVQUNIO0FBQUEsV0FDRjtBQUFBLFFBRUMsV0FBVyxlQUNWLDZDQUFDLFNBQUksV0FBVSxhQUNiO0FBQUEsc0RBQUMsVUFBSyxXQUFVLGVBQWMsdUNBQWU7QUFBQSxVQUM3QztBQUFBLFlBQUM7QUFBQTtBQUFBLGNBQ0MsV0FBVTtBQUFBLGNBQ1YsVUFBUTtBQUFBLGNBQ1IsT0FBTyxHQUFHLE9BQU8sV0FBVyxjQUFjLE9BQU8sU0FBUyxTQUFTLEVBQUUsR0FBRyxXQUFXLFdBQVc7QUFBQTtBQUFBLFVBQ2hHO0FBQUEsV0FDRjtBQUFBLFFBR0QsNkJBQTZCO0FBQUEsUUFFN0IsV0FBVyxlQUNSLHFCQUFxQixZQUFZLGFBQWEsU0FBUyxXQUN0RCxxQkFBcUIsY0FBYyxhQUFhLFNBQVMsY0FDMUQsNkNBQUMsU0FBSSxXQUFVLGdCQUNaO0FBQUEsaUJBQU8sSUFBSSxZQUNWLDRDQUFDLFNBQUksV0FBVSxnQkFBZSxLQUFLLE9BQU8sR0FBRyxXQUFXLEtBQUksaUJBQWdCLElBQzFFO0FBQUEsVUFDSiw2Q0FBQyxTQUFJLE9BQU8sRUFBRSxTQUFTLFFBQVEsZUFBZSxVQUFVLEtBQUssRUFBRSxHQUM3RDtBQUFBLHdEQUFDLFNBQUssaUJBQU8sSUFBSSxXQUFXLDhGQUFrQjtBQUFBLFlBQzlDLDRDQUFDLFNBQ0Msc0RBQUMsWUFBTyxXQUFVLHFCQUFvQixVQUFVLFFBQVEsU0FBUyxXQUFXLHVFQUU1RSxHQUNGO0FBQUEsYUFDRjtBQUFBLFdBQ0Y7QUFBQSxRQUdKLDRDQUFDLFFBQUcsT0FBTyxFQUFFLFFBQVEsR0FBRyxXQUFXLG1DQUFtQyxPQUFPLE9BQU8sR0FBRztBQUFBLFFBRXZGLDZDQUFDLFNBQUksV0FBVSxhQUNiO0FBQUEsc0RBQUMsVUFBSyxXQUFVLGVBQWMsa0RBQU07QUFBQSxVQUNwQztBQUFBLFlBQUM7QUFBQTtBQUFBLGNBQ0MsV0FBVTtBQUFBLGNBQ1YsT0FBTyxPQUFPLGFBQWEsUUFBUTtBQUFBLGNBQ25DLFVBQVUsQ0FBQyxNQUFNLFlBQVksWUFBWSxFQUFFLE9BQU8sS0FBSztBQUFBLGNBRXZEO0FBQUEsNERBQUMsWUFBTyxPQUFNLFFBQU8sNkVBQWE7QUFBQSxnQkFDbEMsNENBQUMsWUFBTyxPQUFNLGFBQVksZ0ZBQWdCO0FBQUEsZ0JBQzFDLDRDQUFDLFlBQU8sT0FBTSxZQUFXLHNDQUFJO0FBQUE7QUFBQTtBQUFBLFVBQy9CO0FBQUEsV0FDRjtBQUFBLFFBRUEsNkNBQUMsU0FBSSxXQUFVLGFBQ2I7QUFBQSxzREFBQyxVQUFLLFdBQVUsZUFBYyxrREFBTTtBQUFBLFVBQ3BDO0FBQUEsWUFBQztBQUFBO0FBQUEsY0FDQyxXQUFVO0FBQUEsY0FDVixPQUFPLE9BQU8sYUFBYSxXQUFXO0FBQUEsY0FDdEMsVUFBVSxDQUFDLE1BQU0sWUFBWSxlQUFlLEVBQUUsT0FBTyxLQUFLO0FBQUEsY0FFMUQ7QUFBQSw0REFBQyxZQUFPLE9BQU0sV0FBVSxtRkFBYztBQUFBLGdCQUN0Qyw0Q0FBQyxZQUFPLE9BQU0sUUFBTyx3REFBTztBQUFBLGdCQUM1Qiw0Q0FBQyxZQUFPLE9BQU0sYUFBWSxrREFBTTtBQUFBLGdCQUNoQyw0Q0FBQyxZQUFPLE9BQU0sWUFBVyxzQ0FBSTtBQUFBO0FBQUE7QUFBQSxVQUMvQjtBQUFBLFdBQ0Y7QUFBQSxRQUVBLDZDQUFDLFNBQUksV0FBVSxhQUNiO0FBQUEsc0RBQUMsVUFBSyxXQUFVLGVBQWMsdUVBQVk7QUFBQSxVQUMxQztBQUFBLFlBQUM7QUFBQTtBQUFBLGNBQ0MsV0FBVTtBQUFBLGNBQ1YsUUFBUSxhQUFhLGNBQWMsQ0FBQyxHQUFHLEtBQUssSUFBSTtBQUFBLGNBQ2hELGFBQVk7QUFBQSxjQUNaLFVBQVUsQ0FBQyxNQUNUO0FBQUEsZ0JBQ0U7QUFBQSxnQkFDQSxFQUFFLE9BQU8sTUFDTixNQUFNLEdBQUcsRUFDVCxJQUFJLENBQUMsTUFBTSxFQUFFLEtBQUssQ0FBQyxFQUNuQixPQUFPLE9BQU87QUFBQSxjQUNuQjtBQUFBO0FBQUEsVUFFSjtBQUFBLFdBQ0Y7QUFBQSxRQUVBLDZDQUFDLFNBQUksV0FBVSxhQUNiO0FBQUEsc0RBQUMsVUFBSyxXQUFVLGVBQWMsdUVBQVk7QUFBQSxVQUMxQztBQUFBLFlBQUM7QUFBQTtBQUFBLGNBQ0MsV0FBVTtBQUFBLGNBQ1YsUUFBUSxhQUFhLGVBQWUsQ0FBQyxHQUFHLEtBQUssSUFBSTtBQUFBLGNBQ2pELGFBQVk7QUFBQSxjQUNaLFVBQVUsQ0FBQyxNQUNUO0FBQUEsZ0JBQ0U7QUFBQSxnQkFDQSxFQUFFLE9BQU8sTUFDTixNQUFNLEdBQUcsRUFDVCxJQUFJLENBQUMsTUFBTSxFQUFFLEtBQUssQ0FBQyxFQUNuQixPQUFPLE9BQU87QUFBQSxjQUNuQjtBQUFBO0FBQUEsVUFFSjtBQUFBLFdBQ0Y7QUFBQSxRQUVBLDZDQUFDLFNBQUksV0FBVSxhQUNiO0FBQUEsc0RBQUMsVUFBSyxXQUFVLGVBQWMsNENBQUs7QUFBQSxVQUNuQztBQUFBLFlBQUM7QUFBQTtBQUFBLGNBQ0MsV0FBVTtBQUFBLGNBQ1YsT0FBTyxPQUFPLGFBQWEsb0JBQW9CLEVBQUU7QUFBQSxjQUNqRCxVQUFVLENBQUMsTUFBTSxZQUFZLG9CQUFvQixFQUFFLE9BQU8sS0FBSztBQUFBLGNBRS9EO0FBQUEsNERBQUMsWUFBTyxPQUFNLElBQUcsb0VBQVM7QUFBQSxnQkFDekIsTUFBTSxXQUFXLElBQUksQ0FBQyxPQUNyQiw0Q0FBQyxZQUFtQixPQUFPLEdBQUcsTUFDM0IsYUFBRyxRQUFRLEdBQUcsR0FBRyxLQUFLLEtBQUssR0FBRyxJQUFJLE1BQU0sR0FBRyxRQURqQyxHQUFHLEVBRWhCLENBQ0Q7QUFBQTtBQUFBO0FBQUEsVUFDSDtBQUFBLFdBQ0Y7QUFBQSxRQUVBLDZDQUFDLFNBQUksV0FBVSxhQUNiO0FBQUEsc0RBQUMsVUFBSyxXQUFVLGVBQWMsd0RBQU87QUFBQSxVQUNyQyw2Q0FBQyxTQUFJLFdBQVUsaUJBQ2I7QUFBQSx5REFBQyxXQUNDO0FBQUE7QUFBQSxnQkFBQztBQUFBO0FBQUEsa0JBQ0MsTUFBSztBQUFBLGtCQUNMLFNBQVMsUUFBUSxhQUFhLFNBQVM7QUFBQSxrQkFDdkMsVUFBVSxDQUFDLE1BQU0sWUFBWSxhQUFhLEVBQUUsT0FBTyxPQUFPO0FBQUE7QUFBQSxjQUM1RDtBQUFBLGNBQUc7QUFBQSxjQUFJO0FBQUEsZUFFVDtBQUFBLFlBQ0EsNkNBQUMsV0FDQztBQUFBO0FBQUEsZ0JBQUM7QUFBQTtBQUFBLGtCQUNDLE1BQUs7QUFBQSxrQkFDTCxTQUFTLFFBQVEsYUFBYSxhQUFhO0FBQUEsa0JBQzNDLFVBQVUsQ0FBQyxNQUFNLFlBQVksaUJBQWlCLEVBQUUsT0FBTyxPQUFPO0FBQUE7QUFBQSxjQUNoRTtBQUFBLGNBQUc7QUFBQSxjQUFJO0FBQUEsZUFFVDtBQUFBLFlBQ0EsNkNBQUMsV0FDQztBQUFBO0FBQUEsZ0JBQUM7QUFBQTtBQUFBLGtCQUNDLE1BQUs7QUFBQSxrQkFDTCxTQUFTLFFBQVEsYUFBYSxhQUFhO0FBQUEsa0JBQzNDLFVBQVUsQ0FBQyxNQUFNLFlBQVksaUJBQWlCLEVBQUUsT0FBTyxPQUFPO0FBQUE7QUFBQSxjQUNoRTtBQUFBLGNBQUc7QUFBQSxjQUFJO0FBQUEsZUFFVDtBQUFBLGFBQ0Y7QUFBQSxXQUNGO0FBQUEsUUFFQSw0Q0FBQyxTQUFJLFdBQVUsaUJBQ2Isc0RBQUMsWUFBTyxXQUFVLHFCQUFvQixVQUFVLFFBQVEsU0FBUyxhQUFhLHdEQUU5RSxHQUNGO0FBQUEsUUFFQSw0Q0FBQyxRQUFHLE9BQU8sRUFBRSxRQUFRLEdBQUcsV0FBVyxtQ0FBbUMsT0FBTyxPQUFPLEdBQUc7QUFBQSxRQUV2Riw2Q0FBQyxTQUFJLFdBQVUsYUFDYjtBQUFBLHNEQUFDLFVBQUssV0FBVSxlQUFjLGtEQUFNO0FBQUEsVUFDcEMsNkNBQUMsU0FBSSxXQUFVLGlCQUNiO0FBQUE7QUFBQSxjQUFDO0FBQUE7QUFBQSxnQkFDQyxXQUFVO0FBQUEsZ0JBQ1YsT0FBTyxFQUFFLFVBQVUsSUFBSTtBQUFBLGdCQUN2QixhQUFZO0FBQUEsZ0JBQ1osT0FBTztBQUFBLGdCQUNQLFVBQVUsQ0FBQyxNQUFNLGNBQWMsRUFBRSxPQUFPLEtBQUs7QUFBQTtBQUFBLFlBQy9DO0FBQUEsWUFDQTtBQUFBLGNBQUM7QUFBQTtBQUFBLGdCQUNDLFdBQVU7QUFBQSxnQkFDVixPQUFPLEVBQUUsTUFBTSxHQUFHLFVBQVUsSUFBSTtBQUFBLGdCQUNoQyxPQUFPO0FBQUEsZ0JBQ1AsVUFBVSxDQUFDLE1BQU0sWUFBWSxFQUFFLE9BQU8sS0FBSztBQUFBO0FBQUEsWUFDN0M7QUFBQSxZQUNBLDRDQUFDLFlBQU8sV0FBVSxhQUFZLFVBQVUsUUFBUSxTQUFTLFVBQVUsc0NBRW5FO0FBQUEsYUFDRjtBQUFBLFdBQ0Y7QUFBQSxRQUVBLDZDQUFDLFNBQUksV0FBVSxhQUNiO0FBQUEsc0RBQUMsVUFBSyxXQUFVLGVBQWMsd0RBQU87QUFBQSxVQUNyQyw2Q0FBQyxTQUFJLFdBQVUsaUJBQ2I7QUFBQTtBQUFBLGNBQUM7QUFBQTtBQUFBLGdCQUNDLFdBQVU7QUFBQSxnQkFDVixPQUFPLEVBQUUsVUFBVSxJQUFJO0FBQUEsZ0JBQ3ZCLE9BQU87QUFBQSxnQkFDUCxVQUFVLENBQUMsTUFBTSxpQkFBaUIsRUFBRSxPQUFPLEtBQW1DO0FBQUEsZ0JBRTlFO0FBQUEsOERBQUMsWUFBTyxPQUFNLFNBQVEsMEJBQUU7QUFBQSxrQkFDeEIsNENBQUMsWUFBTyxPQUFNLFNBQVEsMEJBQUU7QUFBQSxrQkFDeEIsNENBQUMsWUFBTyxPQUFNLFFBQU8sMEJBQUU7QUFBQTtBQUFBO0FBQUEsWUFDekI7QUFBQSxZQUNBO0FBQUEsY0FBQztBQUFBO0FBQUEsZ0JBQ0MsV0FBVTtBQUFBLGdCQUNWLE9BQU8sRUFBRSxNQUFNLEdBQUcsVUFBVSxJQUFJO0FBQUEsZ0JBQ2hDLGFBQVk7QUFBQSxnQkFDWixPQUFPO0FBQUEsZ0JBQ1AsVUFBVSxDQUFDLE1BQU0sbUJBQW1CLEVBQUUsT0FBTyxLQUFLO0FBQUE7QUFBQSxZQUNwRDtBQUFBLFlBQ0EsNENBQUMsWUFBTyxXQUFVLGFBQVksVUFBVSxRQUFRLFNBQVMsZUFBZSxzQ0FFeEU7QUFBQSxhQUNGO0FBQUEsV0FDRjtBQUFBLFNBQ0Y7QUFBQSxPQUNGO0FBQUEsSUFHRCxRQUFRLFlBQVksZUFDbkIsNkNBQUMsU0FBSSxXQUFVLGNBQ2I7QUFBQSxtREFBQyxTQUFJLFdBQVUsYUFDYjtBQUFBLG9EQUFDLFVBQUssV0FBVSxlQUFjLHdEQUFPO0FBQUEsUUFDckM7QUFBQSxVQUFDO0FBQUE7QUFBQSxZQUNDLFdBQVU7QUFBQSxZQUNWLE9BQU8sWUFBWTtBQUFBLFlBQ25CLGFBQVk7QUFBQSxZQUNaLFVBQVUsQ0FBQyxNQUFNLGVBQWUsRUFBRSxHQUFHLGFBQWEsa0JBQWtCLEVBQUUsT0FBTyxNQUFNLENBQUM7QUFBQTtBQUFBLFFBQ3RGO0FBQUEsU0FDRjtBQUFBLE1BQ0EsNkNBQUMsU0FBSSxXQUFVLGFBQ2I7QUFBQSxvREFBQyxVQUFLLFdBQVUsZUFBYyx5REFBYTtBQUFBLFFBQzNDO0FBQUEsVUFBQztBQUFBO0FBQUEsWUFDQyxXQUFVO0FBQUEsWUFDVixPQUFPLFlBQVk7QUFBQSxZQUNuQixVQUFVLENBQUMsTUFBTSxlQUFlLEVBQUUsR0FBRyxhQUFhLGVBQWUsRUFBRSxPQUFPLE1BQU0sQ0FBQztBQUFBLFlBRWpGO0FBQUEsMERBQUMsWUFBTyxPQUFNLElBQUcsdURBQVc7QUFBQSxjQUMzQixNQUFNLFFBQVEsSUFBSSxDQUFDLE1BQ2xCLDRDQUFDLFlBQWtCLE9BQU8sRUFBRSxJQUN6QixZQUFFLE9BQU8sR0FBRyxFQUFFLElBQUksS0FBSyxFQUFFLEVBQUUsTUFBTSxFQUFFLE1BRHpCLEVBQUUsRUFFZixDQUNEO0FBQUE7QUFBQTtBQUFBLFFBQ0g7QUFBQSxTQUNGO0FBQUEsTUFDQSw2Q0FBQyxTQUFJLFdBQVUsYUFDYjtBQUFBLG9EQUFDLFVBQUssV0FBVSxlQUFjLHFEQUFTO0FBQUEsUUFDdkMsNkNBQUMsV0FDQztBQUFBO0FBQUEsWUFBQztBQUFBO0FBQUEsY0FDQyxNQUFLO0FBQUEsY0FDTCxTQUFTLFlBQVk7QUFBQSxjQUNyQixVQUFVLENBQUMsTUFBTSxlQUFlLEVBQUUsR0FBRyxhQUFhLHVCQUF1QixFQUFFLE9BQU8sUUFBUSxDQUFDO0FBQUE7QUFBQSxVQUM3RjtBQUFBLFVBQUc7QUFBQSxVQUFJO0FBQUEsV0FFVDtBQUFBLFNBQ0Y7QUFBQSxNQUNBLDZDQUFDLFNBQUksV0FBVSxhQUNiO0FBQUEsb0RBQUMsVUFBSyxXQUFVLGVBQWMsMkRBQVU7QUFBQSxRQUN4QztBQUFBLFVBQUM7QUFBQTtBQUFBLFlBQ0MsV0FBVTtBQUFBLFlBQ1YsTUFBSztBQUFBLFlBQ0wsS0FBSztBQUFBLFlBQ0wsS0FBSztBQUFBLFlBQ0wsT0FBTyxZQUFZO0FBQUEsWUFDbkIsVUFBVSxDQUFDLE1BQU0sZUFBZSxFQUFFLEdBQUcsYUFBYSxvQkFBb0IsT0FBTyxFQUFFLE9BQU8sS0FBSyxLQUFLLElBQUksQ0FBQztBQUFBO0FBQUEsUUFDdkc7QUFBQSxTQUNGO0FBQUEsTUFDQSw2Q0FBQyxTQUFJLFdBQVUsYUFDYjtBQUFBLG9EQUFDLFVBQUssV0FBVSxlQUFjLDhEQUFRO0FBQUEsUUFDdEM7QUFBQSxVQUFDO0FBQUE7QUFBQSxZQUNDLFdBQVU7QUFBQSxZQUNWLE1BQUs7QUFBQSxZQUNMLEtBQUs7QUFBQSxZQUNMLEtBQUs7QUFBQSxZQUNMLE9BQU8sWUFBWTtBQUFBLFlBQ25CLFVBQVUsQ0FBQyxNQUFNLGVBQWUsRUFBRSxHQUFHLGFBQWEsZUFBZSxPQUFPLEVBQUUsT0FBTyxLQUFLLEtBQUssS0FBSyxDQUFDO0FBQUE7QUFBQSxRQUNuRztBQUFBLFNBQ0Y7QUFBQSxNQUNBLDRDQUFDLFNBQUksV0FBVSxpQkFDYixzREFBQyxZQUFPLFdBQVUscUJBQW9CLFVBQVUsUUFBUSxTQUFTLFlBQVksa0RBRTdFLEdBQ0Y7QUFBQSxPQUNGO0FBQUEsSUFHRCxRQUFRLGNBQ1AsNkNBQUMsU0FBSSxPQUFPLEVBQUUsU0FBUyxRQUFRLGVBQWUsVUFBVSxLQUFLLEdBQUcsR0FDOUQ7QUFBQSxtREFBQyxTQUFJLFdBQVUsY0FDYjtBQUFBLHFEQUFDLFlBQU87QUFBQTtBQUFBLFVBQVcsTUFBTSxVQUFVO0FBQUEsVUFBTztBQUFBLFdBQUM7QUFBQSxRQUMxQyxNQUFNLFVBQVUsV0FBVyxJQUMxQiw0Q0FBQyxTQUFJLE9BQU8sRUFBRSxTQUFTLEtBQUssR0FBRyxvSEFBaUIsSUFFaEQsTUFBTSxVQUFVLElBQUksQ0FBQyxNQUNuQjtBQUFBLFVBQUM7QUFBQTtBQUFBLFlBRUMsT0FBTztBQUFBLGNBQ0wsU0FBUztBQUFBLGNBQ1QsZ0JBQWdCO0FBQUEsY0FDaEIsWUFBWTtBQUFBLGNBQ1osU0FBUztBQUFBLGNBQ1QsY0FBYztBQUFBLGNBQ2QsWUFBWTtBQUFBLFlBQ2Q7QUFBQSxZQUVBO0FBQUEsMkRBQUMsU0FDQztBQUFBLDZEQUFDLFlBQU87QUFBQTtBQUFBLGtCQUFFLEVBQUU7QUFBQSxtQkFBRztBQUFBLGdCQUFTO0FBQUEsZ0JBQUcsRUFBRTtBQUFBLGdCQUFTO0FBQUEsZ0JBQUssNENBQUMsVUFBTSxZQUFFLFVBQVM7QUFBQSxnQkFDNUQsRUFBRSxTQUFTLFdBQU0sRUFBRSxNQUFNLEtBQUs7QUFBQSxpQkFDakM7QUFBQSxjQUNBLDZDQUFDLFNBQUksV0FBVSxpQkFDYjtBQUFBLDREQUFDLFlBQU8sV0FBVSxxQkFBb0IsU0FBUyxNQUFNLGVBQWUsRUFBRSxJQUFJLFVBQVUsR0FBRywwQkFFdkY7QUFBQSxnQkFDQSw0Q0FBQyxZQUFPLFdBQVUsb0JBQW1CLFNBQVMsTUFBTSxlQUFlLEVBQUUsSUFBSSxVQUFVLEdBQUcsMEJBRXRGO0FBQUEsaUJBQ0Y7QUFBQTtBQUFBO0FBQUEsVUFyQkssRUFBRTtBQUFBLFFBc0JULENBQ0Q7QUFBQSxTQUVMO0FBQUEsTUFFQSw2Q0FBQyxTQUFJLFdBQVUsY0FDYjtBQUFBLHFEQUFDLFlBQU87QUFBQTtBQUFBLFVBQVMsTUFBTSxTQUFTO0FBQUEsVUFBTztBQUFBLFdBQUM7QUFBQSxRQUN2QyxNQUFNLFNBQVMsV0FBVyxJQUN6Qiw0Q0FBQyxTQUFJLE9BQU8sRUFBRSxTQUFTLEtBQUssR0FBRyxvTEFBK0IsSUFFOUQsTUFBTSxTQUFTLElBQUksQ0FBQyxNQUNsQjtBQUFBLFVBQUM7QUFBQTtBQUFBLFlBRUMsT0FBTztBQUFBLGNBQ0wsU0FBUztBQUFBLGNBQ1QsZ0JBQWdCO0FBQUEsY0FDaEIsWUFBWTtBQUFBLGNBQ1osU0FBUztBQUFBLGNBQ1QsY0FBYztBQUFBLGNBQ2QsUUFBUTtBQUFBLFlBQ1Y7QUFBQSxZQUVBO0FBQUEsMkRBQUMsU0FDQztBQUFBLDREQUFDLFlBQVEsWUFBRSxVQUFTO0FBQUEsZ0JBQVM7QUFBQSxnQkFBRyw0Q0FBQyxVQUFNLFlBQUUsUUFBTztBQUFBLGdCQUFPO0FBQUEsZ0JBQVcsNENBQUMsVUFBTSxZQUFFLFdBQVU7QUFBQSxnQkFDckYsNkNBQUMsU0FBSSxPQUFPLEVBQUUsVUFBVSxJQUFJLFNBQVMsSUFBSSxHQUFHO0FBQUE7QUFBQSxrQkFBSyxFQUFFO0FBQUEsbUJBQWM7QUFBQSxpQkFDbkU7QUFBQSxjQUNBLDRDQUFDLFlBQU8sV0FBVSxhQUFZLFNBQVMsTUFBTSxjQUFjLEVBQUUsVUFBVSxFQUFFLE1BQU0sR0FBRyxzQ0FFbEY7QUFBQTtBQUFBO0FBQUEsVUFoQkssRUFBRTtBQUFBLFFBaUJULENBQ0Q7QUFBQSxTQUVMO0FBQUEsT0FDRjtBQUFBLEtBRUo7QUFHRixNQUFJLFVBQVU7QUFDWixXQUNFLDRDQUFDLFNBQUksV0FBVSxjQUNiLHNEQUFDLFNBQUksV0FBVSxvQkFBb0IsbUJBQVEsR0FDN0M7QUFBQSxFQUVKO0FBQ0EsU0FBTztBQUNUO0FBRU8sSUFBTSxTQUFTLENBQUMsU0FBUyxVQUFVLFlBQVk7QUFFL0MsU0FBUyxNQUFNLEtBQWdCO0FBQ3BDLE1BQUksT0FBTyxNQUFNLElBQUksT0FBTyxTQUFTLElBQUksRUFBRSxJQUFJLEdBQUcsQ0FBQyxHQUFHLHlCQUF5QjtBQUMvRSxRQUFNLElBQUksSUFBSSxPQUFPLEtBQUssRUFBRTtBQUM1QixRQUFNLGFBQWEsT0FBTyxJQUFJLFFBQVEsYUFBYSxJQUFJLElBQUksWUFBWSxJQUFJLElBQUk7QUFHL0UsTUFBSSxNQUFNO0FBQUEsSUFBTztBQUFBLElBQVEsTUFDdkIsSUFBSSxNQUFNO0FBQUEsTUFDUjtBQUFBLFFBQ0UsTUFBTTtBQUFBLFFBQ04sS0FBSztBQUFBLFFBQ0wsUUFBUTtBQUFBLFFBQ1IsUUFBUSxPQUFPLEVBQUUsWUFBWSxVQUFVLEtBQUs7QUFBQSxNQUM5QztBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE1BQUksTUFBTTtBQUFBLElBQU87QUFBQSxJQUFxQixNQUNwQyxJQUFJLE1BQU07QUFBQSxNQUNSO0FBQUEsUUFDRSxNQUFNO0FBQUEsUUFDTixJQUFJO0FBQUEsUUFDSixPQUFPO0FBQUEsUUFDUCxPQUFPLE1BQU0sRUFBRSxLQUFLO0FBQUEsUUFDcEIsUUFBUTtBQUFBLE1BQ1Y7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFHQSxNQUFJLE1BQU07QUFBQSxJQUFPO0FBQUEsSUFBb0IsTUFDbkMsSUFBSSxNQUFNO0FBQUEsTUFDUjtBQUFBLFFBQ0UsTUFBTTtBQUFBLFFBQ04sSUFBSTtBQUFBLFFBQ0osT0FBTztBQUFBLFFBQ1AsT0FBTyxNQUFNLEVBQUUsS0FBSztBQUFBLFFBQ3BCLFFBQVE7QUFBQSxRQUNSLFFBQVEsT0FBTyxFQUFFLFlBQVksVUFBVSxNQUFNO0FBQUEsTUFDL0M7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFDRjsiLAogICJuYW1lcyI6IFsicmVzIiwgImpzb24iXQp9Cg==

    return module.exports;
  }
});
