import assert from 'node:assert/strict';
import { createHmac, randomBytes } from 'node:crypto';
import test from 'node:test';
import {
  decodeFeishuFrame,
  encodeFeishuFrame,
  extractXmlTag,
  generateQrDataUrl,
  markdownToTelegramHtml,
  splitMessageChunks,
  stripMentions,
  verifyHmacSha256,
  wxAesDecrypt,
  wxAesEncrypt,
  wxSignature,
} from '../src/core/utils.js';

test('Feishu pbbp2 Protobuf frame encode/decode round-trip', () => {
  const payload = new TextEncoder().encode(JSON.stringify({ header: { event_type: 'im.message.receive_v1' } }));
  const encoded = encodeFeishuFrame({
    seqId: 42n,
    logId: 99999999999n,
    service: 1001,
    method: 1,
    headers: [
      { key: 'type', value: 'event' },
      { key: 'message_id', value: 'om_123456' },
    ],
    payloadEncoding: 'utf8',
    payloadType: 'json',
    payload,
    logIdNew: 'log_abc',
  });

  const decoded = decodeFeishuFrame(encoded);
  assert.equal(decoded.seqId, 42n);
  assert.equal(decoded.logId, 99999999999n);
  assert.equal(decoded.service, 1001);
  assert.equal(decoded.method, 1);
  assert.deepEqual(decoded.headers, [
    { key: 'type', value: 'event' },
    { key: 'message_id', value: 'om_123456' },
  ]);
  assert.equal(decoded.payloadEncoding, 'utf8');
  assert.equal(decoded.payloadType, 'json');
  assert.equal(decoded.logIdNew, 'log_abc');
  assert.equal(Buffer.from(decoded.payload!).toString('utf8'), Buffer.from(payload).toString('utf8'));
});

test('WXBizMsgCrypt AES-256-CBC encrypt/decrypt round-trip and signature', () => {
  const encodingAesKey = randomBytes(32).toString('base64').replace(/=+$/, '');
  assert.equal(encodingAesKey.length, 43);

  const plainXml = '<xml><FromUserName><![CDATA[user_01]]></FromUserName><Content><![CDATA[你好 DSH]]></Content></xml>';
  const corpId = 'ww_test_corp_id';

  const cipher = wxAesEncrypt(plainXml, corpId, encodingAesKey);
  const { message, receiveId } = wxAesDecrypt(cipher, encodingAesKey);

  assert.equal(message, plainXml);
  assert.equal(receiveId, corpId);
  assert.equal(extractXmlTag(message, 'FromUserName'), 'user_01');
  assert.equal(extractXmlTag(message, 'Content'), '你好 DSH');

  const sig1 = wxSignature(['tok', '1700000000', 'nonce1', cipher]);
  const sig2 = wxSignature([cipher, 'nonce1', 'tok', '1700000000']);
  assert.equal(sig1, sig2);
  assert.equal(sig1.length, 40);
});

test('HMAC-SHA256 verification for WhatsApp Cloud API webhooks', () => {
  const body = Buffer.from('{"object":"whatsapp_business_account"}');
  const secret = 'my_app_secret';
  const sig = 'sha256=' + createHmac('sha256', secret).update(body).digest('hex');

  assert.equal(verifyHmacSha256(body, secret, sig), true);
  assert.equal(verifyHmacSha256(body, 'wrong_secret', sig), false);
  assert.equal(verifyHmacSha256(body, secret, 'invalid'), false);
});

test('splitMessageChunks preserves content without data loss', () => {
  const longText = Array.from({ length: 40 }, (_, i) => `Paragraph ${i + 1}: ${'x'.repeat(120)}`).join('\n\n');
  const chunks = splitMessageChunks(longText, 500);
  assert.ok(chunks.length > 5);
  for (const c of chunks) {
    assert.ok(c.length <= 500);
  }
  assert.equal(chunks.join('\n\n').replace(/\s+/g, ''), longText.replace(/\s+/g, ''));
});

test('stripMentions removes platform mention markup and QR generates SVG Data URL', async () => {
  assert.equal(stripMentions('<at user_id="ou_1">@Bot</at> 帮我检查日志'), '帮我检查日志');
  assert.equal(stripMentions('<@U12345> /status'), '/status');
  const dataUrl = await generateQrDataUrl('https://weixin.qq.com/x/demo');
  assert.ok(dataUrl.startsWith('data:image/svg+xml;base64,'));
  const decoded = Buffer.from(dataUrl.slice('data:image/svg+xml;base64,'.length), 'base64').toString('utf8');
  assert.ok(decoded.includes('<svg'));
});

test('markdownToTelegramHtml converts GFM Markdown to clean Telegram HTML safely', () => {
  const sample = [
    '## **广州 · 2026年12月11日**',
    '',
    '当前：**14°C，小雨**，使用 `web_fetch_tool` 查询（2 * 3 = 6，a < b & c > d）。',
    '- 第一项 *斜体* 和 ~~删除线~~',
    '- 查看 [官方文档](https://example.com/a_b?x=1&y=2)',
    '> 引用提示：**出门带伞**',
    '',
    '```ts',
    'const x = a < b && c > 0;',
    '```',
  ].join('\n');

  const html = markdownToTelegramHtml(sample);
  assert.ok(html.includes('<b>广州 · 2026年12月11日</b>'));
  assert.ok(!html.includes('<b><b>'));
  assert.ok(html.includes('当前：<b>14°C，小雨</b>'));
  assert.ok(html.includes('<code>web_fetch_tool</code>'));
  assert.ok(html.includes('2 * 3 = 6，a &lt; b &amp; c &gt; d'));
  assert.ok(html.includes('• 第一项 <i>斜体</i> 和 <s>删除线</s>'));
  assert.ok(html.includes('<a href="https://example.com/a_b?x=1&amp;y=2">官方文档</a>'));
  assert.ok(html.includes('<blockquote>引用提示：<b>出门带伞</b></blockquote>'));
  assert.ok(html.includes('<pre><code class="language-ts">const x = a &lt; b &amp;&amp; c &gt; 0;</code></pre>'));

  // Snake_case outside code blocks must NOT be turned into italics
  assert.equal(markdownToTelegramHtml('调用 web_fetch 和 my_var_name'), '调用 web_fetch 和 my_var_name');

  // Partial streaming code fence should still emit valid closed HTML
  assert.equal(markdownToTelegramHtml('```js\nconsole.log(1 < 2)'), '<pre><code class="language-js">console.log(1 &lt; 2)</code></pre>');
});
