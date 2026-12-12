/** Sleep with optional AbortSignal cancellation. */
export declare function sleep(ms: number, signal?: AbortSignal): Promise<void>;
/** Exponential backoff with 25% jitter, capped at maxMs. */
export declare function backoffMs(attempt: number, baseMs?: number, maxMs?: number): number;
/** Split long text into chunks respecting paragraph/newline boundaries and code fences. */
export declare function splitMessageChunks(text: string, maxChars?: number): string[];
/**
 * Render a QR code string into a crisp SVG Data URL (`data:image/svg+xml;base64,...`).
 * Uses only `qrcode/lib/core/qrcode.js` (pure JS math, zero fs/pngjs/CJS dynamic requires),
 * bundled inline into `lib/index.js` so it works identically in every DSH runtime.
 */
export declare function generateQrDataUrl(text: string): Promise<string>;
/** Read full HTTP request body up to maxBytes. */
export declare function readHttpBody(req: import('node:http').IncomingMessage, maxBytes?: number): Promise<Buffer>;
/** Compute SHA-1 hex digest of sorted strings (used by WeChat / WeCom callback signature). */
export declare function wxSignature(parts: string[]): string;
/** Constant-time string comparison. */
export declare function safeStringEqual(a: string, b: string): boolean;
/** Verify Meta/WhatsApp X-Hub-Signature-256 header. */
export declare function verifyHmacSha256(rawBody: Buffer, secret: string, signatureHeader: string): boolean;
/**
 * WeChat / WeCom WXBizMsgCrypt AES-256-CBC (PKCS#7 32-byte block) decryption & encryption.
 * EncodingAESKey is 43 base64 chars -> append '=' -> 32-byte AES key; IV = key.subarray(0, 16).
 */
export declare function wxAesDecrypt(encryptedBase64: string, encodingAesKey: string): {
    message: string;
    receiveId: string;
};
export declare function wxAesEncrypt(message: string, receiveId: string, encodingAesKey: string): string;
/** Extract a tag value from simple WeChat/WeCom XML callback payloads (supports CDATA). */
export declare function extractXmlTag(xml: string, tag: string): string;
/** Escape minimal HTML for Matrix org.matrix.custom.html formatting. */
export declare function escapeHtml(input: string): string;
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
export declare function encodeFeishuFrame(frame: FeishuPbFrame): Uint8Array;
export declare function decodeFeishuFrame(buf: Uint8Array): FeishuPbFrame;
/** Mask sensitive credential values for API / UI display while preserving editability indicator. */
export declare function redactSecret(value: string): string;
/** Strip leading @mentions cleanly from group chat text. */
export declare function stripMentions(text: string): string;
/**
 * Cordis v4 safe optional-service reader:
 * When `ctx.get` exists (real Cordis context), NEVER fall back to `ctx[name]`,
 * because Cordis v4 throws `cannot get property "<name>" without inject` on direct access.
 */
export declare function getOptionalService<T>(ctx: {
    get?: <U = unknown>(name: string) => U | undefined;
}, name: string): T | undefined;
/**
 * Resolve the DSH workspace registry across versions:
 * - DSH 0.2.2-rc.5+ / 0.3.0+: `ctx.workspaceRegistry`
 * - Legacy / mocks: `ctx.workspace`
 */
export declare function getWorkspaceService(ctx: {
    get?: <U = unknown>(name: string) => U | undefined;
}): import('../shared/types.js').DshWorkspaceRegistry | undefined;
/**
 * Convert standard LLM / GitHub-Flavored Markdown into Telegram Bot API `parse_mode: "HTML"`.
 *
 * Why HTML instead of Telegram MarkdownV2:
 * - Only `&`, `<`, `>` need escaping outside tags (punctuation like `.`, `-`, `(`, `)` never breaks).
 * - Inline formatting runs per line after protecting fenced code blocks, inline code, and URLs,
 *   preventing invalid cross-block HTML nesting even on partial streaming chunks.
 */
export declare function markdownToTelegramHtml(markdown: string): string;
