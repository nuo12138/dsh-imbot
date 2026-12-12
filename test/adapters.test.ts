import assert from 'node:assert/strict';
import { createHmac, randomBytes } from 'node:crypto';
import { createServer } from 'node:http';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { WebSocketServer } from 'ws';
import { ChannelRegistry } from '../src/adapters/registry.js';
import { ImBotStore } from '../src/core/store.js';
import { wxAesEncrypt, wxSignature } from '../src/core/utils.js';
import { PLATFORMS, type InboundMessage } from '../src/shared/types.js';

const silentLogger = { info() {}, warn() {}, error() {}, debug() {} };

test('ChannelRegistry initializes all 10 requested IM platforms', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-reg-'));
  try {
    const store = new ImBotStore(dir);
    await store.load();
    const registry = new ChannelRegistry({
      logger: silentLogger,
      store,
      callbacks: {
        onMessage: async () => {},
        onApprovalCallback: async () => 'ok',
      },
    });
    const statuses = registry.getStatuses();
    assert.deepEqual(Object.keys(statuses).sort(), [...PLATFORMS].sort());
    for (const p of PLATFORMS) {
      assert.equal(statuses[p].state, 'disabled');
    }
    await registry.stopAll();
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('WeChat iLink adapter: QR generation, getupdates long-polling, and context_token reply', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-wx-'));
  const receivedOutbound: any[] = [];
  let pollCount = 0;

  const mockServer = createServer(async (req, res) => {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(Buffer.from(c));
    const bodyStr = Buffer.concat(chunks).toString('utf8');

    if (req.url?.startsWith('/ilink/bot/get_bot_qrcode')) {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ qrcode: 'qrc_123', qrcode_img_content: 'https://weixin.qq.com/x/test' }));
      return;
    }
    if (req.url?.startsWith('/ilink/bot/get_qrcode_status')) {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ status: 'wait' }));
      return;
    }
    if (req.url === '/ilink/bot/getupdates') {
      assert.equal(req.headers.authorizationtype, 'ilink_bot_token');
      assert.equal(req.headers.authorization, 'Bearer test_ilink_token');
      assert.ok(req.headers['x-wechat-uin']);
      pollCount += 1;
      res.writeHead(200, { 'content-type': 'application/json' });
      if (pollCount === 1) {
        res.end(
          JSON.stringify({
            errcode: 0,
            get_updates_buf: 'cursor_2',
            msgs: [
              {
                message_id: 'wx_m1',
                from_user_id: 'o9cq_user@im.wechat',
                context_token: 'CTX_TOKEN_XYZ',
                item_list: [{ type: 1, text_item: { text: '你好微信' } }],
              },
            ],
          }),
        );
      } else {
        setTimeout(() => {
          if (!res.writableEnded) {
            res.end(JSON.stringify({ errcode: 0, get_updates_buf: 'cursor_2', msgs: [] }));
          }
        }, 250);
      }
      return;
    }
    if (req.url === '/ilink/bot/sendmessage') {
      receivedOutbound.push(JSON.parse(bodyStr));
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ errcode: 0 }));
      return;
    }
    res.writeHead(404);
    res.end();
  });

  await new Promise<void>((r) => mockServer.listen(0, '127.0.0.1', r));
  const port = (mockServer.address() as any).port;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const store = new ImBotStore(dir);
    await store.load();
    await store.updateChannelConfig('wechat', {
      enabled: true,
      mode: 'ilink',
      ilinkBaseUrl: baseUrl,
      botToken: 'test_ilink_token',
    });

    const inbound: InboundMessage[] = [];
    const registry = new ChannelRegistry({
      logger: silentLogger,
      store,
      callbacks: {
        onMessage: async (m) => {
          inbound.push(m);
        },
        onApprovalCallback: async () => 'ok',
      },
    });

    const qr = await registry.startQrLogin('wechat');
    assert.equal(qr.status, 'waiting');
    assert.ok(qr.qrDataUrl?.startsWith('data:image/svg+xml;base64,'));

    await registry.startChannel('wechat');
    await new Promise((r) => setTimeout(r, 120));

    assert.equal(inbound.length, 1);
    assert.equal(inbound[0].text, '你好微信');
    assert.equal(inbound[0].meta?.contextToken, 'CTX_TOKEN_XYZ');

    await registry.sendMessage('wechat', {
      chatId: 'o9cq_user@im.wechat',
      text: '收到！',
      meta: inbound[0].meta,
    });
    assert.equal(receivedOutbound.length, 1);
    assert.equal(receivedOutbound[0].msg.from_user_id, '');
    assert.equal(receivedOutbound[0].msg.message_type, 2);
    assert.equal(receivedOutbound[0].msg.message_state, 2);
    assert.ok(String(receivedOutbound[0].msg.client_id).startsWith('dsh-imbot-'));
    assert.equal(receivedOutbound[0].msg.context_token, 'CTX_TOKEN_XYZ');
    assert.equal(receivedOutbound[0].msg.item_list[0].text_item.text, '收到！');

    await registry.stopAll();

    // Simulate DSH restart: fresh store + fresh registry loading persisted state.json
    const restartedStore = new ImBotStore(dir);
    await restartedStore.load();
    assert.equal(restartedStore.getCursor('wechat:context_token:o9cq_user@im.wechat'), 'CTX_TOKEN_XYZ');
    const restartedRegistry = new ChannelRegistry({
      logger: silentLogger,
      store: restartedStore,
      callbacks: {
        onMessage: async () => {},
        onApprovalCallback: async () => 'ok',
      },
    });
    // Proactive send with NO meta should still reuse persisted context_token
    await restartedRegistry.sendMessage('wechat', {
      chatId: 'o9cq_user@im.wechat',
      text: '重启后定时推送',
    });
    assert.equal(receivedOutbound.length, 2);
    assert.equal(receivedOutbound[1].msg.context_token, 'CTX_TOKEN_XYZ');
    assert.equal(receivedOutbound[1].msg.item_list[0].text_item.text, '重启后定时推送');
    await restartedRegistry.stopAll();
  } finally {
    mockServer.closeAllConnections?.();
    mockServer.close();
    await rm(dir, { recursive: true, force: true });
  }
});

test('WeCom Smart Bot WS adapter: subscribe, inbound callback, and native streaming reply', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-wecom-'));
  const wss = new WebSocketServer({ host: '127.0.0.1', port: 0 });
  await new Promise<void>((r) => wss.once('listening', r));
  const wsPort = (wss.address() as any).port;
  const framesReceivedByServer: any[] = [];

  wss.on('connection', (ws) => {
    ws.on('message', (raw) => {
      const f = JSON.parse(raw.toString());
      framesReceivedByServer.push(f);
      if (f.cmd === 'aibot_subscribe') {
        ws.send(JSON.stringify({ cmd: 'aibot_subscribe', errcode: 0, errmsg: 'ok' }));
        ws.send(
          JSON.stringify({
            cmd: 'aibot_msg_callback',
            headers: { req_id: 'req_001' },
            body: {
              msgid: 'm_wecom_1',
              chattype: 'single',
              from: { userid: 'zhangsan' },
              text: { content: '企微测试' },
            },
          }),
        );
      }
    });
  });

  try {
    const store = new ImBotStore(dir);
    await store.load();
    await store.updateChannelConfig('wecom', {
      enabled: true,
      mode: 'aibot_ws',
      wsUrl: `ws://127.0.0.1:${wsPort}`,
      botId: 'bot_1',
      botSecret: 'sec_1',
    });

    const inbound: InboundMessage[] = [];
    const registry = new ChannelRegistry({
      logger: silentLogger,
      store,
      callbacks: {
        onMessage: async (m) => {
          inbound.push(m);
        },
        onApprovalCallback: async () => 'ok',
      },
    });

    await registry.startChannel('wecom');
    await new Promise((r) => setTimeout(r, 150));

    assert.equal(inbound.length, 1);
    assert.equal(inbound[0].text, '企微测试');

    const handle = await registry.sendMessage('wecom', {
      chatId: 'zhangsan',
      text: '正在思考…',
      meta: { reqId: 'req_001', streaming: true, streamFinish: false },
    });
    await registry.editMessage('wecom', handle, {
      chatId: 'zhangsan',
      text: '最终回答',
      meta: { reqId: 'req_001', streaming: false, streamFinish: true },
    });

    await new Promise((r) => setTimeout(r, 60));
    const responds = framesReceivedByServer.filter((f) => f.cmd === 'aibot_respond_msg');
    assert.equal(responds.length, 2);
    assert.equal(responds[0].body.stream.finish, false);
    assert.equal(responds[1].body.stream.finish, true);
    assert.equal(responds[1].body.stream.content, '最终回答');

    await registry.stopAll();
  } finally {
    wss.close();
    await rm(dir, { recursive: true, force: true });
  }
});

test('QQ OneBot v11 Forward WS + WhatsApp Cloud API Webhook + WeCom AES Webhook', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-multi-'));
  const wss = new WebSocketServer({ host: '127.0.0.1', port: 0 });
  await new Promise<void>((r) => wss.once('listening', r));
  const wsPort = (wss.address() as any).port;
  const onebotSent: any[] = [];

  wss.on('connection', (ws) => {
    ws.send(
      JSON.stringify({
        post_type: 'message',
        message_type: 'group',
        self_id: 10001,
        group_id: 88888,
        user_id: 20002,
        message_id: 99,
        raw_message: '[CQ:at,qq=10001] 查下服务器状态',
      }),
    );
    ws.on('message', (raw) => onebotSent.push(JSON.parse(raw.toString())));
  });

  try {
    const store = new ImBotStore(dir);
    await store.load();
    await store.updateChannelConfig('qq', {
      enabled: true,
      mode: 'onebot11',
      onebotMode: 'forward',
      onebotWsUrl: `ws://127.0.0.1:${wsPort}`,
    });

    const aesKey = randomBytes(32).toString('base64').replace(/=+$/, '');
    await store.updateChannelConfig('wecom', {
      enabled: true,
      mode: 'app_webhook',
      callbackToken: 'cb_tok',
      encodingAesKey: aesKey,
    });

    await store.updateChannelConfig('whatsapp', {
      enabled: true,
      mode: 'cloud_api',
      verifyToken: 'wa_verify_123',
      appSecret: 'wa_secret',
      accessToken: 'dummy',
      phoneNumberId: '12345',
    });

    const inbound: InboundMessage[] = [];
    const registry = new ChannelRegistry({
      logger: silentLogger,
      store,
      callbacks: {
        onMessage: async (m) => {
          inbound.push(m);
        },
        onApprovalCallback: async () => 'ok',
      },
    });

    // 1. QQ OneBot v11
    await registry.startChannel('qq');
    await new Promise((r) => setTimeout(r, 120));
    assert.equal(inbound.length, 1);
    assert.equal(inbound[0].platform, 'qq');
    assert.equal(inbound[0].text, '查下服务器状态');
    assert.equal(inbound[0].mentionedBot, true);

    await registry.sendMessage('qq', { chatId: 'ob-group:88888', text: 'CPU 正常' });
    await new Promise((r) => setTimeout(r, 50));
    assert.equal(onebotSent[0].action, 'send_group_msg');
    assert.equal(onebotSent[0].params.group_id, 88888);

    // 2. WhatsApp Cloud API Webhook verification + signed inbound message
    const webhookServer = createServer(async (req, res) => {
      if (req.url?.startsWith('/wa')) {
        await registry.handleWebhook('whatsapp', req, res);
      } else if (req.url?.startsWith('/wecom')) {
        await registry.handleWebhook('wecom', req, res);
      }
    });
    await new Promise<void>((r) => webhookServer.listen(0, '127.0.0.1', r));
    const whPort = (webhookServer.address() as any).port;

    const challengeRes = await fetch(
      `http://127.0.0.1:${whPort}/wa?hub.mode=subscribe&hub.verify_token=wa_verify_123&hub.challenge=CHALLENGE_OK`,
    );
    assert.equal(challengeRes.status, 200);
    assert.equal(await challengeRes.text(), 'CHALLENGE_OK');

    const waPayload = Buffer.from(
      JSON.stringify({
        entry: [
          {
            changes: [
              {
                value: {
                  messages: [{ id: 'wamid.1', from: '8613800138000', type: 'text', text: { body: 'Hi WhatsApp' } }],
                },
              },
            ],
          },
        ],
      }),
    );
    const waSig = 'sha256=' + createHmac('sha256', 'wa_secret').update(waPayload).digest('hex');
    const postWa = await fetch(`http://127.0.0.1:${whPort}/wa`, {
      method: 'POST',
      headers: { 'x-hub-signature-256': waSig },
      body: waPayload,
    });
    assert.equal(postWa.status, 200);

    // 3. WeCom AES Webhook GET challenge
    const echostr = wxAesEncrypt('ECHO_WECOM_OK', 'corp_1', aesKey);
    const sig = wxSignature(['cb_tok', '1700000001', 'n1', echostr]);
    const wecomGet = await fetch(
      `http://127.0.0.1:${whPort}/wecom?msg_signature=${sig}&timestamp=1700000001&nonce=n1&echostr=${encodeURIComponent(echostr)}`,
    );
    assert.equal(wecomGet.status, 200);
    assert.equal(await wecomGet.text(), 'ECHO_WECOM_OK');

    await new Promise((r) => setTimeout(r, 50));
    assert.ok(inbound.some((m) => m.platform === 'whatsapp' && m.text === 'Hi WhatsApp'));

    webhookServer.closeAllConnections?.();
    webhookServer.close();
    await registry.stopAll();
  } finally {
    wss.close();
    await rm(dir, { recursive: true, force: true });
  }
});

test('Telegram adapter: uses Connection: close + 15s poll, absorbs transient socket resets, and retries sendMessage', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-tg-resilience-'));
  let getUpdatesCalls = 0;
  let sendMessageCalls = 0;
  let lastPollConnectionHeader: string | undefined;
  let lastPollTimeout: number | undefined;

  const mockServer = createServer(async (req, res) => {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(Buffer.from(c));
    const body = chunks.length > 0 ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {};

    if (req.url === '/botTEST_TOKEN/getMe') {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: true, result: { id: 9001, username: 'dsh_test_bot' } }));
      return;
    }
    if (req.url === '/botTEST_TOKEN/deleteWebhook') {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: true, result: true }));
      return;
    }
    if (req.url === '/botTEST_TOKEN/getUpdates') {
      getUpdatesCalls += 1;
      lastPollConnectionHeader = String(req.headers.connection || '');
      lastPollTimeout = body.timeout;
      // Simulate proxy/NAT dropping the socket mid-poll on first attempt -> triggers Node undici `fetch failed`
      if (getUpdatesCalls === 1) {
        req.socket.destroy();
        return;
      }
      res.writeHead(200, { 'content-type': 'application/json' });
      if (getUpdatesCalls === 2) {
        res.end(
          JSON.stringify({
            ok: true,
            result: [
              {
                update_id: 101,
                message: {
                  message_id: 7,
                  date: Math.floor(Date.now() / 1000),
                  chat: { id: 555, type: 'private' },
                  from: { id: 555, first_name: 'Alice' },
                  text: 'ping after drop',
                },
              },
            ],
          }),
        );
        return;
      }
      setTimeout(() => {
        if (!res.writableEnded) {
          res.end(JSON.stringify({ ok: true, result: [] }));
        }
      }, 200);
      return;
    }
    if (req.url === '/botTEST_TOKEN/sendMessage') {
      sendMessageCalls += 1;
      // Simulate stale socket reset on first sendMessage attempt
      if (sendMessageCalls === 1) {
        req.socket.destroy();
        return;
      }
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: true, result: { message_id: 88 } }));
      return;
    }
    res.writeHead(404);
    res.end();
  });

  await new Promise<void>((r) => mockServer.listen(0, '127.0.0.1', r));
  const port = (mockServer.address() as any).port;

  try {
    const store = new ImBotStore(dir);
    await store.load();
    await store.updateChannelConfig('telegram', {
      enabled: true,
      mode: 'polling',
      botToken: 'TEST_TOKEN',
      apiBaseUrl: `http://127.0.0.1:${port}`,
    });

    const inbound: InboundMessage[] = [];
    const registry = new ChannelRegistry({
      logger: silentLogger,
      store,
      callbacks: {
        onMessage: async (m) => {
          inbound.push(m);
        },
        onApprovalCallback: async () => 'ok',
      },
    });

    await registry.startChannel('telegram');
    // Wait past the first socket drop (400ms quick retry) + second poll delivery
    await new Promise((r) => setTimeout(r, 700));

    const status = registry.getStatuses().telegram;
    assert.equal(status.state, 'connected');
    assert.equal(status.lastError, undefined);
    assert.equal(lastPollConnectionHeader?.toLowerCase(), 'close');
    assert.equal(lastPollTimeout, 15);
    assert.equal(inbound.length, 1);
    assert.equal(inbound[0].text, 'ping after drop');

    // Outbound sendMessage should automatically recover from a single socket drop
    const sent = await registry.sendMessage('telegram', { chatId: '555', text: 'pong' });
    assert.equal(sent.messageId, '88');
    assert.equal(sendMessageCalls, 2);

    await registry.stopAll();
  } finally {
    mockServer.closeAllConnections?.();
    mockServer.close();
    await rm(dir, { recursive: true, force: true });
  }
});

test('Telegram adapter: renders Markdown as HTML parse_mode and falls back to plain text on 400 parse error', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-tg-md-'));
  const sentPayloads: any[] = [];
  const editedPayloads: any[] = [];
  let rejectNextHtml = false;

  const mockServer = createServer(async (req, res) => {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(Buffer.from(c));
    const body = chunks.length > 0 ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {};

    if (req.url === '/botMD_TOKEN/sendMessage') {
      sentPayloads.push(body);
      if (rejectNextHtml && body.parse_mode === 'HTML') {
        rejectNextHtml = false;
        res.writeHead(400, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error_code: 400, description: "Bad Request: can't parse entities" }));
        return;
      }
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: true, result: { message_id: 200 + sentPayloads.length } }));
      return;
    }
    if (req.url === '/botMD_TOKEN/editMessageText') {
      editedPayloads.push(body);
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: true, result: { message_id: body.message_id } }));
      return;
    }
    res.writeHead(404);
    res.end();
  });

  await new Promise<void>((r) => mockServer.listen(0, '127.0.0.1', r));
  const port = (mockServer.address() as any).port;

  try {
    const store = new ImBotStore(dir);
    await store.load();
    await store.updateChannelConfig('telegram', {
      enabled: true,
      mode: 'webhook',
      botToken: 'MD_TOKEN',
      apiBaseUrl: `http://127.0.0.1:${port}`,
    });

    const registry = new ChannelRegistry({
      logger: silentLogger,
      store,
      callbacks: {
        onMessage: async () => {},
        onApprovalCallback: async () => 'ok',
      },
    });

    // 1. Markdown -> Telegram HTML
    const handle = await registry.sendMessage('telegram', {
      chatId: '777',
      text: '**广州天气**：`14°C`',
      format: 'markdown',
    });
    assert.equal(sentPayloads[0].parse_mode, 'HTML');
    assert.equal(sentPayloads[0].text, '<b>广州天气</b>：<code>14°C</code>');

    // 2. editMessage also uses HTML parse_mode
    await registry.editMessage('telegram', handle, {
      chatId: '777',
      text: '**更新**：*小雨*',
      format: 'markdown',
    });
    assert.equal(editedPayloads[0].parse_mode, 'HTML');
    assert.equal(editedPayloads[0].text, '<b>更新</b>：<i>小雨</i>');

    // 3. Automatic plain-text fallback if Telegram returns 400 entity parse error
    rejectNextHtml = true;
    await registry.sendMessage('telegram', {
      chatId: '777',
      text: '**回退测试**',
      format: 'markdown',
    });
    assert.equal(sentPayloads.length, 3);
    assert.equal(sentPayloads[1].parse_mode, 'HTML');
    assert.equal(sentPayloads[2].parse_mode, undefined);
    assert.equal(sentPayloads[2].text, '**回退测试**');

    await registry.stopAll();
  } finally {
    mockServer.closeAllConnections?.();
    mockServer.close();
    await rm(dir, { recursive: true, force: true });
  }
});
