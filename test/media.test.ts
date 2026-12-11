import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { WebSocketServer } from 'ws';
import { ChannelRegistry } from '../src/adapters/registry.js';
import { DshImBridge, type OutboundAdapterPort } from '../src/core/bridge.js';
import {
  aes128EcbDecrypt,
  aes128EcbEncrypt,
  detectMimeType,
  extractOutboundMediaDirectives,
  parseAes128Key,
} from '../src/core/media.js';
import { ImBotStore } from '../src/core/store.js';
import type {
  DshAgent,
  DshContext,
  DshSessionEvent,
  DshUserMessage,
  InboundMessage,
  OutboundMessage,
  PlatformId,
  SentMessageHandle,
} from '../src/shared/types.js';

const silentLogger = { info() {}, warn() {}, error() {}, debug() {} };

// Minimal valid 1x1 PNG header bytes for MIME magic-byte detection
const PNG_BYTES = new Uint8Array([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
]);
const OGG_BYTES = new Uint8Array([
  0x4f, 0x67, 0x67, 0x53, 0x00, 0x02, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x01, 0x02, 0x03, 0x04,
]);
const SILK_BYTES = Buffer.from('\x02#!SILK_V3_DEMO_AUDIO_BYTES');
const PDF_BYTES = Buffer.from('%PDF-1.4\n%Demo PDF file\n');

test('Core media helpers: AES-128-ECB, key parsing, MIME detection, and outbound directive extraction', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-media-core-'));
  try {
    // 1. AES-128-ECB round-trip & flexible key formats (hex, raw base64, base64-of-hex)
    const rawKey = randomBytes(16);
    const kFromHex = parseAes128Key(rawKey.toString('hex'));
    const kFromB64 = parseAes128Key(rawKey.toString('base64'));
    const kFromB64Hex = parseAes128Key(Buffer.from(rawKey.toString('hex'), 'ascii').toString('base64'));
    assert.deepEqual(kFromHex, rawKey);
    assert.deepEqual(kFromB64, rawKey);
    assert.deepEqual(kFromB64Hex, rawKey);

    const enc = aes128EcbEncrypt(PNG_BYTES, rawKey);
    const dec = aes128EcbDecrypt(enc, rawKey);
    assert.deepEqual(new Uint8Array(dec), PNG_BYTES);

    // 2. Magic-byte MIME detection
    assert.equal(detectMimeType(PNG_BYTES), 'image/png');
    assert.equal(detectMimeType(OGG_BYTES), 'audio/ogg');
    assert.equal(detectMimeType(SILK_BYTES), 'audio/silk');
    assert.equal(detectMimeType(PDF_BYTES), 'application/pdf');

    // 3. Outbound media directive extraction
    const imgPath = join(dir, 'chart.png');
    const voicePath = join(dir, 'reply.ogg');
    const docPath = join(dir, 'report.pdf');
    await writeFile(imgPath, PNG_BYTES);
    await writeFile(voicePath, OGG_BYTES);
    await writeFile(docPath, PDF_BYTES);

    const rawReply = [
      '分析已完成，请查收结果：',
      `[IM_IMAGE:${imgPath}]`,
      `[IM_VOICE:${voicePath}]`,
      `[IM_FILE:${docPath}]`,
    ].join('\n');

    const extracted = extractOutboundMediaDirectives(rawReply);
    assert.equal(extracted.cleanText, '分析已完成，请查收结果：');
    assert.equal(extracted.attachments.length, 3);
    assert.deepEqual(
      extracted.attachments.map((a) => a.kind),
      ['image', 'voice', 'file'],
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('DshImBridge multimedia: inbound image -> ctx.attachments ImageBlock, outbound [IM_IMAGE/FILE], and /send', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-bridge-media-'));
  try {
    const store = new ImBotStore(join(dir, 'store'));
    await store.load();
    await store.updateChannelConfig('telegram', { enabled: true, botToken: 'dummy', streaming: false });

    const outImg = join(dir, 'out.png');
    const outPdf = join(dir, 'out.pdf');
    await writeFile(outImg, PNG_BYTES);
    await writeFile(outPdf, PDF_BYTES);

    const savedImages: Array<{ mediaType: string; name?: string; byteLength: number }> = [];
    const sentPrompts: DshUserMessage[] = [];
    const listeners = new Map<string, Array<(...args: any[]) => any>>();
    const agentsMap = new Map<string, DshAgent>();

    const ctx: DshContext = {
      logger: silentLogger,
      workspace: {
        list: () => [{ id: 'ws1', path: dir }],
        get: () => ({ id: 'ws1', path: dir }),
        create: async (p) => ({ id: 'ws1', path: p }),
      },
      attachments: {
        async saveImage(input) {
          savedImages.push({ mediaType: input.mediaType, name: input.name, byteLength: input.data.byteLength });
          return { attachmentId: 'att_001', mediaType: input.mediaType, bytes: input.data.byteLength };
        },
      },
      agents: {
        get: (id) => agentsMap.get(id),
        list: () => [...agentsMap.values()],
        create: async ({ sessionId, meta }) => {
          const session = { id: sessionId, header: { cwd: meta?.cwd } };
          const agent: DshAgent = {
            id: sessionId,
            status: 'idle',
            session,
            ctx,
            cancel() {},
            async whenIdle() {},
            followup(m) {
              sentPrompts.push(m);
            },
            steer(m) {
              sentPrompts.push(m);
            },
          };
          agentsMap.set(sessionId, agent);
          return { agent, async dispose() { agentsMap.delete(sessionId); } };
        },
        resume: async () => {
          throw new Error('no resume');
        },
      },
      effect: (cb) => {
        const d = cb();
        return () => { if (typeof d === 'function') d(); };
      },
      on: (ev, fn) => {
        const arr = listeners.get(ev) ?? [];
        arr.push(fn);
        listeners.set(ev, arr);
        return () => {};
      },
    };

    const outbound: Array<{ platform: PlatformId; message: OutboundMessage }> = [];
    const port: OutboundAdapterPort = {
      async sendMessage(platform, message): Promise<SentMessageHandle> {
        outbound.push({ platform, message });
        return { messageId: 'm1' };
      },
    };

    const bridge = new DshImBridge(ctx, store, port);
    bridge.install();

    // 1. Inbound image-only message (empty text!) -> committed to ctx.attachments as native ImageBlock
    await bridge.handleInboundMessage({
      platform: 'telegram',
      messageId: 'tg-img-1',
      chatId: '100',
      chatType: 'dm',
      senderId: 'u1',
      text: '',
      attachments: [
        {
          kind: 'image',
          filename: 'photo.png',
          mimeType: 'image/png',
          data: PNG_BYTES,
          localPath: outImg,
        },
      ],
      timestamp: Date.now(),
    });

    assert.equal(savedImages.length, 1);
    assert.equal(savedImages[0].mediaType, 'image/png');
    assert.equal(sentPrompts.length, 1);
    assert.equal(sentPrompts[0].content.length, 2);
    assert.equal(sentPrompts[0].content[0].type, 'text');
    assert.equal(sentPrompts[0].content[1].type, 'image');

    // 2. Agent replies with [IM_IMAGE:...] and [IM_FILE:...] directives -> bridge sends attachments
    const binding = store.getBinding('telegram', '100')!;
    const ag = agentsMap.get(binding.sessionId)!;
    const emitEvent = (ev: DshSessionEvent) => {
      for (const fn of listeners.get('session/event') ?? []) fn(ag.session, ev);
    };
    emitEvent({
      type: 'assistant/chunk',
      chunk: { type: 'text-delta', text: `图表如下：\n[IM_IMAGE:${outImg}]\n[IM_FILE:${outPdf}]` },
    });
    emitEvent({ type: 'turn/end', reason: { kind: 'completed' } });
    await new Promise((r) => setTimeout(r, 60));

    assert.ok(outbound.some((o) => o.message.text === '图表如下：'));
    const mediaOut = outbound.find((o) => (o.message.attachments?.length ?? 0) === 2);
    assert.ok(mediaOut);
    assert.deepEqual(
      mediaOut.message.attachments?.map((a) => a.kind),
      ['image', 'file'],
    );

    // 3. /send command
    await bridge.handleInboundMessage({
      platform: 'telegram',
      messageId: 'tg-send-cmd',
      chatId: '100',
      chatType: 'dm',
      senderId: 'u1',
      text: `/send file ${outPdf}`,
      timestamp: Date.now(),
    });
    assert.ok(outbound.some((o) => o.message.attachments?.[0]?.kind === 'file'));

    await bridge.dispose();
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('WeChat iLink multimedia: AES-128-ECB CDN download (image/voice/file) and getuploadurl + CDN upload + sendmessage', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-wx-media-'));
  const inboundKey = randomBytes(16);
  const encPng = aes128EcbEncrypt(PNG_BYTES, inboundKey);
  const encSilk = aes128EcbEncrypt(SILK_BYTES, inboundKey);
  const encPdf = aes128EcbEncrypt(PDF_BYTES, inboundKey);

  const uploadUrlRequests: any[] = [];
  const cdnUploads: Buffer[] = [];
  const sentMessages: any[] = [];
  let pollCount = 0;

  const mockServer = createServer(async (req, res) => {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(Buffer.from(c));
    const bodyBuf = Buffer.concat(chunks);

    if (req.url?.startsWith('/c2c/download')) {
      const u = new URL(req.url, 'http://127.0.0.1');
      const p = u.searchParams.get('encrypted_query_param');
      res.writeHead(200, { 'content-type': 'application/octet-stream' });
      if (p === 'img_q') res.end(encPng);
      else if (p === 'voice_q') res.end(encSilk);
      else res.end(encPdf);
      return;
    }

    if (req.url === '/ilink/bot/getupdates') {
      pollCount += 1;
      res.writeHead(200, { 'content-type': 'application/json' });
      if (pollCount === 1) {
        res.end(
          JSON.stringify({
            errcode: 0,
            get_updates_buf: 'buf_m1',
            msgs: [
              {
                message_id: 'wx_mm_1',
                from_user_id: 'u_wx@im.wechat',
                context_token: 'CTX_MM',
                item_list: [
                  { type: 2, image_item: { media: { encrypt_query_param: 'img_q', aes_key: inboundKey.toString('base64') } } },
                  {
                    type: 3,
                    voice_item: {
                      text: '请帮我总结附件',
                      playtime: 4000,
                      media: { encrypt_query_param: 'voice_q', aes_key: inboundKey.toString('base64') },
                    },
                  },
                  {
                    type: 4,
                    file_item: {
                      file_name: 'contract.pdf',
                      len: String(PDF_BYTES.length),
                      media: { encrypt_query_param: 'file_q', aes_key: inboundKey.toString('base64') },
                    },
                  },
                ],
              },
            ],
          }),
        );
      } else {
        setTimeout(() => {
          if (!res.writableEnded) res.end(JSON.stringify({ errcode: 0, get_updates_buf: 'buf_m1', msgs: [] }));
        }, 200);
      }
      return;
    }

    if (req.url === '/ilink/bot/getuploadurl') {
      const json = JSON.parse(bodyBuf.toString('utf8'));
      uploadUrlRequests.push(json);
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ errcode: 0, upload_param: `up_${json.media_type}` }));
      return;
    }

    if (req.url?.startsWith('/c2c/upload')) {
      cdnUploads.push(bodyBuf);
      res.writeHead(200, { 'x-encrypted-param': `dl_param_${cdnUploads.length}` });
      res.end('ok');
      return;
    }

    if (req.url === '/ilink/bot/sendmessage') {
      sentMessages.push(JSON.parse(bodyBuf.toString('utf8')));
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ errcode: 0 }));
      return;
    }

    res.writeHead(404);
    res.end();
  });

  await new Promise<void>((r) => mockServer.listen(0, '127.0.0.1', r));
  const port = (mockServer.address() as any).port;
  const base = `http://127.0.0.1:${port}`;

  try {
    const store = new ImBotStore(dir);
    await store.load();
    await store.updateChannelConfig('wechat', {
      enabled: true,
      mode: 'ilink',
      ilinkBaseUrl: base,
      ilinkCdnBaseUrl: `${base}/c2c`,
      botToken: 'tok_media',
    });

    const inbound: InboundMessage[] = [];
    const registry = new ChannelRegistry({
      logger: silentLogger,
      store,
      callbacks: {
        onMessage: async (m) => { inbound.push(m); },
        onApprovalCallback: async () => 'ok',
      },
    });

    await registry.startChannel('wechat');
    await new Promise((r) => setTimeout(r, 150));

    // Verify inbound decryption & persistence of image + voice + file
    assert.equal(inbound.length, 1);
    assert.equal(inbound[0].text, '请帮我总结附件');
    assert.equal(inbound[0].attachments?.length, 3);
    assert.deepEqual(
      inbound[0].attachments?.map((a) => a.kind),
      ['image', 'voice', 'file'],
    );
    assert.equal(inbound[0].attachments?.[1].transcript, '请帮我总结附件');
    assert.equal(inbound[0].attachments?.[1].durationSec, 4);
    assert.equal(inbound[0].attachments?.[2].filename, 'contract.pdf');
    assert.deepEqual(new Uint8Array(await readFile(inbound[0].attachments![0].localPath!)), PNG_BYTES);
    assert.deepEqual(await readFile(inbound[0].attachments![2].localPath!), PDF_BYTES);

    // Verify outbound image + voice + file encryption, upload, and sendmessage
    await registry.sendMessage('wechat', {
      chatId: 'u_wx@im.wechat',
      text: '处理完成',
      attachments: [
        { kind: 'image', filename: 'res.png', data: PNG_BYTES },
        { kind: 'voice', filename: 'reply.silk', data: SILK_BYTES },
        { kind: 'file', filename: 'summary.pdf', data: PDF_BYTES },
      ],
      meta: inbound[0].meta,
    });

    assert.equal(uploadUrlRequests.length, 3);
    assert.deepEqual(
      uploadUrlRequests.map((r) => r.media_type),
      [1, 4, 3],
    );
    assert.equal(cdnUploads.length, 3);
    // Verify uploaded ciphertext decrypts back to original plaintext using sent aeskey!
    const decryptedUploadedImg = aes128EcbDecrypt(cdnUploads[0], parseAes128Key(uploadUrlRequests[0].aeskey));
    assert.deepEqual(new Uint8Array(decryptedUploadedImg), PNG_BYTES);

    // 1 text + 3 media sendmessage calls
    assert.equal(sentMessages.length, 4);
    assert.equal(sentMessages[0].msg.item_list[0].type, 1);
    assert.equal(sentMessages[1].msg.item_list[0].type, 2);
    assert.equal(sentMessages[2].msg.item_list[0].type, 3);
    assert.equal(sentMessages[3].msg.item_list[0].type, 4);
    assert.equal(sentMessages[3].msg.item_list[0].file_item.file_name, 'summary.pdf');

    await registry.stopAll();
  } finally {
    mockServer.closeAllConnections?.();
    mockServer.close();
    await rm(dir, { recursive: true, force: true });
  }
});

test('Telegram multimedia: inbound photo/voice/document getFile download + outbound multipart sendPhoto/sendVoice/sendDocument', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-tg-media-'));
  const multipartCalls: Array<{ method: string; bodyText: string }> = [];

  const mockTg = createServer(async (req, res) => {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(Buffer.from(c));
    const bodyBuf = Buffer.concat(chunks);

    if (req.url === '/botTEST_TOKEN/getFile') {
      const json = JSON.parse(bodyBuf.toString('utf8'));
      const map: Record<string, string> = {
        f_photo: 'photos/p1.png',
        f_voice: 'voice/v1.ogg',
        f_doc: 'docs/d1.pdf',
      };
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: true, result: { file_path: map[json.file_id] } }));
      return;
    }
    if (req.url === '/file/botTEST_TOKEN/photos/p1.png') {
      res.writeHead(200, { 'content-type': 'image/png' });
      res.end(PNG_BYTES);
      return;
    }
    if (req.url === '/file/botTEST_TOKEN/voice/v1.ogg') {
      res.writeHead(200, { 'content-type': 'audio/ogg' });
      res.end(OGG_BYTES);
      return;
    }
    if (req.url === '/file/botTEST_TOKEN/docs/d1.pdf') {
      res.writeHead(200, { 'content-type': 'application/pdf' });
      res.end(PDF_BYTES);
      return;
    }

    const m = req.url?.match(/^\/botTEST_TOKEN\/(sendPhoto|sendVoice|sendDocument|sendMessage)$/);
    if (m) {
      multipartCalls.push({ method: m[1], bodyText: bodyBuf.toString('latin1') });
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: true, result: { message_id: 777 } }));
      return;
    }
    res.writeHead(404);
    res.end();
  });

  await new Promise<void>((r) => mockTg.listen(0, '127.0.0.1', r));
  const tgPort = (mockTg.address() as any).port;

  try {
    const store = new ImBotStore(dir);
    await store.load();
    await store.updateChannelConfig('telegram', {
      enabled: true,
      mode: 'webhook',
      botToken: 'TEST_TOKEN',
      apiBaseUrl: `http://127.0.0.1:${tgPort}`,
    });

    const inbound: InboundMessage[] = [];
    const registry = new ChannelRegistry({
      logger: silentLogger,
      store,
      callbacks: {
        onMessage: async (m) => { inbound.push(m); },
        onApprovalCallback: async () => 'ok',
      },
    });

    // Deliver inbound webhook containing photo + voice + document
    const whServer = createServer(async (req, res) => {
      await registry.handleWebhook('telegram', req, res);
    });
    await new Promise<void>((r) => whServer.listen(0, '127.0.0.1', r));
    const whPort = (whServer.address() as any).port;

    await fetch(`http://127.0.0.1:${whPort}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        update_id: 1,
        message: {
          message_id: 55,
          chat: { id: 9001, type: 'private' },
          from: { id: 42, first_name: 'Alice' },
          caption: '看看这几个文件',
          photo: [{ file_id: 'small' }, { file_id: 'f_photo' }],
          voice: { file_id: 'f_voice', duration: 6 },
          document: { file_id: 'f_doc', file_name: 'spec.pdf', mime_type: 'application/pdf' },
        },
      }),
    });
    await new Promise((r) => setTimeout(r, 120));

    assert.equal(inbound.length, 1);
    assert.equal(inbound[0].text, '看看这几个文件');
    assert.equal(inbound[0].attachments?.length, 3);
    assert.deepEqual(
      inbound[0].attachments?.map((a) => a.kind),
      ['image', 'voice', 'file'],
    );
    assert.equal(inbound[0].attachments?.[1].durationSec, 6);
    assert.ok(existsSync(inbound[0].attachments![0].localPath!));
    assert.ok(existsSync(inbound[0].attachments![1].localPath!));
    assert.ok(existsSync(inbound[0].attachments![2].localPath!));

    // Outbound sendPhoto + sendVoice + sendDocument
    await registry.sendMessage('telegram', {
      chatId: '9001',
      text: '结果来了',
      attachments: [
        { kind: 'image', filename: 'pic.png', data: PNG_BYTES },
        { kind: 'voice', filename: 'v.ogg', data: OGG_BYTES },
        { kind: 'file', filename: 'out.pdf', data: PDF_BYTES },
      ],
    });

    assert.deepEqual(
      multipartCalls.map((c) => c.method),
      ['sendMessage', 'sendPhoto', 'sendVoice', 'sendDocument'],
    );
    assert.ok(multipartCalls[1].bodyText.includes('filename="pic.png"'));
    assert.ok(multipartCalls[2].bodyText.includes('filename="v.ogg"'));
    assert.ok(multipartCalls[3].bodyText.includes('filename="out.pdf"'));

    whServer.closeAllConnections?.();
    whServer.close();
    await registry.stopAll();
  } finally {
    mockTg.closeAllConnections?.();
    mockTg.close();
    await rm(dir, { recursive: true, force: true });
  }
});

test('QQ OneBot v11 multimedia: inbound image/record/group_upload + outbound image/record/upload_group_file', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-imbot-qq-media-'));

  const mediaServer = createServer((req, res) => {
    if (req.url === '/a.png') {
      res.writeHead(200, { 'content-type': 'image/png' });
      res.end(PNG_BYTES);
    } else if (req.url === '/b.ogg') {
      res.writeHead(200, { 'content-type': 'audio/ogg' });
      res.end(OGG_BYTES);
    } else {
      res.writeHead(200, { 'content-type': 'application/pdf' });
      res.end(PDF_BYTES);
    }
  });
  await new Promise<void>((r) => mediaServer.listen(0, '127.0.0.1', r));
  const mPort = (mediaServer.address() as any).port;

  const wss = new WebSocketServer({ host: '127.0.0.1', port: 0 });
  await new Promise<void>((r) => wss.once('listening', r));
  const wsPort = (wss.address() as any).port;
  const sentFrames: any[] = [];

  wss.on('connection', (ws) => {
    ws.send(
      JSON.stringify({
        post_type: 'message',
        message_type: 'private',
        self_id: 10001,
        user_id: 30003,
        message_id: 501,
        message: [
          { type: 'text', data: { text: '看这张图和语音' } },
          { type: 'image', data: { url: `http://127.0.0.1:${mPort}/a.png` } },
          { type: 'record', data: { url: `http://127.0.0.1:${mPort}/b.ogg` } },
        ],
      }),
    );
    ws.send(
      JSON.stringify({
        post_type: 'notice',
        notice_type: 'group_upload',
        self_id: 10001,
        group_id: 77777,
        user_id: 30003,
        time: Math.floor(Date.now() / 1000),
        file: { id: 'f1', name: 'logs.pdf', size: PDF_BYTES.length, url: `http://127.0.0.1:${mPort}/logs.pdf` },
      }),
    );
    ws.on('message', (raw) => sentFrames.push(JSON.parse(raw.toString())));
  });

  try {
    const store = new ImBotStore(dir);
    await store.load();
    await store.updateChannelConfig('qq', {
      enabled: true,
      mode: 'onebot11',
      onebotMode: 'forward',
      onebotWsUrl: `ws://127.0.0.1:${wsPort}`,
      groupPolicy: 'open',
    });

    const inbound: InboundMessage[] = [];
    const registry = new ChannelRegistry({
      logger: silentLogger,
      store,
      callbacks: {
        onMessage: async (m) => { inbound.push(m); },
        onApprovalCallback: async () => 'ok',
      },
    });

    await registry.startChannel('qq');
    await new Promise((r) => setTimeout(r, 180));

    assert.equal(inbound.length, 2);
    const dm = inbound.find((m) => m.chatType === 'dm')!;
    assert.equal(dm.text, '看这张图和语音');
    assert.deepEqual(
      dm.attachments?.map((a) => a.kind),
      ['image', 'voice'],
    );
    assert.ok(existsSync(dm.attachments![0].localPath!));

    const grpFile = inbound.find((m) => m.chatType === 'group')!;
    assert.equal(grpFile.attachments?.[0].kind, 'file');
    assert.equal(grpFile.attachments?.[0].filename, 'logs.pdf');

    // Outbound image + voice + file to group
    await registry.sendMessage('qq', {
      chatId: 'ob-group:77777',
      text: '已生成结果',
      attachments: [
        { kind: 'image', filename: 'img.png', data: PNG_BYTES },
        { kind: 'voice', filename: 'say.ogg', data: OGG_BYTES },
        { kind: 'file', filename: 'res.pdf', data: PDF_BYTES },
      ],
    });
    await new Promise((r) => setTimeout(r, 80));

    // Expect: send_group_msg (record), send_group_msg (text+image), upload_group_file
    assert.ok(sentFrames.some((f) => f.action === 'send_group_msg' && f.params.message[0].type === 'record'));
    assert.ok(
      sentFrames.some(
        (f) =>
          f.action === 'send_group_msg' &&
          f.params.message.some((s: any) => s.type === 'image' && String(s.data.file).startsWith('base64://')),
      ),
    );
    const fileUpload = sentFrames.find((f) => f.action === 'upload_group_file');
    assert.ok(fileUpload);
    assert.equal(fileUpload.params.name, 'res.pdf');
    assert.ok(existsSync(fileUpload.params.file));

    await registry.stopAll();
  } finally {
    mediaServer.closeAllConnections?.();
    mediaServer.close();
    wss.close();
    await rm(dir, { recursive: true, force: true });
  }
});
