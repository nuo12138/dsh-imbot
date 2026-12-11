import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, extname, join, resolve } from 'node:path';
import type { MediaAttachment, MediaKind, PlatformId } from '../shared/types.js';

export const MAX_MEDIA_BYTES = 25 * 1024 * 1024; // 25 MiB default cap

const EXT_TO_MIME: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.bmp': 'image/bmp',
  '.ogg': 'audio/ogg',
  '.oga': 'audio/ogg',
  '.opus': 'audio/opus',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
  '.amr': 'audio/amr',
  '.silk': 'audio/silk',
  '.slk': 'audio/silk',
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain',
  '.md': 'text/markdown',
  '.json': 'application/json',
  '.zip': 'application/zip',
  '.tar': 'application/x-tar',
  '.gz': 'application/gzip',
  '.csv': 'text/csv',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};

const MIME_TO_EXT: Record<string, string> = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/gif': '.gif',
  'image/webp': '.webp',
  'image/bmp': '.bmp',
  'audio/ogg': '.ogg',
  'audio/opus': '.ogg',
  'audio/mpeg': '.mp3',
  'audio/wav': '.wav',
  'audio/mp4': '.m4a',
  'audio/amr': '.amr',
  'audio/silk': '.silk',
  'video/mp4': '.mp4',
  'application/pdf': '.pdf',
  'text/plain': '.txt',
  'application/json': '.json',
  'application/zip': '.zip',
};

/** Detect MIME type from magic bytes or filename extension. */
export function detectMimeType(bytes?: Uint8Array, filename?: string, fallback = 'application/octet-stream'): string {
  if (bytes && bytes.length >= 12) {
    if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'image/png';
    if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
    if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38) return 'image/gif';
    if (
      bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
    ) {
      return 'image/webp';
    }
    if (bytes[0] === 0x4f && bytes[1] === 0x67 && bytes[2] === 0x67 && bytes[3] === 0x53) return 'audio/ogg';
    if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
      bytes[8] === 0x57 && bytes[9] === 0x41 && bytes[10] === 0x56 && bytes[11] === 0x45) {
      return 'audio/wav';
    }
    if ((bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0)) {
      return 'audio/mpeg';
    }
    if (bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) return 'application/pdf';
    if (bytes[0] === 0x23 && bytes[1] === 0x21 && bytes[2] === 0x41 && bytes[3] === 0x4d && bytes[4] === 0x52) {
      return 'audio/amr';
    }
    // WeChat/QQ SILK header: "\x02#!SILK_V3" or "#!SILK_V3"
    const headStr = Buffer.from(bytes.subarray(0, 10)).toString('ascii');
    if (headStr.includes('#!SILK')) return 'audio/silk';
  }
  if (filename) {
    const ext = extname(filename).toLowerCase();
    if (ext && EXT_TO_MIME[ext]) return EXT_TO_MIME[ext];
  }
  return fallback;
}

export function inferMediaKind(mimeType?: string, filename?: string): MediaKind {
  const mime = (mimeType || detectMimeType(undefined, filename)).toLowerCase();
  if (mime.startsWith('image/')) return 'image';
  if (mime === 'audio/ogg' || mime === 'audio/opus' || mime === 'audio/amr' || mime === 'audio/silk') return 'voice';
  if (mime.startsWith('audio/')) return 'audio';
  if (mime.startsWith('video/')) return 'video';
  return 'file';
}

export function extensionForMime(mimeType?: string, fallbackExt = '.bin'): string {
  if (!mimeType) return fallbackExt;
  const clean = mimeType.split(';')[0].trim().toLowerCase();
  return MIME_TO_EXT[clean] || fallbackExt;
}

export function sanitizeFilename(raw: string, fallback = 'attachment.bin'): string {
  const base = basename(raw || fallback).replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').trim();
  return base || fallback;
}

/** Save media bytes under `<dataDir>/media/<platform>/` and return the absolute file path. */
export async function saveMediaFile(params: {
  dataDir: string;
  platform: PlatformId;
  bytes: Uint8Array;
  filename?: string;
  mimeType?: string;
  kind: MediaKind;
}): Promise<{ localPath: string; filename: string; mimeType: string; size: number }> {
  const mimeType = params.mimeType || detectMimeType(params.bytes, params.filename);
  const defaultExt = extensionForMime(
    mimeType,
    params.kind === 'image' ? '.jpg' : params.kind === 'voice' ? '.ogg' : '.bin',
  );
  const rawName = params.filename ? sanitizeFilename(params.filename) : `${params.kind}_${Date.now()}${defaultExt}`;
  const finalName = extname(rawName) ? rawName : `${rawName}${defaultExt}`;

  const dir = join(params.dataDir, 'media', params.platform);
  await mkdir(dir, { recursive: true });
  const uniqueName = `${Date.now()}_${randomBytes(3).toString('hex')}_${finalName}`;
  const localPath = join(dir, uniqueName);
  await writeFile(localPath, params.bytes);

  return {
    localPath,
    filename: finalName,
    mimeType,
    size: params.bytes.byteLength,
  };
}

/** Download a remote URL into the media directory with byte size enforcement. */
export async function downloadMediaToFile(params: {
  url: string;
  dataDir: string;
  platform: PlatformId;
  kind?: MediaKind;
  filename?: string;
  headers?: Record<string, string>;
  maxBytes?: number;
  signal?: AbortSignal;
}): Promise<MediaAttachment> {
  const maxBytes = params.maxBytes ?? MAX_MEDIA_BYTES;
  const res = await fetch(params.url, {
    headers: params.headers,
    signal: params.signal,
  });
  if (!res.ok) {
    throw new Error(`Media download failed (${res.status}) from ${params.url}`);
  }
  const declaredLen = Number(res.headers.get('content-length') || '0');
  if (declaredLen > maxBytes) {
    throw new Error(`Media exceeds max size limit (${declaredLen} > ${maxBytes} bytes)`);
  }
  const arrayBuf = await res.arrayBuffer();
  const bytes = new Uint8Array(arrayBuf);
  if (bytes.byteLength > maxBytes) {
    throw new Error(`Media exceeds max size limit (${bytes.byteLength} > ${maxBytes} bytes)`);
  }

  const headerMime = res.headers.get('content-type')?.split(';')[0]?.trim();
  const mimeType =
    headerMime && headerMime !== 'application/octet-stream'
      ? headerMime
      : detectMimeType(bytes, params.filename);
  const kind = params.kind ?? inferMediaKind(mimeType, params.filename);

  const saved = await saveMediaFile({
    dataDir: params.dataDir,
    platform: params.platform,
    bytes,
    filename: params.filename,
    mimeType,
    kind,
  });

  return {
    kind,
    filename: saved.filename,
    mimeType: saved.mimeType,
    size: saved.size,
    localPath: saved.localPath,
    url: params.url,
    data: bytes,
  };
}

/** Load bytes + metadata for an outbound MediaAttachment (from memory, localPath, or remote URL). */
export async function resolveOutboundMedia(
  attachment: MediaAttachment,
  maxBytes = MAX_MEDIA_BYTES,
): Promise<{
  bytes: Uint8Array;
  filename: string;
  mimeType: string;
  kind: MediaKind;
  localPath?: string;
}> {
  let bytes: Uint8Array;
  let filename = attachment.filename;

  if (attachment.data && attachment.data.byteLength > 0) {
    bytes = attachment.data;
  } else if (attachment.localPath) {
    const abs = resolve(attachment.localPath);
    const buf = await readFile(abs);
    if (buf.byteLength > maxBytes) {
      throw new Error(`Outbound media too large (${buf.byteLength} > ${maxBytes} bytes): ${abs}`);
    }
    bytes = new Uint8Array(buf);
    if (!filename) filename = basename(abs);
  } else if (attachment.url) {
    const res = await fetch(attachment.url);
    if (!res.ok) throw new Error(`Failed to fetch outbound media URL (${res.status}): ${attachment.url}`);
    const arr = await res.arrayBuffer();
    if (arr.byteLength > maxBytes) {
      throw new Error(`Outbound media too large (${arr.byteLength} > ${maxBytes} bytes)`);
    }
    bytes = new Uint8Array(arr);
    if (!filename) {
      try {
        filename = basename(new URL(attachment.url).pathname) || undefined;
      } catch {
        // ignore
      }
    }
  } else {
    throw new Error('Outbound media attachment requires data, localPath, or url');
  }

  const mimeType = attachment.mimeType || detectMimeType(bytes, filename);
  const kind = attachment.kind || inferMediaKind(mimeType, filename);
  const ext = extensionForMime(mimeType, kind === 'image' ? '.png' : kind === 'voice' ? '.ogg' : '.bin');
  const finalName = sanitizeFilename(filename || `${kind}_${Date.now()}${ext}`);

  return {
    bytes,
    filename: extname(finalName) ? finalName : `${finalName}${ext}`,
    mimeType,
    kind,
    localPath: attachment.localPath,
  };
}

/**
 * WeChat iLink CDN symmetric crypto: AES-128-ECB with PKCS#7 padding.
 */
export function parseAes128Key(keyInput: string | Buffer): Buffer {
  if (Buffer.isBuffer(keyInput)) {
    if (keyInput.length === 16) return keyInput;
    throw new Error(`AES-128 key must be 16 bytes (got ${keyInput.length})`);
  }
  const trimmed = keyInput.trim();
  // 32-char hex string -> 16 bytes
  if (/^[0-9a-fA-F]{32}$/.test(trimmed)) {
    return Buffer.from(trimmed, 'hex');
  }
  // Base64 -> may decode directly to 16 bytes, OR decode to 32-char ASCII hex (some iLink clients encode hex as base64)
  const b64 = Buffer.from(trimmed, 'base64');
  if (b64.length === 16) return b64;
  if (b64.length === 32 && /^[0-9a-fA-F]{32}$/.test(b64.toString('ascii'))) {
    return Buffer.from(b64.toString('ascii'), 'hex');
  }
  throw new Error(`Unsupported AES-128 key encoding (decoded ${b64.length} bytes)`);
}

export function aes128EcbEncrypt(plaintext: Uint8Array, key: Buffer): Buffer {
  const cipher = createCipheriv('aes-128-ecb', key, null);
  cipher.setAutoPadding(true);
  return Buffer.concat([cipher.update(plaintext), cipher.final()]);
}

export function aes128EcbDecrypt(ciphertext: Uint8Array, key: Buffer): Buffer {
  const decipher = createDecipheriv('aes-128-ecb', key, null);
  decipher.setAutoPadding(true);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]);
}

export function md5Hex(bytes: Uint8Array): string {
  return createHash('md5').update(bytes).digest('hex');
}

/**
 * Extract outbound media directives produced by the DSH Agent:
 *   - `[IM_IMAGE:/abs/path/to/file.png]`
 *   - `[IM_VOICE:/abs/path/to/audio.ogg]`
 *   - `[IM_AUDIO:/abs/path/to/music.mp3]`
 *   - `[IM_FILE:/abs/path/to/report.pdf]`
 *   - `[IM_VIDEO:/abs/path/to/clip.mp4]`
 * Also detects markdown image links `![caption](/abs/path/to/img.png)` when the file exists on disk.
 */
export function extractOutboundMediaDirectives(text: string): {
  cleanText: string;
  attachments: MediaAttachment[];
} {
  const attachments: MediaAttachment[] = [];
  const seenPaths = new Set<string>();

  const directiveRe = /\[IM_(IMAGE|VOICE|AUDIO|FILE|VIDEO):([^\]]+)\]/gi;
  let cleanText = text.replace(directiveRe, (_match, rawKind: string, rawTarget: string) => {
    const kind = rawKind.toLowerCase() as MediaKind;
    const target = rawTarget.trim().replace(/^["']|["']$/g, '');
    if (!target) return '';

    if (/^https?:\/\//i.test(target)) {
      if (!seenPaths.has(target)) {
        seenPaths.add(target);
        attachments.push({ kind, url: target });
      }
      return '';
    }

    const abs = resolve(target);
    if (existsSync(abs) && !seenPaths.has(abs)) {
      seenPaths.add(abs);
      attachments.push({
        kind,
        localPath: abs,
        filename: basename(abs),
        mimeType: detectMimeType(undefined, abs),
      });
      return '';
    }
    return '';
  });

  // Also detect markdown images pointing to existing local files: ![alt](/path/to/img.png) or ![alt](file:///...)
  const mdImageRe = /!\[([^\]]*)\]\(([^)\s]+)\)/g;
  cleanText = cleanText.replace(mdImageRe, (full, alt: string, rawPath: string) => {
    if (/^https?:\/\//i.test(rawPath)) return full;
    const normalized = rawPath.startsWith('file:///')
      ? decodeURIComponent(rawPath.replace(/^file:\/\/\//, '').replace(/^([A-Za-z]:)/, '$1'))
      : rawPath;
    const abs = resolve(normalized);
    if (!existsSync(abs)) return full;
    if (!seenPaths.has(abs)) {
      seenPaths.add(abs);
      attachments.push({
        kind: 'image',
        localPath: abs,
        filename: basename(abs),
        mimeType: detectMimeType(undefined, abs),
        caption: alt || undefined,
      });
    }
    return '';
  });

  return {
    cleanText: cleanText.replace(/\n{3,}/g, '\n\n').trim(),
    attachments,
  };
}
