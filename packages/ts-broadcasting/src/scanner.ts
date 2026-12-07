/**
 * Optional payload scanning types for incoming WebSocket messages
 * (Guardian P8.14).
 */

export type MessageScanVerdict =
  | boolean
  | { allow: true }
  | { allow: false, reason?: string, signature?: string }

export interface MessageScanContext {
  socketId: string
  isBinary: boolean
  byteLength: number
}

export type MessageScanHook = (
  payload: Uint8Array,
  context: MessageScanContext,
) => MessageScanVerdict | Promise<MessageScanVerdict>

export interface ScanConfig {
  /** Scanner function receiving binary payloads (and optionally large text payloads). */
  hook: MessageScanHook
  /**
   * Optionally scan text frames whose UTF-8 byte length is at least this many bytes.
   * When omitted, only binary frames are scanned so ordinary JSON traffic pays nothing.
   */
  textMinBytes?: number
  /**
   * Close the WebSocket connection when a message is rejected.
   * Default: false (an error frame is sent and the connection stays open).
   */
  closeOnReject?: boolean
  /** WebSocket close code used when `closeOnReject` is true. Default: 1008. */
  closeCode?: number
}
