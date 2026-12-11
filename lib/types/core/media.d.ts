import type { MediaAttachment, MediaKind, PlatformId } from '../shared/types.js';
export declare const MAX_MEDIA_BYTES: number;
/** Detect MIME type from magic bytes or filename extension. */
export declare function detectMimeType(bytes?: Uint8Array, filename?: string, fallback?: string): string;
export declare function inferMediaKind(mimeType?: string, filename?: string): MediaKind;
export declare function extensionForMime(mimeType?: string, fallbackExt?: string): string;
export declare function sanitizeFilename(raw: string, fallback?: string): string;
/** Save media bytes under `<dataDir>/media/<platform>/` and return the absolute file path. */
export declare function saveMediaFile(params: {
    dataDir: string;
    platform: PlatformId;
    bytes: Uint8Array;
    filename?: string;
    mimeType?: string;
    kind: MediaKind;
}): Promise<{
    localPath: string;
    filename: string;
    mimeType: string;
    size: number;
}>;
/** Download a remote URL into the media directory with byte size enforcement. */
export declare function downloadMediaToFile(params: {
    url: string;
    dataDir: string;
    platform: PlatformId;
    kind?: MediaKind;
    filename?: string;
    headers?: Record<string, string>;
    maxBytes?: number;
    signal?: AbortSignal;
}): Promise<MediaAttachment>;
/** Load bytes + metadata for an outbound MediaAttachment (from memory, localPath, or remote URL). */
export declare function resolveOutboundMedia(attachment: MediaAttachment, maxBytes?: number): Promise<{
    bytes: Uint8Array;
    filename: string;
    mimeType: string;
    kind: MediaKind;
    localPath?: string;
}>;
/**
 * WeChat iLink CDN symmetric crypto: AES-128-ECB with PKCS#7 padding.
 */
export declare function parseAes128Key(keyInput: string | Buffer): Buffer;
export declare function aes128EcbEncrypt(plaintext: Uint8Array, key: Buffer): Buffer;
export declare function aes128EcbDecrypt(ciphertext: Uint8Array, key: Buffer): Buffer;
export declare function md5Hex(bytes: Uint8Array): string;
/**
 * Extract outbound media directives produced by the DSH Agent:
 *   - `[IM_IMAGE:/abs/path/to/file.png]`
 *   - `[IM_VOICE:/abs/path/to/audio.ogg]`
 *   - `[IM_AUDIO:/abs/path/to/music.mp3]`
 *   - `[IM_FILE:/abs/path/to/report.pdf]`
 *   - `[IM_VIDEO:/abs/path/to/clip.mp4]`
 * Also detects markdown image links `![caption](/abs/path/to/img.png)` when the file exists on disk.
 */
export declare function extractOutboundMediaDirectives(text: string): {
    cleanText: string;
    attachments: MediaAttachment[];
};
