/**
 * Ready-made payload scan adapter over `@zig-utils/anti-virus`.
 *
 * Exported from the `ts-broadcasting/zav` subpath so the core package carries
 * no hard dependency on `@zig-utils/anti-virus`.
 */

import type { MessageScanHook, MessageScanVerdict } from './scanner'

/** Minimal structural type matching `@zig-utils/anti-virus`'s `ZavEngine`. */
export interface ZavEngineLike {
  scanBuffer: (bytes: Uint8Array) => { verdict: string, signature?: string | null }
}

/**
 * Wrap a `@zig-utils/anti-virus` engine instance as a `ts-broadcasting` message
 * scan hook. Any non-`clean` verdict rejects the payload with the detected
 * signature and diagnostic reason.
 */
export function createZavScanner(engine: ZavEngineLike): MessageScanHook {
  return (payload: Uint8Array): MessageScanVerdict => {
    const res = engine.scanBuffer(payload)
    if (res.verdict === 'clean')
      return { allow: true }

    const signature = res.signature ?? undefined
    return {
      allow: false,
      ...(signature ? { signature } : {}),
      reason: res.verdict === 'infected'
        ? `Malware detected: ${signature ?? 'unknown'}`
        : `Scan verdict: ${res.verdict}`,
    }
  }
}
