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
var STYLE_ID = "dsh-imbot/settings.css";
var STYLES = `
.imbot-root {
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 13px;
  color: var(--dsw-alias-text-primary, #1f2937);
  padding-bottom: 24px;
}
.imbot-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  border-bottom: 1px solid var(--dsw-alias-border-primary, rgba(128,128,128,0.22));
  padding-bottom: 12px;
}
.imbot-title { font-size: 16px; font-weight: 600; margin: 0 0 4px 0; }
.imbot-sub { font-size: 12px; opacity: 0.72; margin: 0; }
.imbot-tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.imbot-tab {
  padding: 6px 12px;
  border-radius: 6px;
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
  grid-template-columns: 220px 1fr;
  gap: 16px;
  min-height: 460px;
}
@media (max-width: 760px) {
  .imbot-layout { grid-template-columns: 1fr; }
}
.imbot-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-right: 1px solid var(--dsw-alias-border-primary, rgba(128,128,128,0.2));
  padding-right: 12px;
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
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
}
.imbot-item:hover {
  background: var(--dsw-alias-bg-hover, rgba(128,128,128,0.1));
}
.imbot-item.active {
  background: var(--dsw-alias-bg-active, rgba(79,110,247,0.14));
  border-color: var(--dsw-alias-brand-primary, #4f6ef7);
}
.imbot-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 8px;
}
.imbot-dot.connected { background: #22c55e; }
.imbot-dot.connecting, .imbot-dot.qr_required { background: #f59e0b; }
.imbot-dot.error { background: #ef4444; }
.imbot-dot.disabled, .imbot-dot.disconnected { background: #9ca3af; }
.imbot-card {
  border: 1px solid var(--dsw-alias-border-primary, rgba(128,128,128,0.22));
  border-radius: 10px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.imbot-row {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 10px;
  align-items: center;
}
.imbot-label { font-size: 12px; font-weight: 500; opacity: 0.85; }
.imbot-input, .imbot-select, .imbot-textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 6px 10px;
  border-radius: 6px;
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
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-primary, rgba(128,128,128,0.3));
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 12px;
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
  padding: 8px 10px;
  border-radius: 6px;
  background: rgba(79,110,247,0.08);
  line-height: 1.5;
}
.imbot-err {
  font-size: 12px;
  padding: 8px 10px;
  border-radius: 6px;
  background: rgba(239,68,68,0.12);
  color: #ef4444;
}
.imbot-qr-box {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  border-radius: 8px;
  border: 1px dashed var(--dsw-alias-border-primary, rgba(128,128,128,0.4));
}
.imbot-qr-img {
  width: 168px;
  height: 168px;
  border-radius: 6px;
  background: #fff;
  padding: 6px;
}
.imbot-badge {
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 99px;
  background: rgba(128,128,128,0.15);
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
function ImBotSettingsSection(props) {
  const connection = props.connection;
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-root", children: [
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
    tab === "channels" && draftChannel && descriptor && status && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "imbot-layout", children: [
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
}
var inject = ["slots", "locale", "connection"];
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "dsh-imbot: dictionaries");
  const t = ctx.locale.bind(NS);
  const connection = typeof ctx.get === "function" ? ctx.get("connection") : ctx.connection;
  ctx.slots.inject(
    "settings.section",
    () => ctx.slots.register(
      {
        name: "settings.section",
        id: "imbot",
        order: 60,
        label: () => t("nav"),
        locale: NS,
        inject: () => ({ connection })
      },
      ImBotSettingsSection
    )
  );
}
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL2NsaWVudC9pbmRleC50c3giXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCBSZWFjdCwgeyB1c2VDYWxsYmFjaywgdXNlRWZmZWN0LCB1c2VNZW1vLCB1c2VTdGF0ZSB9IGZyb20gJ3JlYWN0JztcbmltcG9ydCB0eXBlIHtcbiAgQ2hhbm5lbFN0YXR1c1NuYXBzaG90LFxuICBDaGF0QmluZGluZyxcbiAgSW1Cb3RDb25maWcsXG4gIFBlbmRpbmdBcHByb3ZhbFN1bW1hcnksXG4gIFBsYXRmb3JtRGVzY3JpcHRvcixcbiAgUGxhdGZvcm1JZCxcbiAgUXJMb2dpblN0YXRlLFxufSBmcm9tICcuLi9zaGFyZWQvdHlwZXMuanMnO1xuXG5jb25zdCBOUyA9ICdkc2gtaW1ib3QnO1xuY29uc3QgQVBJX0JBU0UgPSAnL2FwaS9pbWJvdCc7XG5cbmNvbnN0IHpoID0ge1xuICBuYXY6ICdJTSBcdTY3M0FcdTU2NjhcdTRFQkEnLFxuICB0aXRsZTogJ0lNIFx1NjczQVx1NTY2OFx1NEVCQVx1ODA1QVx1NTQwOFx1NjNBNVx1NTE2NSAoZHNoLWltYm90KScsXG4gIHN1YnRpdGxlOiAnXHU1QzA2XHU1RkFFXHU0RkUxXHUzMDAxXHU5OERFXHU0RTY2XHUzMDAxXHU0RjAxXHU1RkFFXHUzMDAxXHU5NDg5XHU5NDg5XHUzMDAxUVFcdTMwMDFUZWxlZ3JhbVx1MzAwMVdoYXRzQXBwXHUzMDAxU2xhY2tcdTMwMDFEaXNjb3JkXHUzMDAxTWF0cml4IFx1NjNBNVx1NTE2NSBEZWVwU2VlayBIYXJuZXNzJyxcbn07XG5cbmNvbnN0IGVuID0ge1xuICBuYXY6ICdJTSBCb3QnLFxuICB0aXRsZTogJ0lNIEJvdCBCcmlkZ2UgKGRzaC1pbWJvdCknLFxuICBzdWJ0aXRsZTogJ0Nvbm5lY3QgV2VDaGF0LCBGZWlzaHUsIFdlQ29tLCBEaW5nVGFsaywgUVEsIFRlbGVncmFtLCBXaGF0c0FwcCwgU2xhY2ssIERpc2NvcmQgJiBNYXRyaXggdG8gRFNIJyxcbn07XG5cbmludGVyZmFjZSBBcGlTdGF0ZVBheWxvYWQge1xuICBjb25maWc6IEltQm90Q29uZmlnO1xuICBzdGF0dXNlczogUmVjb3JkPFBsYXRmb3JtSWQsIENoYW5uZWxTdGF0dXNTbmFwc2hvdD47XG4gIGJpbmRpbmdzOiBDaGF0QmluZGluZ1tdO1xuICBhcHByb3ZhbHM6IFBlbmRpbmdBcHByb3ZhbFN1bW1hcnlbXTtcbiAgZGVzY3JpcHRvcnM6IFBsYXRmb3JtRGVzY3JpcHRvcltdO1xuICB3b3Jrc3BhY2VzOiBBcnJheTx7IGlkOiBzdHJpbmc7IHBhdGg6IHN0cmluZzsgdGl0bGU/OiBzdHJpbmcgfT47XG4gIHByZXNldHM6IEFycmF5PHsgaWQ6IHN0cmluZzsgbmFtZT86IHN0cmluZyB9PjtcbiAgZGVmYXVsdE1vZGVsPzogeyBwcm92aWRlcjogc3RyaW5nOyBtb2RlbDogc3RyaW5nIH07XG59XG5cbmNvbnN0IFNUWUxFX0lEID0gJ2RzaC1pbWJvdC9zZXR0aW5ncy5jc3MnO1xuY29uc3QgU1RZTEVTID0gYFxuLmltYm90LXJvb3Qge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBnYXA6IDE2cHg7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgY29sb3I6IHZhcigtLWRzdy1hbGlhcy10ZXh0LXByaW1hcnksICMxZjI5MzcpO1xuICBwYWRkaW5nLWJvdHRvbTogMjRweDtcbn1cbi5pbWJvdC1oZWFkZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gIGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0O1xuICBnYXA6IDEycHg7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLXByaW1hcnksIHJnYmEoMTI4LDEyOCwxMjgsMC4yMikpO1xuICBwYWRkaW5nLWJvdHRvbTogMTJweDtcbn1cbi5pbWJvdC10aXRsZSB7IGZvbnQtc2l6ZTogMTZweDsgZm9udC13ZWlnaHQ6IDYwMDsgbWFyZ2luOiAwIDAgNHB4IDA7IH1cbi5pbWJvdC1zdWIgeyBmb250LXNpemU6IDEycHg7IG9wYWNpdHk6IDAuNzI7IG1hcmdpbjogMDsgfVxuLmltYm90LXRhYnMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBnYXA6IDZweDtcbiAgZmxleC13cmFwOiB3cmFwO1xufVxuLmltYm90LXRhYiB7XG4gIHBhZGRpbmc6IDZweCAxMnB4O1xuICBib3JkZXItcmFkaXVzOiA2cHg7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItcHJpbWFyeSwgcmdiYSgxMjgsMTI4LDEyOCwwLjI1KSk7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICBjb2xvcjogaW5oZXJpdDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBmb250LXNpemU6IDEycHg7XG59XG4uaW1ib3QtdGFiLmFjdGl2ZSB7XG4gIGJhY2tncm91bmQ6IHZhcigtLWRzdy1hbGlhcy1icmFuZC1wcmltYXJ5LCAjNGY2ZWY3KTtcbiAgYm9yZGVyLWNvbG9yOiB2YXIoLS1kc3ctYWxpYXMtYnJhbmQtcHJpbWFyeSwgIzRmNmVmNyk7XG4gIGNvbG9yOiAjZmZmO1xufVxuLmltYm90LWxheW91dCB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMjIwcHggMWZyO1xuICBnYXA6IDE2cHg7XG4gIG1pbi1oZWlnaHQ6IDQ2MHB4O1xufVxuQG1lZGlhIChtYXgtd2lkdGg6IDc2MHB4KSB7XG4gIC5pbWJvdC1sYXlvdXQgeyBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjsgfVxufVxuLmltYm90LWxpc3Qge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBnYXA6IDZweDtcbiAgYm9yZGVyLXJpZ2h0OiAxcHggc29saWQgdmFyKC0tZHN3LWFsaWFzLWJvcmRlci1wcmltYXJ5LCByZ2JhKDEyOCwxMjgsMTI4LDAuMikpO1xuICBwYWRkaW5nLXJpZ2h0OiAxMnB4O1xufVxuLmltYm90LWdyb3VwLWxhYmVsIHtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBmb250LXdlaWdodDogNjAwO1xuICBvcGFjaXR5OiAwLjY7XG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gIG1hcmdpbjogOHB4IDRweCAycHg7XG59XG4uaW1ib3QtaXRlbSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgcGFkZGluZzogOHB4IDEwcHg7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgYm9yZGVyOiAxcHggc29saWQgdHJhbnNwYXJlbnQ7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICBjb2xvcjogaW5oZXJpdDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICB0ZXh0LWFsaWduOiBsZWZ0O1xufVxuLmltYm90LWl0ZW06aG92ZXIge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctaG92ZXIsIHJnYmEoMTI4LDEyOCwxMjgsMC4xKSk7XG59XG4uaW1ib3QtaXRlbS5hY3RpdmUge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctYWN0aXZlLCByZ2JhKDc5LDExMCwyNDcsMC4xNCkpO1xuICBib3JkZXItY29sb3I6IHZhcigtLWRzdy1hbGlhcy1icmFuZC1wcmltYXJ5LCAjNGY2ZWY3KTtcbn1cbi5pbWJvdC1kb3Qge1xuICB3aWR0aDogOHB4O1xuICBoZWlnaHQ6IDhweDtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gIG1hcmdpbi1yaWdodDogOHB4O1xufVxuLmltYm90LWRvdC5jb25uZWN0ZWQgeyBiYWNrZ3JvdW5kOiAjMjJjNTVlOyB9XG4uaW1ib3QtZG90LmNvbm5lY3RpbmcsIC5pbWJvdC1kb3QucXJfcmVxdWlyZWQgeyBiYWNrZ3JvdW5kOiAjZjU5ZTBiOyB9XG4uaW1ib3QtZG90LmVycm9yIHsgYmFja2dyb3VuZDogI2VmNDQ0NDsgfVxuLmltYm90LWRvdC5kaXNhYmxlZCwgLmltYm90LWRvdC5kaXNjb25uZWN0ZWQgeyBiYWNrZ3JvdW5kOiAjOWNhM2FmOyB9XG4uaW1ib3QtY2FyZCB7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWRzdy1hbGlhcy1ib3JkZXItcHJpbWFyeSwgcmdiYSgxMjgsMTI4LDEyOCwwLjIyKSk7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gIHBhZGRpbmc6IDE0cHg7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGdhcDogMTJweDtcbn1cbi5pbWJvdC1yb3cge1xuICBkaXNwbGF5OiBncmlkO1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDE1MHB4IDFmcjtcbiAgZ2FwOiAxMHB4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuLmltYm90LWxhYmVsIHsgZm9udC1zaXplOiAxMnB4OyBmb250LXdlaWdodDogNTAwOyBvcGFjaXR5OiAwLjg1OyB9XG4uaW1ib3QtaW5wdXQsIC5pbWJvdC1zZWxlY3QsIC5pbWJvdC10ZXh0YXJlYSB7XG4gIHdpZHRoOiAxMDAlO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBwYWRkaW5nOiA2cHggMTBweDtcbiAgYm9yZGVyLXJhZGl1czogNnB4O1xuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLXByaW1hcnksIHJnYmEoMTI4LDEyOCwxMjgsMC4zMikpO1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYmctaW5wdXQsIHRyYW5zcGFyZW50KTtcbiAgY29sb3I6IGluaGVyaXQ7XG4gIGZvbnQtc2l6ZTogMTJweDtcbn1cbi5pbWJvdC1hY3Rpb25zIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZ2FwOiA4cHg7XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cbi5pbWJvdC1idG4ge1xuICBwYWRkaW5nOiA2cHggMTJweDtcbiAgYm9yZGVyLXJhZGl1czogNnB4O1xuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLXByaW1hcnksIHJnYmEoMTI4LDEyOCwxMjgsMC4zKSk7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICBjb2xvcjogaW5oZXJpdDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBmb250LXNpemU6IDEycHg7XG59XG4uaW1ib3QtYnRuLnByaW1hcnkge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1kc3ctYWxpYXMtYnJhbmQtcHJpbWFyeSwgIzRmNmVmNyk7XG4gIGJvcmRlci1jb2xvcjogdmFyKC0tZHN3LWFsaWFzLWJyYW5kLXByaW1hcnksICM0ZjZlZjcpO1xuICBjb2xvcjogI2ZmZjtcbn1cbi5pbWJvdC1idG4uZGFuZ2VyIHtcbiAgYmFja2dyb3VuZDogI2VmNDQ0NDtcbiAgYm9yZGVyLWNvbG9yOiAjZWY0NDQ0O1xuICBjb2xvcjogI2ZmZjtcbn1cbi5pbWJvdC1idG46ZGlzYWJsZWQgeyBvcGFjaXR5OiAwLjU7IGN1cnNvcjogbm90LWFsbG93ZWQ7IH1cbi5pbWJvdC1oaW50IHtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBwYWRkaW5nOiA4cHggMTBweDtcbiAgYm9yZGVyLXJhZGl1czogNnB4O1xuICBiYWNrZ3JvdW5kOiByZ2JhKDc5LDExMCwyNDcsMC4wOCk7XG4gIGxpbmUtaGVpZ2h0OiAxLjU7XG59XG4uaW1ib3QtZXJyIHtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBwYWRkaW5nOiA4cHggMTBweDtcbiAgYm9yZGVyLXJhZGl1czogNnB4O1xuICBiYWNrZ3JvdW5kOiByZ2JhKDIzOSw2OCw2OCwwLjEyKTtcbiAgY29sb3I6ICNlZjQ0NDQ7XG59XG4uaW1ib3QtcXItYm94IHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiAxNHB4O1xuICBwYWRkaW5nOiAxMnB4O1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIGJvcmRlcjogMXB4IGRhc2hlZCB2YXIoLS1kc3ctYWxpYXMtYm9yZGVyLXByaW1hcnksIHJnYmEoMTI4LDEyOCwxMjgsMC40KSk7XG59XG4uaW1ib3QtcXItaW1nIHtcbiAgd2lkdGg6IDE2OHB4O1xuICBoZWlnaHQ6IDE2OHB4O1xuICBib3JkZXItcmFkaXVzOiA2cHg7XG4gIGJhY2tncm91bmQ6ICNmZmY7XG4gIHBhZGRpbmc6IDZweDtcbn1cbi5pbWJvdC1iYWRnZSB7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgcGFkZGluZzogMnB4IDdweDtcbiAgYm9yZGVyLXJhZGl1czogOTlweDtcbiAgYmFja2dyb3VuZDogcmdiYSgxMjgsMTI4LDEyOCwwLjE1KTtcbn1cbmA7XG5cbmZ1bmN0aW9uIGluamVjdFN0eWxlcygpOiB2b2lkIHtcbiAgaWYgKHR5cGVvZiBkb2N1bWVudCA9PT0gJ3VuZGVmaW5lZCcpIHJldHVybjtcbiAgaWYgKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoYHN0eWxlW2RhdGEtcGx1Z2luLWNzcz1cIiR7U1RZTEVfSUR9XCJdYCkpIHJldHVybjtcbiAgY29uc3QgdGFnID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3R5bGUnKTtcbiAgdGFnLmRhdGFzZXQucGx1Z2luID0gTlM7XG4gIHRhZy5kYXRhc2V0LnBsdWdpbkNzcyA9IFNUWUxFX0lEO1xuICB0YWcudGV4dENvbnRlbnQgPSBTVFlMRVM7XG4gIGRvY3VtZW50LmhlYWQuYXBwZW5kQ2hpbGQodGFnKTtcbn1cblxuaW50ZXJmYWNlIENsaWVudENvbm5lY3Rpb25MaWtlIHtcbiAgcnBjPzoge1xuICAgIGNhbGwoXG4gICAgICBjaGFubmVsOiBzdHJpbmcsXG4gICAgICBlbmRwb2ludDogc3RyaW5nLFxuICAgICAgcGF5bG9hZDogdW5rbm93bixcbiAgICApOiBQcm9taXNlPHsgb2s6IHRydWU7IHZhbHVlOiB1bmtub3duIH0gfCB7IG9rOiBmYWxzZTsgZXJyb3I6IHsgbWVzc2FnZT86IHN0cmluZyB9IH0+O1xuICB9O1xufVxuXG4vKipcbiAqIENyb3NzLXN1cmZhY2UgaG9zdCBjYWxsZXI6XG4gKiAxKSBPZmZpY2lhbCBEU0ggQ29ubmVjdGlvbiBSUEMgKGBjb25uZWN0aW9uLnJwYy5jYWxsKCcvaW1ib3QnLCBlbmRwb2ludCwgcGF5bG9hZClgKSAtPiB3b3JrcyBvbiBXZWIgJiBEZXNrdG9wIEVsZWN0cm9uXG4gKiAyKSBEU0ggMC4yLjIrIENvbm5lY3Rpb24gRmV0Y2ggKGBQT1NUIC9hcGkvaW1ib3QucnBjYClcbiAqIDMpIERpcmVjdCBgaHR0cFNlcnZlcmAgUkVTVCBmYWxsYmFjayAoYC9hcGkvaW1ib3QvLi4uYClcbiAqL1xuYXN5bmMgZnVuY3Rpb24gY2FsbEhvc3Q8VD4oXG4gIGNvbm5lY3Rpb246IENsaWVudENvbm5lY3Rpb25MaWtlIHwgdW5kZWZpbmVkLFxuICBlbmRwb2ludDogc3RyaW5nLFxuICBwYXlsb2FkOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPixcbiAgcmVzdEZhbGxiYWNrOiB7IHBhdGg6IHN0cmluZzsgbWV0aG9kPzogc3RyaW5nOyBib2R5PzogdW5rbm93biB9LFxuKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IGVycm9yczogc3RyaW5nW10gPSBbXTtcblxuICAvLyAxLiBQcmltYXJ5OiBEU0ggQ29ubmVjdGlvbiBGZXRjaCByb3V0ZSAoL2FwaS9pbWJvdC5ycGMpIFx1MjAxNCB2ZXJpZmllZCBsaXZlIG9uIERTSCAwLjIuMisgRGVza3RvcCAmIFdlYlxuICB0cnkge1xuICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKCcvYXBpL2ltYm90LnJwYycsIHtcbiAgICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgICAgaGVhZGVyczogeyAnY29udGVudC10eXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGVuZHBvaW50LCBwYXlsb2FkIH0pLFxuICAgIH0pO1xuICAgIGlmIChyZXMuc3RhdHVzICE9PSA0MDQgJiYgcmVzLnN0YXR1cyAhPT0gNDA1KSB7XG4gICAgICBjb25zdCBqc29uID0gKGF3YWl0IHJlcy5qc29uKCkpIGFzIHsgb2s/OiBib29sZWFuOyB2YWx1ZT86IFQ7IGVycm9yPzogeyBtZXNzYWdlPzogc3RyaW5nIH0gfTtcbiAgICAgIGlmICghcmVzLm9rIHx8ICFqc29uLm9rKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihqc29uLmVycm9yPy5tZXNzYWdlIHx8IGBIVFRQICR7cmVzLnN0YXR1c31gKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBqc29uLnZhbHVlIGFzIFQ7XG4gICAgfVxuICAgIGVycm9ycy5wdXNoKGBmZXRjaCgvYXBpL2ltYm90LnJwYyk6IEhUVFAgJHtyZXMuc3RhdHVzfWApO1xuICB9IGNhdGNoIChlcnIpIHtcbiAgICBjb25zdCBtc2cgPSBlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycik7XG4gICAgaWYgKCFtc2cuaW5jbHVkZXMoJ0hUVFAgNDA0JykgJiYgIW1zZy5pbmNsdWRlcygnSFRUUCA0MDUnKSkge1xuICAgICAgdGhyb3cgZXJyO1xuICAgIH1cbiAgICBlcnJvcnMucHVzaChgZmV0Y2goL2FwaS9pbWJvdC5ycGMpOiAke21zZ31gKTtcbiAgfVxuXG4gIC8vIDIuIEZhbGxiYWNrOiBPZmZpY2lhbCBEU0ggQ29ubmVjdGlvbiBSUEMgKC9pbWJvdClcbiAgaWYgKGNvbm5lY3Rpb24/LnJwYz8uY2FsbCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBjb25uZWN0aW9uLnJwYy5jYWxsKCcvaW1ib3QnLCBlbmRwb2ludCwgcGF5bG9hZCk7XG4gICAgICBpZiAocmVzICYmIHJlcy5vaykgcmV0dXJuIHJlcy52YWx1ZSBhcyBUO1xuICAgICAgY29uc3QgZXJyTXNnID0gcmVzICYmICFyZXMub2sgPyByZXMuZXJyb3I/Lm1lc3NhZ2UgfHwgJ1JQQyBlcnJvcicgOiAnSW52YWxpZCBSUEMgcmVzcG9uc2UnO1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGVyck1zZyk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBjb25zdCBtc2cgPSBlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycik7XG4gICAgICBpZiAoIW1zZy5pbmNsdWRlcygnSFRUUCA0MDQnKSAmJiAhbXNnLmluY2x1ZGVzKCdIVFRQIDQwNScpICYmICFtc2cuaW5jbHVkZXMoJ3RyYW5zcG9ydCBmYWlsdXJlJykpIHtcbiAgICAgICAgdGhyb3cgZXJyO1xuICAgICAgfVxuICAgICAgZXJyb3JzLnB1c2goYHJwYygvaW1ib3QvJHtlbmRwb2ludH0pOiAke21zZ31gKTtcbiAgICB9XG4gIH1cblxuICAvLyAzLiBGYWxsYmFjazogRGlyZWN0IGh0dHBTZXJ2ZXIgUkVTVCAoL2FwaS9pbWJvdC8qKVxuICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChgJHtBUElfQkFTRX0ke3Jlc3RGYWxsYmFjay5wYXRofWAsIHtcbiAgICBtZXRob2Q6IHJlc3RGYWxsYmFjay5tZXRob2QgPz8gJ0dFVCcsXG4gICAgaGVhZGVyczogeyAnY29udGVudC10eXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0sXG4gICAgLi4uKHJlc3RGYWxsYmFjay5ib2R5ICE9PSB1bmRlZmluZWQgPyB7IGJvZHk6IEpTT04uc3RyaW5naWZ5KHJlc3RGYWxsYmFjay5ib2R5KSB9IDoge30pLFxuICB9KTtcbiAgY29uc3QgdGV4dCA9IGF3YWl0IHJlcy50ZXh0KCk7XG4gIGxldCBqc29uOiB7IG9rPzogYm9vbGVhbjsgZGF0YT86IFQ7IGVycm9yPzogc3RyaW5nOyBtZXNzYWdlPzogc3RyaW5nIH07XG4gIHRyeSB7XG4gICAganNvbiA9IEpTT04ucGFyc2UodGV4dCkgYXMgeyBvaz86IGJvb2xlYW47IGRhdGE/OiBUOyBlcnJvcj86IHN0cmluZzsgbWVzc2FnZT86IHN0cmluZyB9O1xuICB9IGNhdGNoIHtcbiAgICBjb25zdCBkZXRhaWwgPSBlcnJvcnMubGVuZ3RoID4gMCA/IGAgKCR7ZXJyb3JzLmpvaW4oJyB8ICcpfSlgIDogJyc7XG4gICAgdGhyb3cgbmV3IEVycm9yKGBIVFRQICR7cmVzLnN0YXR1c306ICR7dGV4dC5zbGljZSgwLCAxMjApIHx8IHJlcy5zdGF0dXNUZXh0fSR7ZGV0YWlsfWApO1xuICB9XG4gIGlmICghcmVzLm9rIHx8ICFqc29uLm9rKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKGpzb24uZXJyb3IgfHwganNvbi5tZXNzYWdlIHx8IGBIVFRQICR7cmVzLnN0YXR1c31gKTtcbiAgfVxuICByZXR1cm4ganNvbi5kYXRhIGFzIFQ7XG59XG5cbmNvbnN0IFNUQVRFX0xBQkVMUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgY29ubmVjdGVkOiAnXHU1REYyXHU4RkRFXHU2M0E1JyxcbiAgY29ubmVjdGluZzogJ1x1OEZERVx1NjNBNVx1NEUyRCcsXG4gIHFyX3JlcXVpcmVkOiAnXHU1Rjg1XHU2MjZCXHU3ODAxJyxcbiAgZXJyb3I6ICdcdTVGMDJcdTVFMzgnLFxuICBkaXNjb25uZWN0ZWQ6ICdcdTY3MkFcdThGREVcdTYzQTUnLFxuICBkaXNhYmxlZDogJ1x1NjcyQVx1NTQyRlx1NzUyOCcsXG59O1xuXG5mdW5jdGlvbiBJbUJvdFNldHRpbmdzU2VjdGlvbihwcm9wczogeyBjb25uZWN0aW9uPzogQ2xpZW50Q29ubmVjdGlvbkxpa2UgfSkge1xuICBjb25zdCBjb25uZWN0aW9uID0gcHJvcHMuY29ubmVjdGlvbjtcbiAgY29uc3QgW3RhYiwgc2V0VGFiXSA9IHVzZVN0YXRlPCdjaGFubmVscycgfCAnZ2xvYmFsJyB8ICdzZXNzaW9ucyc+KCdjaGFubmVscycpO1xuICBjb25zdCBbc2VsZWN0ZWRQbGF0Zm9ybSwgc2V0U2VsZWN0ZWRQbGF0Zm9ybV0gPSB1c2VTdGF0ZTxQbGF0Zm9ybUlkPignd2VjaGF0Jyk7XG4gIGNvbnN0IFtzdGF0ZSwgc2V0U3RhdGVdID0gdXNlU3RhdGU8QXBpU3RhdGVQYXlsb2FkIHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IFtkcmFmdENoYW5uZWwsIHNldERyYWZ0Q2hhbm5lbF0gPSB1c2VTdGF0ZTxSZWNvcmQ8c3RyaW5nLCBhbnk+IHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IFtkcmFmdEdsb2JhbCwgc2V0RHJhZnRHbG9iYWxdID0gdXNlU3RhdGU8SW1Cb3RDb25maWdbJ2dsb2JhbCddIHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IFtsb2FkaW5nLCBzZXRMb2FkaW5nXSA9IHVzZVN0YXRlKHRydWUpO1xuICBjb25zdCBbc2F2aW5nLCBzZXRTYXZpbmddID0gdXNlU3RhdGUoZmFsc2UpO1xuICBjb25zdCBbbm90aWNlLCBzZXROb3RpY2VdID0gdXNlU3RhdGU8c3RyaW5nIHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IFtlcnJvciwgc2V0RXJyb3JdID0gdXNlU3RhdGU8c3RyaW5nIHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IFt0ZXN0Q2hhdElkLCBzZXRUZXN0Q2hhdElkXSA9IHVzZVN0YXRlKCcnKTtcbiAgY29uc3QgW3Rlc3RUZXh0LCBzZXRUZXN0VGV4dF0gPSB1c2VTdGF0ZSgnXHVEODNEXHVEQzRCIFx1NEY2MFx1NTk3RFx1RkYwQ1x1OEZEOVx1NjYyRlx1Njc2NVx1ODFFQSBEZWVwU2VlayBIYXJuZXNzIChkc2gtaW1ib3QpIFx1NzY4NFx1NkQ0Qlx1OEJENVx1NkQ4OFx1NjA2Rlx1RkYwMScpO1xuICBjb25zdCBbdGVzdE1lZGlhS2luZCwgc2V0VGVzdE1lZGlhS2luZF0gPSB1c2VTdGF0ZTwnaW1hZ2UnIHwgJ3ZvaWNlJyB8ICdmaWxlJz4oJ2ltYWdlJyk7XG4gIGNvbnN0IFt0ZXN0TWVkaWFUYXJnZXQsIHNldFRlc3RNZWRpYVRhcmdldF0gPSB1c2VTdGF0ZSgnJyk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpbmplY3RTdHlsZXMoKTtcbiAgfSwgW10pO1xuXG4gIGNvbnN0IHJlZnJlc2ggPSB1c2VDYWxsYmFjayhhc3luYyAoc3luY0RyYWZ0cyA9IGZhbHNlKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsSG9zdDxBcGlTdGF0ZVBheWxvYWQ+KGNvbm5lY3Rpb24sICdzdGF0ZScsIHt9LCB7IHBhdGg6ICcvc3RhdGUnLCBtZXRob2Q6ICdHRVQnIH0pO1xuICAgICAgc2V0U3RhdGUoZGF0YSk7XG4gICAgICBpZiAoc3luY0RyYWZ0cykge1xuICAgICAgICBzZXREcmFmdEdsb2JhbCh7IC4uLmRhdGEuY29uZmlnLmdsb2JhbCB9KTtcbiAgICAgICAgc2V0RHJhZnRDaGFubmVsKHsgLi4uKGRhdGEuY29uZmlnLmNoYW5uZWxzW3NlbGVjdGVkUGxhdGZvcm1dIGFzIFJlY29yZDxzdHJpbmcsIGFueT4pIH0pO1xuICAgICAgfVxuICAgICAgc2V0RXJyb3IobnVsbCk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBzZXRFcnJvcihlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycikpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRMb2FkaW5nKGZhbHNlKTtcbiAgICB9XG4gIH0sIFtjb25uZWN0aW9uLCBzZWxlY3RlZFBsYXRmb3JtXSk7XG5cbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICB2b2lkIHJlZnJlc2godHJ1ZSk7XG4gICAgY29uc3QgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB7XG4gICAgICB2b2lkIHJlZnJlc2goZmFsc2UpO1xuICAgIH0sIDMwMDApO1xuICAgIHJldHVybiAoKSA9PiBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfSwgW3JlZnJlc2hdKTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmIChzdGF0ZSkge1xuICAgICAgc2V0RHJhZnRDaGFubmVsKHsgLi4uKHN0YXRlLmNvbmZpZy5jaGFubmVsc1tzZWxlY3RlZFBsYXRmb3JtXSBhcyBSZWNvcmQ8c3RyaW5nLCBhbnk+KSB9KTtcbiAgICAgIHNldE5vdGljZShudWxsKTtcbiAgICB9XG4gIH0sIFtzZWxlY3RlZFBsYXRmb3JtLCBzdGF0ZT8uY29uZmlnLmNoYW5uZWxzW3NlbGVjdGVkUGxhdGZvcm1dPy5tb2RlXSk7XG5cbiAgY29uc3Qgc2VsZWN0UGxhdGZvcm0gPSAocDogUGxhdGZvcm1JZCkgPT4ge1xuICAgIHNldFNlbGVjdGVkUGxhdGZvcm0ocCk7XG4gICAgaWYgKHN0YXRlKSB7XG4gICAgICBzZXREcmFmdENoYW5uZWwoeyAuLi4oc3RhdGUuY29uZmlnLmNoYW5uZWxzW3BdIGFzIFJlY29yZDxzdHJpbmcsIGFueT4pIH0pO1xuICAgIH1cbiAgICBzZXROb3RpY2UobnVsbCk7XG4gICAgc2V0RXJyb3IobnVsbCk7XG4gIH07XG5cbiAgY29uc3QgZGVzY3JpcHRvciA9IHVzZU1lbW8oXG4gICAgKCkgPT4gc3RhdGU/LmRlc2NyaXB0b3JzLmZpbmQoKGQpID0+IGQuaWQgPT09IHNlbGVjdGVkUGxhdGZvcm0pLFxuICAgIFtzdGF0ZSwgc2VsZWN0ZWRQbGF0Zm9ybV0sXG4gICk7XG4gIGNvbnN0IHN0YXR1cyA9IHN0YXRlPy5zdGF0dXNlc1tzZWxlY3RlZFBsYXRmb3JtXTtcblxuICBjb25zdCB1cGRhdGVGaWVsZCA9IChrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pID0+IHtcbiAgICBzZXREcmFmdENoYW5uZWwoKHByZXYpID0+IChwcmV2ID8geyAuLi5wcmV2LCBba2V5XTogdmFsdWUgfSA6IHByZXYpKTtcbiAgfTtcblxuICBjb25zdCBzYXZlQ2hhbm5lbCA9IGFzeW5jICgpID0+IHtcbiAgICBpZiAoIWRyYWZ0Q2hhbm5lbCkgcmV0dXJuO1xuICAgIHNldFNhdmluZyh0cnVlKTtcbiAgICBzZXRFcnJvcihudWxsKTtcbiAgICBzZXROb3RpY2UobnVsbCk7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0KFxuICAgICAgICBjb25uZWN0aW9uLFxuICAgICAgICAnY2hhbm5lbC51cGRhdGUnLFxuICAgICAgICB7IHBsYXRmb3JtOiBzZWxlY3RlZFBsYXRmb3JtLCBwYXRjaDogZHJhZnRDaGFubmVsIH0sXG4gICAgICAgIHsgcGF0aDogYC9jaGFubmVscy8ke3NlbGVjdGVkUGxhdGZvcm19YCwgbWV0aG9kOiAnUFVUJywgYm9keTogZHJhZnRDaGFubmVsIH0sXG4gICAgICApO1xuICAgICAgc2V0Tm90aWNlKGBcdTVERjJcdTRGRERcdTVCNTggJHtkZXNjcmlwdG9yPy5uYW1lWmggPz8gc2VsZWN0ZWRQbGF0Zm9ybX0gXHU5MTREXHU3RjZFXHU1RTc2XHU1NDBDXHU2QjY1XHU4RkQwXHU4ODRDXHU3MkI2XHU2MDAxXHUzMDAyYCk7XG4gICAgICBhd2FpdCByZWZyZXNoKHRydWUpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgc2V0RXJyb3IoZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0U2F2aW5nKGZhbHNlKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgdG9nZ2xlQ2hhbm5lbCA9IGFzeW5jIChzdGFydDogYm9vbGVhbikgPT4ge1xuICAgIHNldFNhdmluZyh0cnVlKTtcbiAgICBzZXRFcnJvcihudWxsKTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3QoXG4gICAgICAgIGNvbm5lY3Rpb24sXG4gICAgICAgIHN0YXJ0ID8gJ2NoYW5uZWwuc3RhcnQnIDogJ2NoYW5uZWwuc3RvcCcsXG4gICAgICAgIHsgcGxhdGZvcm06IHNlbGVjdGVkUGxhdGZvcm0gfSxcbiAgICAgICAgeyBwYXRoOiBgL2NoYW5uZWxzLyR7c2VsZWN0ZWRQbGF0Zm9ybX0vJHtzdGFydCA/ICdzdGFydCcgOiAnc3RvcCd9YCwgbWV0aG9kOiAnUE9TVCcgfSxcbiAgICAgICk7XG4gICAgICBhd2FpdCByZWZyZXNoKHRydWUpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgc2V0RXJyb3IoZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0U2F2aW5nKGZhbHNlKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgdHJpZ2dlclFyID0gYXN5bmMgKCkgPT4ge1xuICAgIHNldFNhdmluZyh0cnVlKTtcbiAgICBzZXRFcnJvcihudWxsKTtcbiAgICBzZXROb3RpY2UobnVsbCk7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHFyID0gYXdhaXQgY2FsbEhvc3Q8UXJMb2dpblN0YXRlPihcbiAgICAgICAgY29ubmVjdGlvbixcbiAgICAgICAgJ2NoYW5uZWwucXInLFxuICAgICAgICB7IHBsYXRmb3JtOiBzZWxlY3RlZFBsYXRmb3JtIH0sXG4gICAgICAgIHsgcGF0aDogYC9jaGFubmVscy8ke3NlbGVjdGVkUGxhdGZvcm19L3FyYCwgbWV0aG9kOiAnUE9TVCcgfSxcbiAgICAgICk7XG4gICAgICBzZXROb3RpY2UocXIubWVzc2FnZSB8fCAnXHU0RThDXHU3RUY0XHU3ODAxXHU1REYyXHU3NTFGXHU2MjEwXHVGRjBDXHU4QkY3XHU0RjdGXHU3NTI4XHU2MjRCXHU2NzNBXHU2MjZCXHU3ODAxXHU3ODZFXHU4QkE0XHUzMDAyJyk7XG4gICAgICBhd2FpdCByZWZyZXNoKGZhbHNlKTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHNldEVycm9yKGVyciBpbnN0YW5jZW9mIEVycm9yID8gZXJyLm1lc3NhZ2UgOiBTdHJpbmcoZXJyKSk7XG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIHNldFNhdmluZyhmYWxzZSk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IHNlbmRUZXN0ID0gYXN5bmMgKCkgPT4ge1xuICAgIGlmICghdGVzdENoYXRJZC50cmltKCkpIHtcbiAgICAgIHNldEVycm9yKCdcdThCRjdcdTUxNDhcdTU4NkJcdTUxOTlcdTZENEJcdThCRDVcdTc2RUVcdTY4MDcgQ2hhdCBJRCAvIFVzZXIgSUQnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc2V0U2F2aW5nKHRydWUpO1xuICAgIHNldEVycm9yKG51bGwpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBwYXlsb2FkID0geyBjaGF0SWQ6IHRlc3RDaGF0SWQudHJpbSgpLCB0ZXh0OiB0ZXN0VGV4dCB9O1xuICAgICAgYXdhaXQgY2FsbEhvc3QoXG4gICAgICAgIGNvbm5lY3Rpb24sXG4gICAgICAgICdjaGFubmVsLnRlc3QnLFxuICAgICAgICB7IHBsYXRmb3JtOiBzZWxlY3RlZFBsYXRmb3JtLCAuLi5wYXlsb2FkIH0sXG4gICAgICAgIHsgcGF0aDogYC9jaGFubmVscy8ke3NlbGVjdGVkUGxhdGZvcm19L3Rlc3RgLCBtZXRob2Q6ICdQT1NUJywgYm9keTogcGF5bG9hZCB9LFxuICAgICAgKTtcbiAgICAgIHNldE5vdGljZSgnXHU2RDRCXHU4QkQ1XHU2RDg4XHU2MDZGXHU1REYyXHU1M0QxXHU5MDAxXHUzMDAyJyk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBzZXRFcnJvcihlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycikpO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBzZXRTYXZpbmcoZmFsc2UpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBzZW5kVGVzdE1lZGlhID0gYXN5bmMgKCkgPT4ge1xuICAgIGlmICghdGVzdENoYXRJZC50cmltKCkgfHwgIXRlc3RNZWRpYVRhcmdldC50cmltKCkpIHtcbiAgICAgIHNldEVycm9yKCdcdThCRjdcdTU4NkJcdTUxOTlcdTc2RUVcdTY4MDcgQ2hhdCBJRCBcdTU0OENcdTY3MkNcdTU3MzBcdTY1ODdcdTRFRjZcdThERUZcdTVGODRcdUZGMDhcdTYyMTYgVVJMXHVGRjA5Jyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHNldFNhdmluZyh0cnVlKTtcbiAgICBzZXRFcnJvcihudWxsKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gdGVzdE1lZGlhVGFyZ2V0LnRyaW0oKTtcbiAgICAgIGNvbnN0IGlzVXJsID0gL15odHRwcz86XFwvXFwvL2kudGVzdCh0YXJnZXQpO1xuICAgICAgY29uc3QgYm9keSA9IHtcbiAgICAgICAgY2hhdElkOiB0ZXN0Q2hhdElkLnRyaW0oKSxcbiAgICAgICAga2luZDogdGVzdE1lZGlhS2luZCxcbiAgICAgICAgLi4uKGlzVXJsID8geyB1cmw6IHRhcmdldCB9IDogeyBsb2NhbFBhdGg6IHRhcmdldCB9KSxcbiAgICAgICAgY2FwdGlvbjogdGVzdFRleHQudHJpbSgpIHx8IHVuZGVmaW5lZCxcbiAgICAgIH07XG4gICAgICBhd2FpdCBjYWxsSG9zdChcbiAgICAgICAgY29ubmVjdGlvbixcbiAgICAgICAgJ2NoYW5uZWwubWVkaWEnLFxuICAgICAgICB7IHBsYXRmb3JtOiBzZWxlY3RlZFBsYXRmb3JtLCAuLi5ib2R5IH0sXG4gICAgICAgIHsgcGF0aDogYC9jaGFubmVscy8ke3NlbGVjdGVkUGxhdGZvcm19L21lZGlhYCwgbWV0aG9kOiAnUE9TVCcsIGJvZHkgfSxcbiAgICAgICk7XG4gICAgICBzZXROb3RpY2UoYFx1NURGMlx1NTNEMVx1OTAwMSAke3Rlc3RNZWRpYUtpbmR9IFx1NTkxQVx1NUE5Mlx1NEY1M1x1NkQ0Qlx1OEJENVx1OTY0NFx1NEVGNlx1MzAwMmApO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgc2V0RXJyb3IoZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0U2F2aW5nKGZhbHNlKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3Qgc2F2ZUdsb2JhbCA9IGFzeW5jICgpID0+IHtcbiAgICBpZiAoIWRyYWZ0R2xvYmFsKSByZXR1cm47XG4gICAgc2V0U2F2aW5nKHRydWUpO1xuICAgIHNldEVycm9yKG51bGwpO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdChcbiAgICAgICAgY29ubmVjdGlvbixcbiAgICAgICAgJ2NvbmZpZy5nbG9iYWwudXBkYXRlJyxcbiAgICAgICAgZHJhZnRHbG9iYWwgYXMgdW5rbm93biBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPixcbiAgICAgICAgeyBwYXRoOiAnL2NvbmZpZy9nbG9iYWwnLCBtZXRob2Q6ICdQVVQnLCBib2R5OiBkcmFmdEdsb2JhbCB9LFxuICAgICAgKTtcbiAgICAgIHNldE5vdGljZSgnXHU1MTY4XHU1QzQwXHU4QkJFXHU3RjZFXHU1REYyXHU0RkREXHU1QjU4XHUzMDAyJyk7XG4gICAgICBhd2FpdCByZWZyZXNoKHRydWUpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgc2V0RXJyb3IoZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZSA6IFN0cmluZyhlcnIpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0U2F2aW5nKGZhbHNlKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgZGVjaWRlQXBwcm92YWwgPSBhc3luYyAoaWQ6IHN0cmluZywgZGVjaXNpb246ICdhcHByb3ZlZCcgfCAncmVqZWN0ZWQnKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0KFxuICAgICAgICBjb25uZWN0aW9uLFxuICAgICAgICAnYXBwcm92YWwuZGVjaWRlJyxcbiAgICAgICAgeyBpZCwgZGVjaXNpb24gfSxcbiAgICAgICAgeyBwYXRoOiBgL2FwcHJvdmFscy8ke2lkfS9kZWNpZGVgLCBtZXRob2Q6ICdQT1NUJywgYm9keTogeyBkZWNpc2lvbiB9IH0sXG4gICAgICApO1xuICAgICAgYXdhaXQgcmVmcmVzaChmYWxzZSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBzZXRFcnJvcihlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5tZXNzYWdlIDogU3RyaW5nKGVycikpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBkZWxldGVCaW5kaW5nID0gYXN5bmMgKHBsYXRmb3JtOiBQbGF0Zm9ybUlkLCBjaGF0SWQ6IHN0cmluZykgPT4ge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdChcbiAgICAgICAgY29ubmVjdGlvbixcbiAgICAgICAgJ2JpbmRpbmcuZGVsZXRlJyxcbiAgICAgICAgeyBwbGF0Zm9ybSwgY2hhdElkIH0sXG4gICAgICAgIHsgcGF0aDogYC9iaW5kaW5ncy8ke3BsYXRmb3JtfS8ke2VuY29kZVVSSUNvbXBvbmVudChjaGF0SWQpfWAsIG1ldGhvZDogJ0RFTEVURScgfSxcbiAgICAgICk7XG4gICAgICBhd2FpdCByZWZyZXNoKGZhbHNlKTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHNldEVycm9yKGVyciBpbnN0YW5jZW9mIEVycm9yID8gZXJyLm1lc3NhZ2UgOiBTdHJpbmcoZXJyKSk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IHJlbmRlclBsYXRmb3JtU3BlY2lmaWNGaWVsZHMgPSAoKSA9PiB7XG4gICAgaWYgKCFkcmFmdENoYW5uZWwpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IG1vZGUgPSBTdHJpbmcoZHJhZnRDaGFubmVsLm1vZGUgfHwgJycpO1xuXG4gICAgY29uc3QgdGV4dEZpZWxkID0gKGtleTogc3RyaW5nLCBsYWJlbDogc3RyaW5nLCBwbGFjZWhvbGRlciA9ICcnLCBzZWNyZXQgPSBmYWxzZSkgPT4gKFxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIiBrZXk9e2tleX0+XG4gICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+e2xhYmVsfTwvc3Bhbj5cbiAgICAgICAgPGlucHV0XG4gICAgICAgICAgY2xhc3NOYW1lPVwiaW1ib3QtaW5wdXRcIlxuICAgICAgICAgIHR5cGU9e3NlY3JldCA/ICdwYXNzd29yZCcgOiAndGV4dCd9XG4gICAgICAgICAgdmFsdWU9e1N0cmluZyhkcmFmdENoYW5uZWxba2V5XSA/PyAnJyl9XG4gICAgICAgICAgcGxhY2Vob2xkZXI9e3BsYWNlaG9sZGVyfVxuICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoa2V5LCBlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgIC8+XG4gICAgICA8L2Rpdj5cbiAgICApO1xuXG4gICAgc3dpdGNoIChzZWxlY3RlZFBsYXRmb3JtKSB7XG4gICAgICBjYXNlICd3ZWNoYXQnOlxuICAgICAgICByZXR1cm4gbW9kZSA9PT0gJ2lsaW5rJyA/IChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnaWxpbmtCYXNlVXJsJywgJ2lMaW5rIEFQSSBcdTU3MzBcdTU3NDAnLCAnaHR0cHM6Ly9pbGlua2FpLndlaXhpbi5xcS5jb20nKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2lsaW5rQ2RuQmFzZVVybCcsICdpTGluayBDRE4gXHU1QTkyXHU0RjUzXHU1NzMwXHU1NzQwJywgJ2h0dHBzOi8vbm92YWMyYy5jZG4ud2VpeGluLnFxLmNvbS9jMmMnKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2JvdFRva2VuJywgJ0JvdCBUb2tlbiAoXHU2MjZCXHU3ODAxXHU4MUVBXHU1MkE4XHU1ODZCXHU1MTY1KScsICdcdTYyNkJcdTc4MDFcdTc2N0JcdTVGNTVcdTU0MEVcdTgxRUFcdTUyQThcdTRGRERcdTVCNTgnLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2JvdEFjY291bnRJZCcsICdcdTdFRDFcdTVCOUFcdThEMjZcdTUzRjcgSUQnLCAnXHU4MUVBXHU1MkE4XHU4M0I3XHU1M0Q2Jyl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICkgOiAoXG4gICAgICAgICAgPD5cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FwcElkJywgJ1x1NTE2Q1x1NEYxN1x1NTNGNyAvIFx1NUJBMlx1NjcwRCBBcHBJRCcpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnYXBwU2VjcmV0JywgJ0FwcFNlY3JldCcsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ3dlYmhvb2tUb2tlbicsICdXZWJob29rIFRva2VuJywgJycsIHRydWUpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnZW5jb2RpbmdBZXNLZXknLCAnRW5jb2RpbmdBRVNLZXkgKFx1NTNFRlx1OTAwOSknLCAnNDMgXHU0RjREXHU1MkEwXHU1QkM2XHU1QkM2XHU5NEE1JywgdHJ1ZSl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ2ZlaXNodSc6XG4gICAgICAgIHJldHVybiAoXG4gICAgICAgICAgPD5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU2NzBEXHU1MkExXHU1MzNBXHU1N0RGPC9zcGFuPlxuICAgICAgICAgICAgICA8c2VsZWN0XG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1ib3Qtc2VsZWN0XCJcbiAgICAgICAgICAgICAgICB2YWx1ZT17U3RyaW5nKGRyYWZ0Q2hhbm5lbC5kb21haW4gfHwgJ2ZlaXNodScpfVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ2RvbWFpbicsIGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJmZWlzaHVcIj5cdTk4REVcdTRFNjZcdTRFMkRcdTU2RkQgKG9wZW4uZmVpc2h1LmNuKTwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJsYXJrXCI+TGFyayBcdTU2RkRcdTk2NDVcdTcyNDggKG9wZW4ubGFya3N1aXRlLmNvbSk8L29wdGlvbj5cbiAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FwcElkJywgJ0FwcCBJRCcsICdjbGlfLi4uJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdhcHBTZWNyZXQnLCAnQXBwIFNlY3JldCcsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIHttb2RlID09PSAnd2ViaG9vaycgJiYgdGV4dEZpZWxkKCd2ZXJpZmljYXRpb25Ub2tlbicsICdWZXJpZmljYXRpb24gVG9rZW4nLCAnJywgdHJ1ZSl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ3dlY29tJzpcbiAgICAgICAgcmV0dXJuIG1vZGUgPT09ICdhaWJvdF93cycgPyAoXG4gICAgICAgICAgPD5cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ3dzVXJsJywgJ1x1OTU3Rlx1OEZERVx1NjNBNVx1N0Y1MVx1NTE3MycsICd3c3M6Ly9vcGVud3Mud29yay53ZWl4aW4ucXEuY29tJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdib3RJZCcsICdcdTY2N0FcdTgwRkRcdTY3M0FcdTU2NjhcdTRFQkEgQm90IElEJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdib3RTZWNyZXQnLCAnXHU2NjdBXHU4MEZEXHU2NzNBXHU1NjY4XHU0RUJBIFNlY3JldCcsICcnLCB0cnVlKX1cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKSA6IChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnY29ycElkJywgJ1x1NEYwMVx1NEUxQSBDb3JwSUQnKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FnZW50SWQnLCAnXHU4MUVBXHU1RUZBXHU1RTk0XHU3NTI4IEFnZW50SUQnKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2NvcnBTZWNyZXQnLCAnXHU4MUVBXHU1RUZBXHU1RTk0XHU3NTI4IFNlY3JldCcsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2NhbGxiYWNrVG9rZW4nLCAnXHU1NkRFXHU4QzAzIFRva2VuJywgJycsIHRydWUpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnZW5jb2RpbmdBZXNLZXknLCAnRW5jb2RpbmdBRVNLZXknLCAnNDMgXHU0RjREXHU1QjU3XHU3QjI2JywgdHJ1ZSl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ2Rpbmd0YWxrJzpcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnY2xpZW50SWQnLCAnQ2xpZW50IElEIChBcHBLZXkpJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdjbGllbnRTZWNyZXQnLCAnQ2xpZW50IFNlY3JldCAoQXBwU2VjcmV0KScsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ3JvYm90Q29kZScsICdSb2JvdCBDb2RlIChcdTUzRUZcdTkwMDkpJywgJ1x1OUVEOFx1OEJBNFx1NTQwQyBDbGllbnQgSUQnKX1cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKTtcblxuICAgICAgY2FzZSAncXEnOlxuICAgICAgICByZXR1cm4gbW9kZSA9PT0gJ29mZmljaWFsJyA/IChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnYXBwSWQnLCAnUVEgQm90IEFwcElEJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdhcHBTZWNyZXQnLCAnUVEgQm90IEFwcFNlY3JldCcsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU2Qzk5XHU3QkIxXHU3M0FGXHU1ODgzPC9zcGFuPlxuICAgICAgICAgICAgICA8bGFiZWw+XG4gICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgY2hlY2tlZD17Qm9vbGVhbihkcmFmdENoYW5uZWwuc2FuZGJveCl9XG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZUZpZWxkKCdzYW5kYm94JywgZS50YXJnZXQuY2hlY2tlZCl9XG4gICAgICAgICAgICAgICAgLz57JyAnfVxuICAgICAgICAgICAgICAgIFx1NEY3Rlx1NzUyOFx1NkM5OVx1N0JCMVx1N0Y1MVx1NTE3MyAoc2FuZGJveC5hcGkuc2dyb3VwLnFxLmNvbSlcbiAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvPlxuICAgICAgICApIDogKFxuICAgICAgICAgIDw+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPk9uZUJvdCBXUyBcdTY1QjlcdTU0MTE8L3NwYW4+XG4gICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1zZWxlY3RcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXtTdHJpbmcoZHJhZnRDaGFubmVsLm9uZWJvdE1vZGUgfHwgJ2ZvcndhcmQnKX1cbiAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZUZpZWxkKCdvbmVib3RNb2RlJywgZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImZvcndhcmRcIj5cdTZCNjNcdTU0MTEgV1MgKERTSCBcdTRFM0JcdTUyQThcdThGREVcdTYzQTUgTmFwQ2F0IC8gTGFncmFuZ2UpPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cInJldmVyc2VcIj5cdTUzQ0RcdTU0MTEgV1MgKFx1NzZEMVx1NTQyQyAvYXBpL2ltYm90L29uZWJvdCk8L29wdGlvbj5cbiAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIHtkcmFmdENoYW5uZWwub25lYm90TW9kZSAhPT0gJ3JldmVyc2UnICYmXG4gICAgICAgICAgICAgIHRleHRGaWVsZCgnb25lYm90V3NVcmwnLCAnT25lQm90IFdTIFx1NTczMFx1NTc0MCcsICd3czovLzEyNy4wLjAuMTozMDAxJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdvbmVib3RUb2tlbicsICdBY2Nlc3MgVG9rZW4gKFx1NTNFRlx1OTAwOSknLCAnJywgdHJ1ZSl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ3RlbGVncmFtJzpcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnYm90VG9rZW4nLCAnQm90IFRva2VuJywgJzEyMzQ1NjpBQkMtREVGLi4uJywgdHJ1ZSl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdhcGlCYXNlVXJsJywgJ0JvdCBBUEkgXHU1NzMwXHU1NzQwJywgJ2h0dHBzOi8vYXBpLnRlbGVncmFtLm9yZycpfVxuICAgICAgICAgICAge21vZGUgPT09ICd3ZWJob29rJyAmJiB0ZXh0RmllbGQoJ3dlYmhvb2tTZWNyZXQnLCAnV2ViaG9vayBTZWNyZXQgVG9rZW4nLCAnJywgdHJ1ZSl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ3doYXRzYXBwJzpcbiAgICAgICAgcmV0dXJuIG1vZGUgPT09ICdjbG91ZF9hcGknID8gKFxuICAgICAgICAgIDw+XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdwaG9uZU51bWJlcklkJywgJ1Bob25lIE51bWJlciBJRCcpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnYWNjZXNzVG9rZW4nLCAnUGVybWFuZW50IEFjY2VzcyBUb2tlbicsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ3ZlcmlmeVRva2VuJywgJ1dlYmhvb2sgVmVyaWZ5IFRva2VuJywgJycsIHRydWUpfVxuICAgICAgICAgICAge3RleHRGaWVsZCgnYXBwU2VjcmV0JywgJ01ldGEgQXBwIFNlY3JldCAoXHU1M0VGXHU5MDA5XHU3QjdFXHU1NDBEXHU2ODIxXHU5QThDKScsICcnLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FwaVZlcnNpb24nLCAnR3JhcGggQVBJIFx1NzI0OFx1NjcyQycsICd2MjEuMCcpfVxuICAgICAgICAgIDwvPlxuICAgICAgICApIDogKFxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtaGludFwiPlxuICAgICAgICAgICAgXHU1OTFBXHU4QkJFXHU1OTA3XHU2MjZCXHU3ODAxXHU3NkY0XHU4RkRFXHU2QTIxXHU1RjBGXHU2NUUwXHU5NzAwIEFQSSBUb2tlblx1MzAwMlx1Nzg2RVx1NEZERFx1NURGMlx1NUI4OVx1ODhDNVx1NTNFRlx1OTAwOVx1NEY5RFx1OEQ1NiA8Y29kZT5Ad2hpc2tleXNvY2tldHMvYmFpbGV5czwvY29kZT4gXHU1NDBFXHU3MEI5XHU1MUZCXHU0RTBCXHU2NUI5XHUzMDBDXHU3NTFGXHU2MjEwXHU2MjZCXHU3ODAxXHU0RThDXHU3RUY0XHU3ODAxXHUzMDBEXHUzMDAyXG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ3NsYWNrJzpcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnYm90VG9rZW4nLCAnQm90IFVzZXIgT0F1dGggVG9rZW4nLCAneG94Yi0uLi4nLCB0cnVlKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FwcFRva2VuJywgJ0FwcC1MZXZlbCBUb2tlbiAoU29ja2V0IE1vZGUpJywgJ3hhcHAtLi4uJywgdHJ1ZSl9XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG5cbiAgICAgIGNhc2UgJ2Rpc2NvcmQnOlxuICAgICAgICByZXR1cm4gKFxuICAgICAgICAgIDw+XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdib3RUb2tlbicsICdCb3QgVG9rZW4nLCAnJywgdHJ1ZSl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdhcHBsaWNhdGlvbklkJywgJ0FwcGxpY2F0aW9uIElEIChcdTUzRUZcdTkwMDkpJyl9XG4gICAgICAgICAgICB7dGV4dEZpZWxkKCdpbnRlbnRzJywgJ0dhdGV3YXkgSW50ZW50cyBcdTRGNERcdTYzQTlcdTc4MDEnLCAnMzczNzcnKX1cbiAgICAgICAgICA8Lz5cbiAgICAgICAgKTtcblxuICAgICAgY2FzZSAnbWF0cml4JzpcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICA8PlxuICAgICAgICAgICAge3RleHRGaWVsZCgnaG9tZXNlcnZlclVybCcsICdIb21lc2VydmVyIFVSTCcsICdodHRwczovL21hdHJpeC5vcmcnKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ3VzZXJJZCcsICdNYXRyaXggVXNlciBJRCcsICdAYm90Om1hdHJpeC5vcmcnKX1cbiAgICAgICAgICAgIHt0ZXh0RmllbGQoJ2FjY2Vzc1Rva2VuJywgJ0FjY2VzcyBUb2tlbicsICdzeXRfLi4uJywgdHJ1ZSl9XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1ODFFQVx1NTJBOFx1NTJBMFx1NTE2NVx1OTA4MFx1OEJGNzwvc3Bhbj5cbiAgICAgICAgICAgICAgPGxhYmVsPlxuICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e0Jvb2xlYW4oZHJhZnRDaGFubmVsLmF1dG9Kb2luKX1cbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ2F1dG9Kb2luJywgZS50YXJnZXQuY2hlY2tlZCl9XG4gICAgICAgICAgICAgICAgLz57JyAnfVxuICAgICAgICAgICAgICAgIFx1NjUzNlx1NTIzMFx1NjIzRlx1OTVGNFx1OTA4MFx1OEJGN1x1NjVGNlx1ODFFQVx1NTJBOFx1NTJBMFx1NTE2NVxuICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC8+XG4gICAgICAgICk7XG4gICAgfVxuICB9O1xuXG4gIGlmIChsb2FkaW5nIHx8ICFzdGF0ZSkge1xuICAgIHJldHVybiAoXG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvb3RcIj5cbiAgICAgICAgPGRpdj5cdTZCNjNcdTU3MjhcdTUyQTBcdThGN0QgSU0gQm90IFx1OTE0RFx1N0Y2RVx1MjAyNjwvZGl2PlxuICAgICAgICB7ZXJyb3IgJiYgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1lcnJcIj57ZXJyb3J9PC9kaXY+fVxuICAgICAgPC9kaXY+XG4gICAgKTtcbiAgfVxuXG4gIGNvbnN0IGNuUGxhdGZvcm1zID0gc3RhdGUuZGVzY3JpcHRvcnMuZmlsdGVyKChkKSA9PiBkLnJlZ2lvbiA9PT0gJ2NuJyk7XG4gIGNvbnN0IGdsb2JhbFBsYXRmb3JtcyA9IHN0YXRlLmRlc2NyaXB0b3JzLmZpbHRlcigoZCkgPT4gZC5yZWdpb24gPT09ICdnbG9iYWwnKTtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm9vdFwiPlxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1oZWFkZXJcIj5cbiAgICAgICAgPGRpdj5cbiAgICAgICAgICA8aDMgY2xhc3NOYW1lPVwiaW1ib3QtdGl0bGVcIj57emgudGl0bGV9PC9oMz5cbiAgICAgICAgICA8cCBjbGFzc05hbWU9XCJpbWJvdC1zdWJcIj57emguc3VidGl0bGV9PC9wPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC10YWJzXCI+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9e2BpbWJvdC10YWIgJHt0YWIgPT09ICdjaGFubmVscycgPyAnYWN0aXZlJyA6ICcnfWB9IG9uQ2xpY2s9eygpID0+IHNldFRhYignY2hhbm5lbHMnKX0+XG4gICAgICAgICAgICBcdTZFMjBcdTkwNTNcdTYzQTVcdTUxNjUgKDEwKVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPXtgaW1ib3QtdGFiICR7dGFiID09PSAnZ2xvYmFsJyA/ICdhY3RpdmUnIDogJyd9YH0gb25DbGljaz17KCkgPT4gc2V0VGFiKCdnbG9iYWwnKX0+XG4gICAgICAgICAgICBcdTUxNjhcdTVDNDBcdTRFMEVcdTVCODlcdTUxNjhcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT17YGltYm90LXRhYiAke3RhYiA9PT0gJ3Nlc3Npb25zJyA/ICdhY3RpdmUnIDogJyd9YH0gb25DbGljaz17KCkgPT4gc2V0VGFiKCdzZXNzaW9ucycpfT5cbiAgICAgICAgICAgIFx1NEYxQVx1OEJERFx1NEUwRVx1NUJBMVx1NjI3OSAoe3N0YXRlLmJpbmRpbmdzLmxlbmd0aH0gLyB7c3RhdGUuYXBwcm92YWxzLmxlbmd0aH0pXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIHtlcnJvciAmJiA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWVyclwiPlx1MjZBMFx1RkUwRiB7ZXJyb3J9PC9kaXY+fVxuICAgICAge25vdGljZSAmJiA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWhpbnRcIj5cdTI3MDUge25vdGljZX08L2Rpdj59XG5cbiAgICAgIHt0YWIgPT09ICdjaGFubmVscycgJiYgZHJhZnRDaGFubmVsICYmIGRlc2NyaXB0b3IgJiYgc3RhdHVzICYmIChcbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1sYXlvdXRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWxpc3RcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtZ3JvdXAtbGFiZWxcIj5cdTU2RkRcdTUxODVcdTRFM0JcdTZENDEgSU08L2Rpdj5cbiAgICAgICAgICAgIHtjblBsYXRmb3Jtcy5tYXAoKHApID0+IHtcbiAgICAgICAgICAgICAgY29uc3Qgc3QgPSBzdGF0ZS5zdGF0dXNlc1twLmlkXTtcbiAgICAgICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgICBrZXk9e3AuaWR9XG4gICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2BpbWJvdC1pdGVtICR7c2VsZWN0ZWRQbGF0Zm9ybSA9PT0gcC5pZCA/ICdhY3RpdmUnIDogJyd9YH1cbiAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNlbGVjdFBsYXRmb3JtKHAuaWQpfVxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIDxzcGFuPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9e2BpbWJvdC1kb3QgJHtzdC5zdGF0ZX1gfSAvPlxuICAgICAgICAgICAgICAgICAgICB7cC5uYW1lWmh9XG4gICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1iYWRnZVwiPntTVEFURV9MQUJFTFNbc3Quc3RhdGVdID8/IHN0LnN0YXRlfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH0pfVxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1ncm91cC1sYWJlbFwiPlx1NTZGRFx1OTY0NSAmIFx1ODFFQVx1NUVGQSBJTTwvZGl2PlxuICAgICAgICAgICAge2dsb2JhbFBsYXRmb3Jtcy5tYXAoKHApID0+IHtcbiAgICAgICAgICAgICAgY29uc3Qgc3QgPSBzdGF0ZS5zdGF0dXNlc1twLmlkXTtcbiAgICAgICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgICBrZXk9e3AuaWR9XG4gICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2BpbWJvdC1pdGVtICR7c2VsZWN0ZWRQbGF0Zm9ybSA9PT0gcC5pZCA/ICdhY3RpdmUnIDogJyd9YH1cbiAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNlbGVjdFBsYXRmb3JtKHAuaWQpfVxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIDxzcGFuPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9e2BpbWJvdC1kb3QgJHtzdC5zdGF0ZX1gfSAvPlxuICAgICAgICAgICAgICAgICAgICB7cC5uYW1lWmh9XG4gICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1iYWRnZVwiPntTVEFURV9MQUJFTFNbc3Quc3RhdGVdID8/IHN0LnN0YXRlfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH0pfVxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1jYXJkXCI+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywganVzdGlmeUNvbnRlbnQ6ICdzcGFjZS1iZXR3ZWVuJywgYWxpZ25JdGVtczogJ2NlbnRlcicgfX0+XG4gICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgPHN0cm9uZz57ZGVzY3JpcHRvci5uYW1lWmh9PC9zdHJvbmc+eycgJ31cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1iYWRnZVwiPntTVEFURV9MQUJFTFNbc3RhdHVzLnN0YXRlXSA/PyBzdGF0dXMuc3RhdGV9PC9zcGFuPlxuICAgICAgICAgICAgICAgIHtzdGF0dXMuYm90TmFtZSAmJiA8c3BhbiBzdHlsZT17eyBtYXJnaW5MZWZ0OiA4LCBvcGFjaXR5OiAwLjcgfX0+e3N0YXR1cy5ib3ROYW1lfTwvc3Bhbj59XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWFjdGlvbnNcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBzdHlsZT17eyBmb250U2l6ZTogMTEsIG9wYWNpdHk6IDAuNyB9fT5cbiAgICAgICAgICAgICAgICAgIFx1NjUzNiB7c3RhdHVzLm1lc3NhZ2VzSW59IC8gXHU1M0QxIHtzdGF0dXMubWVzc2FnZXNPdXR9XG4gICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgIHtzdGF0dXMuZW5hYmxlZCA/IChcbiAgICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiaW1ib3QtYnRuXCIgZGlzYWJsZWQ9e3NhdmluZ30gb25DbGljaz17KCkgPT4gdG9nZ2xlQ2hhbm5lbChmYWxzZSl9PlxuICAgICAgICAgICAgICAgICAgICBcdTUwNUNcdTZCNjJcbiAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICkgOiAoXG4gICAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cImltYm90LWJ0biBwcmltYXJ5XCIgZGlzYWJsZWQ9e3NhdmluZ30gb25DbGljaz17KCkgPT4gdG9nZ2xlQ2hhbm5lbCh0cnVlKX0+XG4gICAgICAgICAgICAgICAgICAgIFx1NTQyRlx1NTJBOFxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1oaW50XCI+e2Rlc2NyaXB0b3IuZG9jc0hpbnRaaH08L2Rpdj5cbiAgICAgICAgICAgIHtzdGF0dXMubGFzdEVycm9yICYmIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtZXJyXCI+XHU2NzAwXHU4RkQxXHU5NTE5XHU4QkVGXHVGRjFBe3N0YXR1cy5sYXN0RXJyb3J9PC9kaXY+fVxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1NTQyRlx1NzUyOFx1NkUyMFx1OTA1Mzwvc3Bhbj5cbiAgICAgICAgICAgICAgPGxhYmVsPlxuICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e0Jvb2xlYW4oZHJhZnRDaGFubmVsLmVuYWJsZWQpfVxuICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVGaWVsZCgnZW5hYmxlZCcsIGUudGFyZ2V0LmNoZWNrZWQpfVxuICAgICAgICAgICAgICAgIC8+eycgJ31cbiAgICAgICAgICAgICAgICBcdTU0MkZcdTUyQTggRFNIIFx1NjVGNlx1ODFFQVx1NTJBOFx1OEZERVx1NjNBNVx1OEJFNVx1NkUyMFx1OTA1M1xuICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU2M0E1XHU1MTY1XHU1MzRGXHU4QkFFXHU2QTIxXHU1RjBGPC9zcGFuPlxuICAgICAgICAgICAgICA8c2VsZWN0XG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1ib3Qtc2VsZWN0XCJcbiAgICAgICAgICAgICAgICB2YWx1ZT17U3RyaW5nKGRyYWZ0Q2hhbm5lbC5tb2RlKX1cbiAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZUZpZWxkKCdtb2RlJywgZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAge2Rlc2NyaXB0b3IubW9kZXMubWFwKChtKSA9PiAoXG4gICAgICAgICAgICAgICAgICA8b3B0aW9uIGtleT17bS52YWx1ZX0gdmFsdWU9e20udmFsdWV9PlxuICAgICAgICAgICAgICAgICAgICB7bS5sYWJlbFpofVxuICAgICAgICAgICAgICAgICAgPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIHtkZXNjcmlwdG9yLndlYmhvb2tQYXRoICYmIChcbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPldlYmhvb2sgLyBXUyBcdThERUZcdTVGODQ8L3NwYW4+XG4gICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1pbnB1dFwiXG4gICAgICAgICAgICAgICAgICByZWFkT25seVxuICAgICAgICAgICAgICAgICAgdmFsdWU9e2Ake3R5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnID8gd2luZG93LmxvY2F0aW9uLm9yaWdpbiA6ICcnfSR7ZGVzY3JpcHRvci53ZWJob29rUGF0aH1gfVxuICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgKX1cblxuICAgICAgICAgICAge3JlbmRlclBsYXRmb3JtU3BlY2lmaWNGaWVsZHMoKX1cblxuICAgICAgICAgICAge2Rlc2NyaXB0b3Iuc3VwcG9ydHNRciAmJlxuICAgICAgICAgICAgICAoKHNlbGVjdGVkUGxhdGZvcm0gPT09ICd3ZWNoYXQnICYmIGRyYWZ0Q2hhbm5lbC5tb2RlID09PSAnaWxpbmsnKSB8fFxuICAgICAgICAgICAgICAgIChzZWxlY3RlZFBsYXRmb3JtID09PSAnd2hhdHNhcHAnICYmIGRyYWZ0Q2hhbm5lbC5tb2RlID09PSAnYmFpbGV5cycpKSAmJiAoXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1xci1ib3hcIj5cbiAgICAgICAgICAgICAgICAgIHtzdGF0dXMucXI/LnFyRGF0YVVybCA/IChcbiAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzc05hbWU9XCJpbWJvdC1xci1pbWdcIiBzcmM9e3N0YXR1cy5xci5xckRhdGFVcmx9IGFsdD1cIkxvZ2luIFFSIENvZGVcIiAvPlxuICAgICAgICAgICAgICAgICAgKSA6IG51bGx9XG4gICAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGdhcDogOCB9fT5cbiAgICAgICAgICAgICAgICAgICAgPGRpdj57c3RhdHVzLnFyPy5tZXNzYWdlIHx8ICdcdTcwQjlcdTUxRkJcdTRFMEJcdTY1QjlcdTYzMDlcdTk0QUVcdTc1MUZcdTYyMTBcdTYyNkJcdTc4MDFcdTc2N0JcdTVGNTVcdTRFOENcdTdFRjRcdTc4MDEnfTwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiaW1ib3QtYnRuIHByaW1hcnlcIiBkaXNhYmxlZD17c2F2aW5nfSBvbkNsaWNrPXt0cmlnZ2VyUXJ9PlxuICAgICAgICAgICAgICAgICAgICAgICAgXHU3NTFGXHU2MjEwIC8gXHU1MjM3XHU2NUIwXHU2MjZCXHU3ODAxXHU0RThDXHU3RUY0XHU3ODAxXG4gICAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICl9XG5cbiAgICAgICAgICAgIDxociBzdHlsZT17eyBib3JkZXI6IDAsIGJvcmRlclRvcDogJzFweCBzb2xpZCByZ2JhKDEyOCwxMjgsMTI4LDAuMiknLCB3aWR0aDogJzEwMCUnIH19IC8+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU3OUMxXHU4MDRBXHU2NzQzXHU5NjUwXHU3QjU2XHU3NTY1PC9zcGFuPlxuICAgICAgICAgICAgICA8c2VsZWN0XG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1ib3Qtc2VsZWN0XCJcbiAgICAgICAgICAgICAgICB2YWx1ZT17U3RyaW5nKGRyYWZ0Q2hhbm5lbC5kbVBvbGljeSl9XG4gICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVGaWVsZCgnZG1Qb2xpY3knLCBlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwib3BlblwiPlx1NUYwMFx1NjUzRSAoXHU1MTQxXHU4QkI4XHU2MjQwXHU2NzA5XHU3OUMxXHU4MDRBXHU3NTI4XHU2MjM3KTwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJhbGxvd2xpc3RcIj5cdTc2N0RcdTU0MERcdTUzNTUgKFx1NEVDNVx1NTE0MVx1OEJCOFx1NEUwQlx1NjVCOVx1NzUyOFx1NjIzNyBJRCk8L29wdGlvbj5cbiAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiZGlzYWJsZWRcIj5cdTc5ODFcdTc1MjhcdTc5QzFcdTgwNEE8L29wdGlvbj5cbiAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTdGQTRcdTgwNEFcdTg5RTZcdTUzRDFcdTdCNTZcdTc1NjU8L3NwYW4+XG4gICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1zZWxlY3RcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXtTdHJpbmcoZHJhZnRDaGFubmVsLmdyb3VwUG9saWN5KX1cbiAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZUZpZWxkKCdncm91cFBvbGljeScsIGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJtZW50aW9uXCI+XHU0RUM1IEBcdTY3M0FcdTU2NjhcdTRFQkEgXHU2MjE2XHU2NTlDXHU2NzYwXHU2MzA3XHU0RUU0XHU4OUU2XHU1M0QxPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cIm9wZW5cIj5cdTU0Q0RcdTVFOTRcdTYyNDBcdTY3MDlcdTdGQTRcdTZEODhcdTYwNkY8L29wdGlvbj5cbiAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiYWxsb3dsaXN0XCI+XHU0RUM1XHU3NjdEXHU1NDBEXHU1MzU1XHU3RkE0XHU4MDRBPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImRpc2FibGVkXCI+XHU3OTgxXHU3NTI4XHU3RkE0XHU4MDRBPC9vcHRpb24+XG4gICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU3NTI4XHU2MjM3XHU3NjdEXHU1NDBEXHU1MzU1IChcdTkwMTdcdTUzRjdcdTUyMDZcdTk2OTQpPC9zcGFuPlxuICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1pbnB1dFwiXG4gICAgICAgICAgICAgICAgdmFsdWU9eyhkcmFmdENoYW5uZWwuYWxsb3dVc2VycyB8fCBbXSkuam9pbignLCAnKX1cbiAgICAgICAgICAgICAgICBwbGFjZWhvbGRlcj1cInVzZXJfaWRfMSwgdXNlcl9pZF8yXCJcbiAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+XG4gICAgICAgICAgICAgICAgICB1cGRhdGVGaWVsZChcbiAgICAgICAgICAgICAgICAgICAgJ2FsbG93VXNlcnMnLFxuICAgICAgICAgICAgICAgICAgICBlLnRhcmdldC52YWx1ZVxuICAgICAgICAgICAgICAgICAgICAgIC5zcGxpdCgnLCcpXG4gICAgICAgICAgICAgICAgICAgICAgLm1hcCgocykgPT4gcy50cmltKCkpXG4gICAgICAgICAgICAgICAgICAgICAgLmZpbHRlcihCb29sZWFuKSxcbiAgICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTdGQTRcdTgwNEFcdTc2N0RcdTU0MERcdTUzNTUgKFx1OTAxN1x1NTNGN1x1NTIwNlx1OTY5NCk8L3NwYW4+XG4gICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LWlucHV0XCJcbiAgICAgICAgICAgICAgICB2YWx1ZT17KGRyYWZ0Q2hhbm5lbC5hbGxvd0dyb3VwcyB8fCBbXSkuam9pbignLCAnKX1cbiAgICAgICAgICAgICAgICBwbGFjZWhvbGRlcj1cImdyb3VwX2lkXzEsIGdyb3VwX2lkXzJcIlxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT5cbiAgICAgICAgICAgICAgICAgIHVwZGF0ZUZpZWxkKFxuICAgICAgICAgICAgICAgICAgICAnYWxsb3dHcm91cHMnLFxuICAgICAgICAgICAgICAgICAgICBlLnRhcmdldC52YWx1ZVxuICAgICAgICAgICAgICAgICAgICAgIC5zcGxpdCgnLCcpXG4gICAgICAgICAgICAgICAgICAgICAgLm1hcCgocykgPT4gcy50cmltKCkpXG4gICAgICAgICAgICAgICAgICAgICAgLmZpbHRlcihCb29sZWFuKSxcbiAgICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTdFRDFcdTVCOUFcdTVERTVcdTRGNUNcdTUzM0E8L3NwYW4+XG4gICAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1zZWxlY3RcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXtTdHJpbmcoZHJhZnRDaGFubmVsLmRlZmF1bHRXb3Jrc3BhY2UgfHwgJycpfVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ2RlZmF1bHRXb3Jrc3BhY2UnLCBlLnRhcmdldC52YWx1ZSl9XG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiXCI+XHU4RERGXHU5NjhGXHU1MTY4XHU1QzQwXHU5RUQ4XHU4QkE0XHU1REU1XHU0RjVDXHU1MzNBPC9vcHRpb24+XG4gICAgICAgICAgICAgICAge3N0YXRlLndvcmtzcGFjZXMubWFwKCh3cykgPT4gKFxuICAgICAgICAgICAgICAgICAgPG9wdGlvbiBrZXk9e3dzLmlkfSB2YWx1ZT17d3MucGF0aH0+XG4gICAgICAgICAgICAgICAgICAgIHt3cy50aXRsZSA/IGAke3dzLnRpdGxlfSAoJHt3cy5wYXRofSlgIDogd3MucGF0aH1cbiAgICAgICAgICAgICAgICAgIDwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgICA8L3NlbGVjdD5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1OEY5M1x1NTFGQVx1NEUwRVx1NkQ0MVx1NUYwRlx1OTAwOVx1OTg3OTwvc3Bhbj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1hY3Rpb25zXCI+XG4gICAgICAgICAgICAgICAgPGxhYmVsPlxuICAgICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXG4gICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e0Jvb2xlYW4oZHJhZnRDaGFubmVsLnN0cmVhbWluZyl9XG4gICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ3N0cmVhbWluZycsIGUudGFyZ2V0LmNoZWNrZWQpfVxuICAgICAgICAgICAgICAgICAgLz57JyAnfVxuICAgICAgICAgICAgICAgICAgXHU2RDQxXHU1RjBGXHU1NkRFXHU1OTBEXG4gICAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgICA8bGFiZWw+XG4gICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17Qm9vbGVhbihkcmFmdENoYW5uZWwuc2hvd1Rvb2xDYWxscyl9XG4gICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlRmllbGQoJ3Nob3dUb29sQ2FsbHMnLCBlLnRhcmdldC5jaGVja2VkKX1cbiAgICAgICAgICAgICAgICAgIC8+eycgJ31cbiAgICAgICAgICAgICAgICAgIFx1NjYzRVx1NzkzQVx1NURFNVx1NTE3N1x1OEMwM1x1NzUyOFxuICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICAgICAgPGxhYmVsPlxuICAgICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXG4gICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e0Jvb2xlYW4oZHJhZnRDaGFubmVsLnNob3dSZWFzb25pbmcpfVxuICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZUZpZWxkKCdzaG93UmVhc29uaW5nJywgZS50YXJnZXQuY2hlY2tlZCl9XG4gICAgICAgICAgICAgICAgICAvPnsnICd9XG4gICAgICAgICAgICAgICAgICBcdTY2M0VcdTc5M0FcdTYwMURcdTgwMDNcdThGQzdcdTdBMEJcbiAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWFjdGlvbnNcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJpbWJvdC1idG4gcHJpbWFyeVwiIGRpc2FibGVkPXtzYXZpbmd9IG9uQ2xpY2s9e3NhdmVDaGFubmVsfT5cbiAgICAgICAgICAgICAgICBcdTRGRERcdTVCNThcdTVFNzZcdTVFOTRcdTc1MjhcdTkxNERcdTdGNkVcbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGhyIHN0eWxlPXt7IGJvcmRlcjogMCwgYm9yZGVyVG9wOiAnMXB4IHNvbGlkIHJnYmEoMTI4LDEyOCwxMjgsMC4yKScsIHdpZHRoOiAnMTAwJScgfX0gLz5cblxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTUzRDFcdTkwMDFcdTZENEJcdThCRDVcdTZEODhcdTYwNkY8L3NwYW4+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3QtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1ib3QtaW5wdXRcIlxuICAgICAgICAgICAgICAgICAgc3R5bGU9e3sgbWF4V2lkdGg6IDIwMCB9fVxuICAgICAgICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCJcdTc2RUVcdTY4MDcgQ2hhdCBJRCAvIFVzZXIgSURcIlxuICAgICAgICAgICAgICAgICAgdmFsdWU9e3Rlc3RDaGF0SWR9XG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldFRlc3RDaGF0SWQoZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1pbnB1dFwiXG4gICAgICAgICAgICAgICAgICBzdHlsZT17eyBmbGV4OiAxLCBtaW5XaWR0aDogMTYwIH19XG4gICAgICAgICAgICAgICAgICB2YWx1ZT17dGVzdFRleHR9XG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldFRlc3RUZXh0KGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiaW1ib3QtYnRuXCIgZGlzYWJsZWQ9e3NhdmluZ30gb25DbGljaz17c2VuZFRlc3R9PlxuICAgICAgICAgICAgICAgICAgXHU1M0QxXHU5MDAxXHU2NTg3XHU2NzJDXG4gICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU1M0QxXHU5MDAxXHU1OTFBXHU1QTkyXHU0RjUzXHU2RDRCXHU4QkQ1PC9zcGFuPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWFjdGlvbnNcIj5cbiAgICAgICAgICAgICAgICA8c2VsZWN0XG4gICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1zZWxlY3RcIlxuICAgICAgICAgICAgICAgICAgc3R5bGU9e3sgbWF4V2lkdGg6IDExMCB9fVxuICAgICAgICAgICAgICAgICAgdmFsdWU9e3Rlc3RNZWRpYUtpbmR9XG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldFRlc3RNZWRpYUtpbmQoZS50YXJnZXQudmFsdWUgYXMgJ2ltYWdlJyB8ICd2b2ljZScgfCAnZmlsZScpfVxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJpbWFnZVwiPlx1NTZGRVx1NzI0Nzwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cInZvaWNlXCI+XHU4QkVEXHU5N0YzPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiZmlsZVwiPlx1NjU4N1x1NEVGNjwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1ib3QtaW5wdXRcIlxuICAgICAgICAgICAgICAgICAgc3R5bGU9e3sgZmxleDogMSwgbWluV2lkdGg6IDE4MCB9fVxuICAgICAgICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCJcdTY3MkNcdTU3MzBcdTdFRERcdTVCRjlcdThERUZcdTVGODRcdTYyMTZcdTU2RkVcdTcyNDcvXHU2NTg3XHU0RUY2IFVSTFwiXG4gICAgICAgICAgICAgICAgICB2YWx1ZT17dGVzdE1lZGlhVGFyZ2V0fVxuICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiBzZXRUZXN0TWVkaWFUYXJnZXQoZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJpbWJvdC1idG5cIiBkaXNhYmxlZD17c2F2aW5nfSBvbkNsaWNrPXtzZW5kVGVzdE1lZGlhfT5cbiAgICAgICAgICAgICAgICAgIFx1NTNEMVx1OTAwMVx1OTY0NFx1NEVGNlxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICl9XG5cbiAgICAgIHt0YWIgPT09ICdnbG9iYWwnICYmIGRyYWZ0R2xvYmFsICYmIChcbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1yb3dcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImltYm90LWxhYmVsXCI+XHU1MTY4XHU1QzQwXHU5RUQ4XHU4QkE0XHU1REU1XHU0RjVDXHU1MzNBPC9zcGFuPlxuICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cImltYm90LWlucHV0XCJcbiAgICAgICAgICAgICAgdmFsdWU9e2RyYWZ0R2xvYmFsLmRlZmF1bHRXb3Jrc3BhY2V9XG4gICAgICAgICAgICAgIHBsYWNlaG9sZGVyPVwiXHU3NTU5XHU3QTdBXHU1MjE5XHU4MUVBXHU1MkE4XHU0RjdGXHU3NTI4IERTSCBcdTdCMkNcdTRFMDBcdTRFMkFcdTVERTVcdTRGNUNcdTUzM0FcIlxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldERyYWZ0R2xvYmFsKHsgLi4uZHJhZnRHbG9iYWwsIGRlZmF1bHRXb3Jrc3BhY2U6IGUudGFyZ2V0LnZhbHVlIH0pfVxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTUxNjhcdTVDNDBcdTlFRDhcdThCQTQgQWdlbnQgXHU5ODg0XHU4QkJFPC9zcGFuPlxuICAgICAgICAgICAgPHNlbGVjdFxuICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1zZWxlY3RcIlxuICAgICAgICAgICAgICB2YWx1ZT17ZHJhZnRHbG9iYWwuZGVmYXVsdFByZXNldH1cbiAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiBzZXREcmFmdEdsb2JhbCh7IC4uLmRyYWZ0R2xvYmFsLCBkZWZhdWx0UHJlc2V0OiBlLnRhcmdldC52YWx1ZSB9KX1cbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cIlwiPlx1OERERlx1OTY4RiBEU0ggXHU5RUQ4XHU4QkE0XHU5ODg0XHU4QkJFPC9vcHRpb24+XG4gICAgICAgICAgICAgIHtzdGF0ZS5wcmVzZXRzLm1hcCgocCkgPT4gKFxuICAgICAgICAgICAgICAgIDxvcHRpb24ga2V5PXtwLmlkfSB2YWx1ZT17cC5pZH0+XG4gICAgICAgICAgICAgICAgICB7cC5uYW1lID8gYCR7cC5uYW1lfSAoJHtwLmlkfSlgIDogcC5pZH1cbiAgICAgICAgICAgICAgICA8L29wdGlvbj5cbiAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICA8L3NlbGVjdD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5JTSBcdThGRENcdTdBMEJcdTVERTVcdTUxNzdcdTVCQTFcdTYyNzk8L3NwYW4+XG4gICAgICAgICAgICA8bGFiZWw+XG4gICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgIHR5cGU9XCJjaGVja2JveFwiXG4gICAgICAgICAgICAgICAgY2hlY2tlZD17ZHJhZnRHbG9iYWwucmVtb3RlQXBwcm92YWxFbmFibGVkfVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gc2V0RHJhZnRHbG9iYWwoeyAuLi5kcmFmdEdsb2JhbCwgcmVtb3RlQXBwcm92YWxFbmFibGVkOiBlLnRhcmdldC5jaGVja2VkIH0pfVxuICAgICAgICAgICAgICAvPnsnICd9XG4gICAgICAgICAgICAgIFx1NjJFNlx1NjIyQVx1NjU0Rlx1NjExRlx1NURFNVx1NTE3N1x1NjI2N1x1ODg0Q1x1NUU3Nlx1OTAxQVx1OEZDNyBJTSBcdTYzMDlcdTk0QUVcdTYyMTYgL2FwcHJvdmUgXHU4RkRDXHU3QTBCXHU1QkExXHU2Mjc5XG4gICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW1ib3Qtcm93XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJpbWJvdC1sYWJlbFwiPlx1NUJBMVx1NjI3OVx1OEQ4NVx1NjVGNlx1NjVGNlx1OTVGNCAoXHU3OUQyKTwvc3Bhbj5cbiAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICBjbGFzc05hbWU9XCJpbWJvdC1pbnB1dFwiXG4gICAgICAgICAgICAgIHR5cGU9XCJudW1iZXJcIlxuICAgICAgICAgICAgICBtaW49ezE1fVxuICAgICAgICAgICAgICBtYXg9ezYwMH1cbiAgICAgICAgICAgICAgdmFsdWU9e2RyYWZ0R2xvYmFsLmFwcHJvdmFsVGltZW91dFNlY31cbiAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiBzZXREcmFmdEdsb2JhbCh7IC4uLmRyYWZ0R2xvYmFsLCBhcHByb3ZhbFRpbWVvdXRTZWM6IE51bWJlcihlLnRhcmdldC52YWx1ZSkgfHwgMTIwIH0pfVxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LXJvd1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiaW1ib3QtbGFiZWxcIj5cdTUzNTVcdTY3NjFcdTZEODhcdTYwNkZcdTUyMDZcdTZCQjVcdTRFMEFcdTk2NTA8L3NwYW4+XG4gICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1ib3QtaW5wdXRcIlxuICAgICAgICAgICAgICB0eXBlPVwibnVtYmVyXCJcbiAgICAgICAgICAgICAgbWluPXs1MDB9XG4gICAgICAgICAgICAgIG1heD17MTAwMDB9XG4gICAgICAgICAgICAgIHZhbHVlPXtkcmFmdEdsb2JhbC5tYXhDaHVua0NoYXJzfVxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldERyYWZ0R2xvYmFsKHsgLi4uZHJhZnRHbG9iYWwsIG1heENodW5rQ2hhcnM6IE51bWJlcihlLnRhcmdldC52YWx1ZSkgfHwgMzUwMCB9KX1cbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJpbWJvdC1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cImltYm90LWJ0biBwcmltYXJ5XCIgZGlzYWJsZWQ9e3NhdmluZ30gb25DbGljaz17c2F2ZUdsb2JhbH0+XG4gICAgICAgICAgICAgIFx1NEZERFx1NUI1OFx1NTE2OFx1NUM0MFx1OEJCRVx1N0Y2RVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgKX1cblxuICAgICAge3RhYiA9PT0gJ3Nlc3Npb25zJyAmJiAoXG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBmbGV4RGlyZWN0aW9uOiAnY29sdW1uJywgZ2FwOiAxNCB9fT5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWNhcmRcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+XHU1Rjg1XHU1OTA0XHU3NDA2XHU3Njg0XHU1REU1XHU1MTc3XHU1QkExXHU2Mjc5ICh7c3RhdGUuYXBwcm92YWxzLmxlbmd0aH0pPC9zdHJvbmc+XG4gICAgICAgICAgICB7c3RhdGUuYXBwcm92YWxzLmxlbmd0aCA9PT0gMCA/IChcbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBvcGFjaXR5OiAwLjY1IH19Plx1NUY1M1x1NTI0RFx1NkNBMVx1NjcwOVx1NUY4NVx1NTkwNFx1NzQwNlx1NzY4NFx1NURFNVx1NTE3N1x1NjI2N1x1ODg0Q1x1NUJBMVx1NjI3OVx1OEJGN1x1NkM0Mlx1MzAwMjwvZGl2PlxuICAgICAgICAgICAgKSA6IChcbiAgICAgICAgICAgICAgc3RhdGUuYXBwcm92YWxzLm1hcCgoYSkgPT4gKFxuICAgICAgICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgICAgICAgIGtleT17YS5pZH1cbiAgICAgICAgICAgICAgICAgIHN0eWxlPXt7XG4gICAgICAgICAgICAgICAgICAgIGRpc3BsYXk6ICdmbGV4JyxcbiAgICAgICAgICAgICAgICAgICAganVzdGlmeUNvbnRlbnQ6ICdzcGFjZS1iZXR3ZWVuJyxcbiAgICAgICAgICAgICAgICAgICAgYWxpZ25JdGVtczogJ2NlbnRlcicsXG4gICAgICAgICAgICAgICAgICAgIHBhZGRpbmc6ICc4cHggMTBweCcsXG4gICAgICAgICAgICAgICAgICAgIGJvcmRlclJhZGl1czogNixcbiAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZDogJ3JnYmEoMjQ1LDE1OCwxMSwwLjEpJyxcbiAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICAgICAgPHN0cm9uZz4je2EuaWR9PC9zdHJvbmc+IFt7YS5wbGF0Zm9ybX1dIFx1NURFNVx1NTE3NyA8Y29kZT57YS50b29sTmFtZX08L2NvZGU+XG4gICAgICAgICAgICAgICAgICAgIHthLnJlYXNvbiA/IGAgXHUyMDE0ICR7YS5yZWFzb259YCA6ICcnfVxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWFjdGlvbnNcIj5cbiAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJpbWJvdC1idG4gcHJpbWFyeVwiIG9uQ2xpY2s9eygpID0+IGRlY2lkZUFwcHJvdmFsKGEuaWQsICdhcHByb3ZlZCcpfT5cbiAgICAgICAgICAgICAgICAgICAgICBcdTYyNzlcdTUxQzZcbiAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiaW1ib3QtYnRuIGRhbmdlclwiIG9uQ2xpY2s9eygpID0+IGRlY2lkZUFwcHJvdmFsKGEuaWQsICdyZWplY3RlZCcpfT5cbiAgICAgICAgICAgICAgICAgICAgICBcdTYyRDJcdTdFRERcbiAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgKSlcbiAgICAgICAgICAgICl9XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImltYm90LWNhcmRcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+XHU2RDNCXHU4REMzXHU0RjFBXHU4QkREXHU3RUQxXHU1QjlBICh7c3RhdGUuYmluZGluZ3MubGVuZ3RofSk8L3N0cm9uZz5cbiAgICAgICAgICAgIHtzdGF0ZS5iaW5kaW5ncy5sZW5ndGggPT09IDAgPyAoXG4gICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgb3BhY2l0eTogMC42NSB9fT5cdTY2ODJcdTY1RTAgSU0gXHU0RjFBXHU4QkREXHU3RUQxXHU1QjlBXHUzMDAyXHU1NDExXHU0RUZCXHU2MTBGXHU1REYyXHU1NDJGXHU3NTI4XHU3Njg0XHU2NzNBXHU1NjY4XHU0RUJBXHU1M0QxXHU2RDg4XHU2MDZGXHU1MzczXHU1M0VGXHU4MUVBXHU1MkE4XHU1MjFCXHU1RUZBXHUzMDAyPC9kaXY+XG4gICAgICAgICAgICApIDogKFxuICAgICAgICAgICAgICBzdGF0ZS5iaW5kaW5ncy5tYXAoKGIpID0+IChcbiAgICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAgICBrZXk9e2Iua2V5fVxuICAgICAgICAgICAgICAgICAgc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgZGlzcGxheTogJ2ZsZXgnLFxuICAgICAgICAgICAgICAgICAgICBqdXN0aWZ5Q29udGVudDogJ3NwYWNlLWJldHdlZW4nLFxuICAgICAgICAgICAgICAgICAgICBhbGlnbkl0ZW1zOiAnY2VudGVyJyxcbiAgICAgICAgICAgICAgICAgICAgcGFkZGluZzogJzhweCAxMHB4JyxcbiAgICAgICAgICAgICAgICAgICAgYm9yZGVyUmFkaXVzOiA2LFxuICAgICAgICAgICAgICAgICAgICBib3JkZXI6ICcxcHggc29saWQgcmdiYSgxMjgsMTI4LDEyOCwwLjIpJyxcbiAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICAgICAgPHN0cm9uZz57Yi5wbGF0Zm9ybX08L3N0cm9uZz4gLyA8Y29kZT57Yi5jaGF0SWR9PC9jb2RlPiBcdTIxOTIgU2Vzc2lvbiA8Y29kZT57Yi5zZXNzaW9uSWR9PC9jb2RlPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMSwgb3BhY2l0eTogMC43IH19Plx1NURFNVx1NEY1Q1x1NTMzQVx1RkYxQXtiLndvcmtzcGFjZVBhdGh9PC9kaXY+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiaW1ib3QtYnRuXCIgb25DbGljaz17KCkgPT4gZGVsZXRlQmluZGluZyhiLnBsYXRmb3JtLCBiLmNoYXRJZCl9PlxuICAgICAgICAgICAgICAgICAgICBcdTg5RTNcdTdFRDFcdTkxQ0RcdTdGNkVcbiAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICApKVxuICAgICAgICAgICAgKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuICAgIDwvZGl2PlxuICApO1xufVxuXG5leHBvcnQgY29uc3QgaW5qZWN0ID0gWydzbG90cycsICdsb2NhbGUnLCAnY29ubmVjdGlvbiddO1xuXG5leHBvcnQgZnVuY3Rpb24gYXBwbHkoY3R4OiBhbnkpOiB2b2lkIHtcbiAgY3R4LmVmZmVjdCgoKSA9PiBjdHgubG9jYWxlLnJlZ2lzdGVyKE5TLCB7IHpoLCBlbiB9KSwgJ2RzaC1pbWJvdDogZGljdGlvbmFyaWVzJyk7XG4gIGNvbnN0IHQgPSBjdHgubG9jYWxlLmJpbmQoTlMpO1xuICBjb25zdCBjb25uZWN0aW9uID0gdHlwZW9mIGN0eC5nZXQgPT09ICdmdW5jdGlvbicgPyBjdHguZ2V0KCdjb25uZWN0aW9uJykgOiBjdHguY29ubmVjdGlvbjtcblxuICBjdHguc2xvdHMuaW5qZWN0KCdzZXR0aW5ncy5zZWN0aW9uJywgKCkgPT5cbiAgICBjdHguc2xvdHMucmVnaXN0ZXIoXG4gICAgICB7XG4gICAgICAgIG5hbWU6ICdzZXR0aW5ncy5zZWN0aW9uJyxcbiAgICAgICAgaWQ6ICdpbWJvdCcsXG4gICAgICAgIG9yZGVyOiA2MCxcbiAgICAgICAgbGFiZWw6ICgpID0+IHQoJ25hdicpLFxuICAgICAgICBsb2NhbGU6IE5TLFxuICAgICAgICBpbmplY3Q6ICgpID0+ICh7IGNvbm5lY3Rpb24gfSksXG4gICAgICB9LFxuICAgICAgSW1Cb3RTZXR0aW5nc1NlY3Rpb24sXG4gICAgKSxcbiAgKTtcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsbUJBQWlFO0FBMGlCM0Q7QUEvaEJOLElBQU0sS0FBSztBQUNYLElBQU0sV0FBVztBQUVqQixJQUFNLEtBQUs7QUFBQSxFQUNULEtBQUs7QUFBQSxFQUNMLE9BQU87QUFBQSxFQUNQLFVBQVU7QUFDWjtBQUVBLElBQU0sS0FBSztBQUFBLEVBQ1QsS0FBSztBQUFBLEVBQ0wsT0FBTztBQUFBLEVBQ1AsVUFBVTtBQUNaO0FBYUEsSUFBTSxXQUFXO0FBQ2pCLElBQU0sU0FBUztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQW1MZixTQUFTLGVBQXFCO0FBQzVCLE1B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QyxZQUFPO0FBQUE7QUFBQSxVQUFTLE1BQU0sU0FBUztBQUFBLFVBQU87QUFBQSxXQUFDO0FBQUEsUUFDdkMsTUFBTSxTQUFTLFdBQVcsSUFDekIsNENBQUMsU0FBSSxPQUFPLEVBQUUsU0FBUyxLQUFLLEdBQUcsb0xBQStCLElBRTlELE1BQU0sU0FBUyxJQUFJLENBQUMsTUFDbEI7QUFBQSxVQUFDO0FBQUE7QUFBQSxZQUVDLE9BQU87QUFBQSxjQUNMLFNBQVM7QUFBQSxjQUNULGdCQUFnQjtBQUFBLGNBQ2hCLFlBQVk7QUFBQSxjQUNaLFNBQVM7QUFBQSxjQUNULGNBQWM7QUFBQSxjQUNkLFFBQVE7QUFBQSxZQUNWO0FBQUEsWUFFQTtBQUFBLDJEQUFDLFNBQ0M7QUFBQSw0REFBQyxZQUFRLFlBQUUsVUFBUztBQUFBLGdCQUFTO0FBQUEsZ0JBQUcsNENBQUMsVUFBTSxZQUFFLFFBQU87QUFBQSxnQkFBTztBQUFBLGdCQUFXLDRDQUFDLFVBQU0sWUFBRSxXQUFVO0FBQUEsZ0JBQ3JGLDZDQUFDLFNBQUksT0FBTyxFQUFFLFVBQVUsSUFBSSxTQUFTLElBQUksR0FBRztBQUFBO0FBQUEsa0JBQUssRUFBRTtBQUFBLG1CQUFjO0FBQUEsaUJBQ25FO0FBQUEsY0FDQSw0Q0FBQyxZQUFPLFdBQVUsYUFBWSxTQUFTLE1BQU0sY0FBYyxFQUFFLFVBQVUsRUFBRSxNQUFNLEdBQUcsc0NBRWxGO0FBQUE7QUFBQTtBQUFBLFVBaEJLLEVBQUU7QUFBQSxRQWlCVCxDQUNEO0FBQUEsU0FFTDtBQUFBLE9BQ0Y7QUFBQSxLQUVKO0FBRUo7QUFFTyxJQUFNLFNBQVMsQ0FBQyxTQUFTLFVBQVUsWUFBWTtBQUUvQyxTQUFTLE1BQU0sS0FBZ0I7QUFDcEMsTUFBSSxPQUFPLE1BQU0sSUFBSSxPQUFPLFNBQVMsSUFBSSxFQUFFLElBQUksR0FBRyxDQUFDLEdBQUcseUJBQXlCO0FBQy9FLFFBQU0sSUFBSSxJQUFJLE9BQU8sS0FBSyxFQUFFO0FBQzVCLFFBQU0sYUFBYSxPQUFPLElBQUksUUFBUSxhQUFhLElBQUksSUFBSSxZQUFZLElBQUksSUFBSTtBQUUvRSxNQUFJLE1BQU07QUFBQSxJQUFPO0FBQUEsSUFBb0IsTUFDbkMsSUFBSSxNQUFNO0FBQUEsTUFDUjtBQUFBLFFBQ0UsTUFBTTtBQUFBLFFBQ04sSUFBSTtBQUFBLFFBQ0osT0FBTztBQUFBLFFBQ1AsT0FBTyxNQUFNLEVBQUUsS0FBSztBQUFBLFFBQ3BCLFFBQVE7QUFBQSxRQUNSLFFBQVEsT0FBTyxFQUFFLFdBQVc7QUFBQSxNQUM5QjtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGOyIsCiAgIm5hbWVzIjogWyJyZXMiLCAianNvbiJdCn0K

    return module.exports;
  }
});
