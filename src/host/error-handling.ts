import { StudioError } from './errors'
import type { StudioNode, StudioRetryConfig } from '../shared/workflow'

export interface FallbackOutcome {
  text: string
  fields: Record<string, string>
}

/** Coerce an arbitrary thrown value into the plugin's stable error shape. */
export function normalizeNodeFailure(error: unknown): StudioError {
  if (error instanceof StudioError) return error
  return new StudioError(error instanceof Error ? error.message : String(error), 'NODE_ERROR', 500)
}

export function isCancellationError(error: StudioError): boolean {
  return error.status === 499 || error.code === 'RUN_CANCELLED' || error.code.endsWith('_CANCELLED')
}

/**
 * Retry only failures that can plausibly recover: network/provider errors and
 * HTTP 408/429/5xx. Deterministic configuration errors (400/401/403/404/413)
 * and cancellations are not retried. Dify 0.10.0 retries every node failure;
 * skipping non-transient errors avoids burning the retry budget on bad input.
 */
export function isRetryableNodeError(error: StudioError): boolean {
  if (isCancellationError(error)) return false
  return error.status === 408 || error.status === 429 || error.status >= 500
}

/**
 * Delay before retry number `retryNumber` (1-based). Dify's current engine uses
 * a fixed interval; when the DSL's `exponential_backoff` block is enabled we
 * honor the documented multiplier, capped by `max_interval`.
 */
export function retryDelayMs(config: StudioRetryConfig, retryNumber: number): number {
  const base = Math.max(0, config.retryIntervalMs)
  const backoff = config.exponentialBackoff
  if (!backoff?.enabled) return Math.round(base)
  const multiplier = Math.max(1, backoff.multiplier)
  const factor = Math.pow(multiplier, Math.max(0, retryNumber - 1))
  const delay = Math.min(base * factor, Math.max(1, backoff.maxIntervalMs))
  return Math.round(Number.isFinite(delay) ? delay : backoff.maxIntervalMs)
}

/** Build the outcome used by the `default-value` strategy. */
export function defaultFallbackOutcome(node: StudioNode, error: StudioError): FallbackOutcome {
  let text = ''
  const fields: Record<string, string> = {}
  for (const item of node.data.defaultValues ?? []) {
    if (item.key === 'text') {
      text = item.value
    } else if (item.key !== 'error_message' && item.key !== 'error_type') {
      fields[item.key] = item.value
    }
  }
  // Dify appends these after user defaults, so they always describe the
  // failure even if a default with the same key was configured.
  fields.error_message = error.message
  fields.error_type = error.code
  return { text, fields }
}

/** Build the outcome used by the `fail-branch` strategy. */
export function failBranchOutcome(error: StudioError): FallbackOutcome {
  return {
    text: error.message,
    fields: {
      error_message: error.message,
      error_type: error.code,
    },
  }
}

/** Cancellable delay used between retry attempts. */
export function delayWithAbort(ms: number, signal?: AbortSignal): Promise<void> {
  if (!Number.isFinite(ms) || ms <= 0) return Promise.resolve()
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new StudioError('运行已取消', 'RUN_CANCELLED', 499))
      return
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    const onAbort = (): void => {
      clearTimeout(timer)
      reject(new StudioError('运行已取消', 'RUN_CANCELLED', 499))
    }
    signal?.addEventListener('abort', onAbort, { once: true })
  })
}
