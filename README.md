# dsh-imbot

**DeepSeek Harness (`dsh`) 多平台 IM 机器人聚合接入插件** — 一站式将 **微信、飞书、企业微信、钉钉、QQ、Telegram、WhatsApp、Slack、Discord、Matrix** 10 大主流 IM 平台接入 DeepSeek Harness。

## 核心特性

- **10 平台统一接入（优先长连接，免公网 IP）**：
  | 平台 | 支持模式 | 特色能力 |
  |---|---|---|
  | **微信 (WeChat)** | 个人微信扫码（iLink / ClawBot 长轮询）<br>公众号 / 微信客服 Webhook（AES-256-CBC） | Web UI 内置二维码扫码登录、自动保存 Token、正在输入提示；**完整图片/语音/文件收发**（iLink CDN AES-128-ECB 加解密 + 语音转文字 + 公众号临时素材） |
  | **飞书 / Lark** | WebSocket 长连接（内置纯 JS `pbbp2` Protobuf 编解码）<br>事件订阅 Webhook | 免公网 IP、流式卡片更新、交互卡片远程审批 |
  | **企业微信 (WeCom)** | 智能机器人 WebSocket 长连接（`aibot_ws`）<br>传统自建应用回调 Webhook（WXBizMsgCrypt AES） | 原生打字机流式回复（`aibot_respond_msg`）、免加解密 |
  | **钉钉 (DingTalk)** | Stream 模式 WebSocket 长连接 | 免公网 IP、Markdown 富文本、自动回退 OpenAPI |
  | **QQ** | QQ 官方机器人 Gateway v2<br>OneBot v11（正向 WS & 反向 WS `/api/imbot/onebot`） | 兼容 NapCat / Lagrange / LLOneBot 与官方机器人；**完整图片/语音/文件收发**（官方 `/files` 富媒体接口 + OneBot 图像/语音段与群/私聊文件上传） |
  | **Telegram** | Bot API Long Polling / Webhook | 流式消息编辑、Inline 审批按钮、自定义反代 API 地址；**完整图片/语音/音频/文件收发**（`getFile` 自动下载 + multipart `sendPhoto`/`sendVoice`/`sendAudio`/`sendDocument`） |
  | **WhatsApp** | WhatsApp Business Cloud API Webhook<br>多设备扫码直连（可选 `@whiskeysockets/baileys`） | 交互按钮审批、HMAC-SHA256 验签 |
  | **Slack** | Socket Mode WebSocket | 免公网 IP、线程回复、流式更新、Block Kit 审批按钮 |
  | **Discord** | Gateway v10 WebSocket + REST v10 | 断线 Resume、流式编辑、Message Component 审批按钮 |
  | **Matrix** | Client-Server API v3 `/sync` 长轮询 | 支持 matrix.org 与任意自建 Synapse/Conduit/Dendrite、自动入房、`m.replace` 流式编辑 |

- **纯 JS / 零原生 C++ 编译依赖**：仅依赖轻量纯 JS 包 `ws` 与 `qrcode`，无 `node-gyp` / `cmake` 编译，完美兼容 Windows、macOS、Linux 及 **OpenWrt ARM64 musl 软路由（如 NanoPi R4S + `luci-app-deepseek-harness` `--ignore-scripts`）**。
- **DSH Web UI 原生设置页**：自动注册到 DeepSeek Harness **设置 → IM 机器人**，支持可视化配置 10 个渠道、扫码登录、在线状态监控、发送测试消息、会话解绑与待审批管理。
- **完整 Agent 桥接能力**：
  - 按群聊/私聊自动绑定与持久化 DSH Session（支持重启后 `resume` 恢复上下文）。
  - 拦截 DSH `approval/request` 瀑布流，将敏感工具调用审批转发到 IM（支持按钮一键批准/拒绝，或文本 `/approve` / `/reject`）。
  - 支持私聊白名单、群聊 `@机器人` 触发、群聊白名单权限控制。
  - 内置常用斜杠指令：`/help`、`/new`、`/reset`、`/stop`、`/status`、`/workspace`、`/model`、`/preset`、`/send`、`/approve`、`/reject`。
- **多媒体（图片 / 语音 / 文件）双向桥接**：
  - **接收（IM → DSH）**：自动下载并持久化至 `$DSH_HOME/storages/imbot/media/<platform>/`；对于图片自动通过 `ctx.attachments.saveImage()` 注入原生 DSH `ImageBlock` 供多模态模型直接看图；语音自动附带音频路径与转写文本；文件附带完整本地路径与元信息。
  - **发送（DSH → IM）**：支持 Agent 在回复中使用 `[IM_IMAGE:/本地路径]`、`[IM_VOICE:/本地路径]`、`[IM_FILE:/本地路径]`（或本地 Markdown 图片 `![说明](/本地路径)`）自动回传附件，也支持 `/send <image|voice|file> <路径或URL>` 指令及 Web UI 测试发送。

---

## 安装与部署

### 方式一：直接从 GitHub 一键安装（推荐）

```bash
# 通过 DSH CLI 安装到 web profile（仓库已包含预构建 lib/ 产物，零编译开箱即用）
dsh plugin --profile web add github:nuo12138/dsh-imbot
```

也可以直接在 DeepSeek Harness Web UI → **设置 → 插件（Plugins）** → **添加插件** → 输入 `github:nuo12138/dsh-imbot` 安装。

### 方式二：本地开发目录挂载

```bash
cd dsh-imbot
npm install
npm run build
dsh plugin --profile web add /path/to/dsh-imbot
```

### OpenWrt / NanoPi R4S (`luci-app-deepseek-harness`) 部署说明

因为 `dsh-imbot` 零原生 C++ 依赖，在 OpenWrt ARM64 musl 环境下可直接通过 DSH Web UI 的 **设置 → 插件 → 添加插件** 或 SSH 安装：

```sh
npm_config_registry=https://registry.npmmirror.com dsh plugin --profile web add github:nuo12138/dsh-imbot
chown -R dsh:dsh /opt/deepseek-harness/data
/etc/init.d/deepseek-harness restart
```

> 若希望启用 WhatsApp 多设备扫码直连（`baileys` 模式），请在对应 profile 中额外安装可选依赖 `@whiskeysockets/baileys`；若使用 WhatsApp Cloud API 模式则无需任何额外依赖。

---

## 使用指南

1. 安装并启动 `dsh web` 后，打开 DeepSeek Harness Web UI → **设置 → IM 机器人**。
2. 选择需要接入的平台（如 **微信 / 飞书 / 企业微信 / 钉钉 / QQ / Telegram / Slack / Discord / Matrix / WhatsApp**）：
   - **微信（iLink 扫码模式）**：勾选启用 → 保存 → 点击 **「生成 / 刷新扫码二维码」** → 手机微信扫一扫并确认即可自动开始对话。
   - **飞书 / 企微智能机器人 / 钉钉 / QQ / Telegram / Slack / Discord / Matrix**：填入凭据 → 勾选启用 → 点击 **「保存并应用配置」** 即可建立长连接。
3. 在 IM 中直接发消息给机器人，或发送 `/help` 查看所有指令。

### 数据存储路径

所有配置、会话绑定和游标持久化保存在 `$DSH_HOME/storages/imbot/state.json`（默认 `~/.dsh/storages/imbot/state.json`，OpenWrt 下为 `/opt/deepseek-harness/data/.dsh/storages/imbot/state.json`），文件权限 `0600`。

---

## 开发与测试

```bash
npm run typecheck   # TypeScript 严格类型检查
npm run build       # 构建 lib/index.js (Host ESM) 与 lib/client.js (DSH Browser Module)
npm test            # 运行全部单元测试与协议模拟集成测试
```

## License

MIT
