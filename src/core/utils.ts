import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { create as createQrMatrix } from 'qrcode/lib/core/qrcode.js';

/** Sleep with optional AbortSignal cancellation. */
export function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  if (ms <= 0) return Promise.resolve();
  return new Promise((resolve) => {
    if (signal?.aborted) {
      resolve();
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      resolve();
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

/** Exponential backoff with 25% jitter, capped at maxMs. */
export function backoffMs(attempt: number, baseMs = 1000, maxMs = 60_000): number {
  const exp = Math.min(maxMs, baseMs * Math.pow(2, Math.max(0, attempt)));
  const jitter = exp * 0.25 * Math.random();
  return Math.round(exp * 0.75 + jitter);
}

/** Split long text into chunks respecting paragraph/newline boundaries and code fences. */
export function splitMessageChunks(text: string, maxChars = 3500): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [''];
  const limit = Math.max(200, maxChars);
  if (trimmed.length <= limit) return [trimmed];

  const chunks: string[] = [];
  let remaining = trimmed;

  while (remaining.length > limit) {
    let splitAt = remaining.lastIndexOf('\n\n', limit);
    if (splitAt < limit * 0.35) {
      splitAt = remaining.lastIndexOf('\n', limit);
    }
    if (splitAt < limit * 0.35) {
      splitAt = remaining.lastIndexOf(' ', limit);
    }
    if (splitAt < limit * 0.2) {
      splitAt = limit;
    }
    const part = remaining.slice(0, splitAt).trimEnd();
    if (part) chunks.push(part);
    remaining = remaining.slice(splitAt).trimStart();
  }
  if (remaining) chunks.push(remaining);
  return chunks;
}

/**
 * Render a QR code string into a crisp SVG Data URL (`data:image/svg+xml;base64,...`).
 * Uses only `qrcode/lib/core/qrcode.js` (pure JS math, zero fs/pngjs/CJS dynamic requires),
 * bundled inline into `lib/index.js` so it works identically in every DSH runtime.
 */
export async function generateQrDataUrl(text: string): Promise<string> {
  const qr = createQrMatrix(text, { errorCorrectionLevel: 'M' });
  const size = qr.modules.size;
  const margin = 2;
  const dim = size + margin * 2;
  let paths = '';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (qr.modules.get(r, c)) {
        paths += `M${c + margin},${r + margin}h1v1h-1z`;
      }
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="260" height="260" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="#ffffff"/><path d="${paths}" fill="#000000"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`;
}

/** Read full HTTP request body up to maxBytes. */
export async function readHttpBody(
  req: import('node:http').IncomingMessage,
  maxBytes = 4 * 1024 * 1024,
): Promise<Buffer> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > maxBytes) {
      throw new Error('Request payload too large');
    }
    chunks.push(buf);
  }
  return Buffer.concat(chunks);
}

/** Compute SHA-1 hex digest of sorted strings (used by WeChat / WeCom callback signature). */
export function wxSignature(parts: string[]): string {
  return createHash('sha1')
    .update([...parts].sort().join(''))
    .digest('hex');
}

/** Constant-time string comparison. */
export function safeStringEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a, 'utf8');
  const bb = Buffer.from(b, 'utf8');
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

/** Verify Meta/WhatsApp X-Hub-Signature-256 header. */
export function verifyHmacSha256(rawBody: Buffer, secret: string, signatureHeader: string): boolean {
  if (!signatureHeader.startsWith('sha256=')) return false;
  const expected = 'sha256=' + createHmac('sha256', secret).update(rawBody).digest('hex');
  return safeStringEqual(expected, signatureHeader);
}

/**
 * WeChat / WeCom WXBizMsgCrypt AES-256-CBC (PKCS#7 32-byte block) decryption & encryption.
 * EncodingAESKey is 43 base64 chars -> append '=' -> 32-byte AES key; IV = key.subarray(0, 16).
 */
export function wxAesDecrypt(encryptedBase64: string, encodingAesKey: string): {
  message: string;
  receiveId: string;
} {
  const aesKey = Buffer.from(encodingAesKey + '=', 'base64');
  if (aesKey.length !== 32) {
    throw new Error('Invalid EncodingAESKey: decoded key must be 32 bytes');
  }
  const iv = aesKey.subarray(0, 16);
  const decipher = createDecipheriv('aes-256-cbc', aesKey, iv);
  decipher.setAutoPadding(false);
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(encryptedBase64, 'base64')),
    decipher.final(),
  ]);
  const pad = decrypted[decrypted.length - 1] ?? 0;
  const unpadded = pad > 0 && pad <= 32 ? decrypted.subarray(0, decrypted.length - pad) : decrypted;
  // Format: 16-byte random + 4-byte network-order msgLen + msg + receiveId
  const msgLen = unpadded.readUInt32BE(16);
  const message = unpadded.subarray(20, 20 + msgLen).toString('utf8');
  const receiveId = unpadded.subarray(20 + msgLen).toString('utf8');
  return { message, receiveId };
}

export function wxAesEncrypt(message: string, receiveId: string, encodingAesKey: string): string {
  const aesKey = Buffer.from(encodingAesKey + '=', 'base64');
  if (aesKey.length !== 32) {
    throw new Error('Invalid EncodingAESKey: decoded key must be 32 bytes');
  }
  const iv = aesKey.subarray(0, 16);
  const random16 = randomBytes(16);
  const msgBuf = Buffer.from(message, 'utf8');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(msgBuf.length, 0);
  const idBuf = Buffer.from(receiveId, 'utf8');
  const raw = Buffer.concat([random16, lenBuf, msgBuf, idBuf]);
  const blockSize = 32;
  const padLen = blockSize - (raw.length % blockSize);
  const padBuf = Buffer.alloc(padLen, padLen);
  const padded = Buffer.concat([raw, padBuf]);

  const cipher = createCipheriv('aes-256-cbc', aesKey, iv);
  cipher.setAutoPadding(false);
  const encrypted = Buffer.concat([cipher.update(padded), cipher.final()]);
  return encrypted.toString('base64');
}

/** Extract a tag value from simple WeChat/WeCom XML callback payloads (supports CDATA). */
export function extractXmlTag(xml: string, tag: string): string {
  const cdataRe = new RegExp(`<${tag}><!\\[CDATA\\[([\\s\\S]*?)\\]\\]></${tag}>`);
  const cdataMatch = xml.match(cdataRe);
  if (cdataMatch) return cdataMatch[1];
  const plainRe = new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`);
  const plainMatch = xml.match(plainRe);
  return plainMatch ? plainMatch[1].trim() : '';
}

/** Escape minimal HTML for Matrix org.matrix.custom.html formatting. */
export function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/**
 * Minimal pure-JS Protobuf wire codec for Feishu `pbbp2.Frame`:
 *   1: uint64 SeqID (varint)
 *   2: uint64 LogID (varint)
 *   3: int32 service (varint)
 *   4: int32 method (varint)
 *   5: repeated Header headers (length-delimited: 1=string key, 2=string value)
 *   6: string payload_encoding (length-delimited)
 *   7: string payload_type (length-delimited)
 *   8: bytes payload (length-delimited)
 *   9: string LogIDNew (length-delimited)
 */
export interface FeishuPbHeader {
  key: string;
  value: string;
}

export interface FeishuPbFrame {
  seqId: bigint;
  logId: bigint;
  service: number;
  method: number;
  headers: FeishuPbHeader[];
  payloadEncoding?: string;
  payloadType?: string;
  payload?: Uint8Array;
  logIdNew?: string;
}

function writeVarint(value: bigint): number[] {
  let v = BigInt.asUintN(64, value);
  const out: number[] = [];
  while (v >= 0x80n) {
    out.push(Number((v & 0x7fn) | 0x80n));
    v >>= 7n;
  }
  out.push(Number(v));
  return out;
}

function readVarint(buf: Uint8Array, offset: number): { value: bigint; next: number } {
  let result = 0n;
  let shift = 0n;
  let pos = offset;
  while (pos < buf.length) {
    const byte = buf[pos++];
    result |= BigInt(byte & 0x7f) << shift;
    if ((byte & 0x80) === 0) return { value: result, next: pos };
    shift += 7n;
    if (shift > 64n) throw new Error('Protobuf varint overflow');
  }
  throw new Error('Truncated protobuf varint');
}

function writeTag(fieldNumber: number, wireType: number): number[] {
  return writeVarint(BigInt((fieldNumber << 3) | wireType));
}

function writeLengthDelimited(fieldNumber: number, data: Uint8Array): Uint8Array {
  const tag = writeTag(fieldNumber, 2);
  const len = writeVarint(BigInt(data.length));
  const out = new Uint8Array(tag.length + len.length + data.length);
  out.set(tag, 0);
  out.set(len, tag.length);
  out.set(data, tag.length + len.length);
  return out;
}

function concatBytes(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((sum, p) => sum + p.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const p of parts) {
    out.set(p, offset);
    offset += p.length;
  }
  return out;
}

export function encodeFeishuFrame(frame: FeishuPbFrame): Uint8Array {
  const parts: Uint8Array[] = [];
  const te = new TextEncoder();

  if (frame.seqId !== 0n) {
    parts.push(new Uint8Array([...writeTag(1, 0), ...writeVarint(frame.seqId)]));
  }
  if (frame.logId !== 0n) {
    parts.push(new Uint8Array([...writeTag(2, 0), ...writeVarint(frame.logId)]));
  }
  if (frame.service !== 0) {
    parts.push(new Uint8Array([...writeTag(3, 0), ...writeVarint(BigInt(frame.service))]));
  }
  if (frame.method !== 0) {
    parts.push(new Uint8Array([...writeTag(4, 0), ...writeVarint(BigInt(frame.method))]));
  }
  for (const h of frame.headers) {
    const hParts: Uint8Array[] = [];
    if (h.key) hParts.push(writeLengthDelimited(1, te.encode(h.key)));
    if (h.value) hParts.push(writeLengthDelimited(2, te.encode(h.value)));
    parts.push(writeLengthDelimited(5, concatBytes(hParts)));
  }
  if (frame.payloadEncoding) {
    parts.push(writeLengthDelimited(6, te.encode(frame.payloadEncoding)));
  }
  if (frame.payloadType) {
    parts.push(writeLengthDelimited(7, te.encode(frame.payloadType)));
  }
  if (frame.payload && frame.payload.length > 0) {
    parts.push(writeLengthDelimited(8, frame.payload));
  }
  if (frame.logIdNew) {
    parts.push(writeLengthDelimited(9, te.encode(frame.logIdNew)));
  }
  return concatBytes(parts);
}

function decodeFeishuHeader(buf: Uint8Array): FeishuPbHeader {
  const td = new TextDecoder();
  let key = '';
  let value = '';
  let pos = 0;
  while (pos < buf.length) {
    const tag = readVarint(buf, pos);
    pos = tag.next;
    const field = Number(tag.value >> 3n);
    const wire = Number(tag.value & 7n);
    if (wire === 2) {
      const len = readVarint(buf, pos);
      pos = len.next;
      const slice = buf.subarray(pos, pos + Number(len.value));
      pos += Number(len.value);
      if (field === 1) key = td.decode(slice);
      else if (field === 2) value = td.decode(slice);
    } else if (wire === 0) {
      pos = readVarint(buf, pos).next;
    } else if (wire === 1) {
      pos += 8;
    } else if (wire === 5) {
      pos += 4;
    } else {
      break;
    }
  }
  return { key, value };
}

export function decodeFeishuFrame(buf: Uint8Array): FeishuPbFrame {
  const td = new TextDecoder();
  const frame: FeishuPbFrame = {
    seqId: 0n,
    logId: 0n,
    service: 0,
    method: 0,
    headers: [],
  };
  let pos = 0;
  while (pos < buf.length) {
    const tag = readVarint(buf, pos);
    pos = tag.next;
    const field = Number(tag.value >> 3n);
    const wire = Number(tag.value & 7n);
    if (wire === 0) {
      const val = readVarint(buf, pos);
      pos = val.next;
      if (field === 1) frame.seqId = val.value;
      else if (field === 2) frame.logId = val.value;
      else if (field === 3) frame.service = Number(val.value);
      else if (field === 4) frame.method = Number(val.value);
    } else if (wire === 2) {
      const len = readVarint(buf, pos);
      pos = len.next;
      const slice = buf.subarray(pos, pos + Number(len.value));
      pos += Number(len.value);
      if (field === 5) frame.headers.push(decodeFeishuHeader(slice));
      else if (field === 6) frame.payloadEncoding = td.decode(slice);
      else if (field === 7) frame.payloadType = td.decode(slice);
      else if (field === 8) frame.payload = new Uint8Array(slice);
      else if (field === 9) frame.logIdNew = td.decode(slice);
    } else if (wire === 1) {
      pos += 8;
    } else if (wire === 5) {
      pos += 4;
    } else {
      break;
    }
  }
  return frame;
}

/** Mask sensitive credential values for API / UI display while preserving editability indicator. */
export function redactSecret(value: string): string {
  if (!value) return '';
  if (value.length <= 8) return '****';
  return `${value.slice(0, 4)}****${value.slice(-4)}`;
}

/** Strip leading @mentions cleanly from group chat text. */
export function stripMentions(text: string): string {
  return text
    .replace(/<at[^>]*>.*?<\/at>/gi, '')
    .replace(/<@[A-Z0-9_]+>/gi, '')
    .replace(/@_user_\d+/g, '')
    .trim();
}

/**
 * Cordis v4 safe optional-service reader:
 * When `ctx.get` exists (real Cordis context), NEVER fall back to `ctx[name]`,
 * because Cordis v4 throws `cannot get property "<name>" without inject` on direct access.
 */
export function getOptionalService<T>(ctx: { get?: <U = unknown>(name: string) => U | undefined }, name: string): T | undefined {
  if (typeof ctx.get === 'function') {
    return ctx.get<T>(name);
  }
  try {
    return (ctx as Record<string, unknown>)[name] as T | undefined;
  } catch {
    return undefined;
  }
}

/**
 * Resolve the DSH workspace registry across versions:
 * - DSH 0.2.2-rc.5+ / 0.3.0+: `ctx.workspaceRegistry`
 * - Legacy / mocks: `ctx.workspace`
 */
export function getWorkspaceService(
  ctx: { get?: <U = unknown>(name: string) => U | undefined },
): import('../shared/types.js').DshWorkspaceRegistry | undefined {
  return (
    getOptionalService<import('../shared/types.js').DshWorkspaceRegistry>(ctx, 'workspaceRegistry') ??
    getOptionalService<import('../shared/types.js').DshWorkspaceRegistry>(ctx, 'workspace')
  );
}

function escapeTgHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Convert standard LLM / GitHub-Flavored Markdown into Telegram Bot API `parse_mode: "HTML"`.
 *
 * Why HTML instead of Telegram MarkdownV2:
 * - Only `&`, `<`, `>` need escaping outside tags (punctuation like `.`, `-`, `(`, `)` never breaks).
 * - Inline formatting runs per line after protecting fenced code blocks, inline code, and URLs,
 *   preventing invalid cross-block HTML nesting even on partial streaming chunks.
 */
export function markdownToTelegramHtml(markdown: string): string {
  if (!markdown) return '';
  const normalized = markdown.replace(/\r\n?/g, '\n');

  const codeBlocks: string[] = [];
  const inlineCodes: string[] = [];
  const links: string[] = [];

  const putCodeBlock = (html: string): string => {
    const idx = codeBlocks.length;
    codeBlocks.push(html);
    return `\u0000CB${idx}\u0000`;
  };
  const putInlineCode = (html: string): string => {
    const idx = inlineCodes.length;
    inlineCodes.push(html);
    return `\u0000IC${idx}\u0000`;
  };
  const putLink = (html: string): string => {
    const idx = links.length;
    links.push(html);
    return `\u0000LK${idx}\u0000`;
  };

  // 1. Protect fenced code blocks (closed or unclosed trailing fence during streaming)
  let work = normalized.replace(/```([^\n`]*)\n([\s\S]*?)(?:\n```[ \t]*(?=\n|$)|$)/g, (_m, rawLang: string, code: string) => {
    const lang = rawLang.trim();
    const body = code.replace(/\n$/, '');
    if (lang && /^[a-zA-Z0-9_+#.-]+$/.test(lang)) {
      return putCodeBlock(`<pre><code class="language-${escapeHtml(lang)}">${escapeTgHtml(body)}</code></pre>`);
    }
    return putCodeBlock(`<pre>${escapeTgHtml(body)}</pre>`);
  });

  const formatInlineText = (rawLine: string): string => {
    // Protect inline code spans first (double backticks, then single backticks)
    let line = rawLine.replace(/``([^`\n]+?)``/g, (_m, code: string) => putInlineCode(`<code>${escapeTgHtml(code)}</code>`));
    line = line.replace(/`([^`\n]+?)`/g, (_m, code: string) => putInlineCode(`<code>${escapeTgHtml(code)}</code>`));

    // Protect Markdown links [label](url) so URLs with underscores/asterisks aren't mangled
    line = line.replace(/\[([^\]\n]+)\]\(((?:https?:\/\/|tg:\/\/|mailto:)[^\s)\n]+)\)/g, (_m, label: string, url: string) => {
      const formattedLabel = applyInlineStyles(escapeTgHtml(label));
      return putLink(`<a href="${escapeHtml(url)}">${formattedLabel}</a>`);
    });

    return applyInlineStyles(escapeTgHtml(line));
  };

  const applyInlineStyles = (escaped: string): string => {
    let out = escaped;
    // Bold + Italic ***text***
    out = out.replace(/\*\*\*(?!\s)([^*\n]+?)(?<!\s)\*\*\*/g, '<b><i>$1</i></b>');
    // Bold **text**
    out = out.replace(/\*\*(?!\s)((?:(?!\*\*).)+?)(?<!\s)\*\*/g, '<b>$1</b>');
    // Bold __text__ (word-boundary safe)
    out = out.replace(/(?<![\p{L}\p{N}_])__(?!\s)([^_\n]+?)(?<!\s)__(?![\p{L}\p{N}_])/gu, '<b>$1</b>');
    // Strikethrough ~~text~~
    out = out.replace(/~~(?!\s)([^~\n]+?)(?<!\s)~~/g, '<s>$1</s>');
    // Italic *text* (non-space edges so `2 * 3 * 4` stays intact)
    out = out.replace(/(?<!\*)\*(?!\s)([^*\n]+?)(?<!\s)\*(?!\*)/g, '<i>$1</i>');
    // Italic _text_ (word-boundary safe so `web_fetch_tool` stays intact)
    out = out.replace(/(?<![\p{L}\p{N}_])_(?!\s)([^_\n]+?)(?<!\s)_(?![\p{L}\p{N}_])/gu, '<i>$1</i>');
    return out;
  };

  // 2. Process lines for block constructs (tables, blockquotes, headings, hr, lists)
  const lines = work.split('\n');
  const outLines: string[] = [];

  const isTableSeparator = (line: string): boolean => /^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line);
  const isTableRow = (line: string): boolean => line.includes('|') && !/^\s*\u0000CB\d+\u0000\s*$/.test(line);

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // Standalone code-block placeholder line
    if (/^\s*\u0000CB\d+\u0000\s*$/.test(line)) {
      outLines.push(line.trim());
      i += 1;
      continue;
    }

    // GFM Table block (header + separator + body rows) -> clean monospace <pre>
    if (i + 1 < lines.length && isTableRow(line) && isTableSeparator(lines[i + 1])) {
      const tableRows: string[] = [line, lines[i + 1]];
      i += 2;
      while (i < lines.length && lines[i].trim() !== '' && isTableRow(lines[i])) {
        tableRows.push(lines[i]);
        i += 1;
      }
      const cleaned = tableRows
        .map((row) =>
          row
            .trim()
            .replace(/^\||\|$/g, '')
            .replace(/\*\*([^*]+)\*\*/g, '$1')
            .replace(/`([^`]+)`/g, '$1'),
        )
        .join('\n');
      outLines.push(putCodeBlock(`<pre>${escapeTgHtml(cleaned)}</pre>`));
      continue;
    }

    // Blockquote block (consecutive lines starting with >)
    if (/^\s*>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quoteLines.push(formatInlineText(lines[i].replace(/^\s*>\s?/, '')));
        i += 1;
      }
      outLines.push(`<blockquote>${quoteLines.join('\n')}</blockquote>`);
      continue;
    }

    // Horizontal rule
    if (/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(line)) {
      outLines.push('──────────');
      i += 1;
      continue;
    }

    // ATX Headings (# ~ ######) -> bold line
    const headingMatch = line.match(/^\s*#{1,6}\s+(.+?)\s*#*$/);
    if (headingMatch) {
      const inner = formatInlineText(headingMatch[1]).replace(/<\/?b>/g, '');
      outLines.push(`<b>${inner}</b>`);
      i += 1;
      continue;
    }

    // Unordered list items (-, *, +) -> native bullet •
    const listMatch = line.match(/^(\s*)[-*+]\s+(.+)$/);
    if (listMatch) {
      outLines.push(`${listMatch[1]}• ${formatInlineText(listMatch[2])}`);
      i += 1;
      continue;
    }

    outLines.push(formatInlineText(line));
    i += 1;
  }

  let html = outLines.join('\n');

  // 3. Restore placeholders (links first, then inline code, then fenced code blocks)
  html = html.replace(/\u0000LK(\d+)\u0000/g, (_m, idx: string) => links[Number(idx)] ?? '');
  html = html.replace(/\u0000IC(\d+)\u0000/g, (_m, idx: string) => inlineCodes[Number(idx)] ?? '');
  html = html.replace(/\u0000CB(\d+)\u0000/g, (_m, idx: string) => codeBlocks[Number(idx)] ?? '');

  return html;
}
