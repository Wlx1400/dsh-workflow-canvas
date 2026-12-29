import { StudioError } from './errors'
import {
  delayWithAbort,
  isRetryableNodeError,
  normalizeNodeFailure,
  retryDelayMs,
} from './error-handling'
import { executeNode, type NodeExecutionInput, type NodeExecutionOutcome } from './nodes'

export interface NodeAttemptResult {
  /** Present when an attempt succeeded. */
  outcome?: NodeExecutionOutcome
  /** Present when all attempts failed (or retry was not applicable). */
  error?: StudioError
  /** Number of retries actually attempted (0 for a first-attempt success/failure). */
  retries: number
}

/**
 * Execute one node with the configured Dify-style retry policy.
 *
 * A node-start event is emitted by the caller once; each retry emits one
 * `node-retry` event. Streaming clients discard the failed attempt's partial
 * text when they receive that event. Cancellation aborts a pending wait and is
 * never retried. The final error is returned rather than wrapped so the engine
 * can apply the configured error strategy (or wrap it when aborting the run).
 */
export async function runNodeAttempts(exec: NodeExecutionInput): Promise<NodeAttemptResult> {
  const retry = exec.node.data.retryConfig
  let retries = 0
  for (;;) {
    try {
      const outcome = await executeNode(exec.node.type, exec)
      return { outcome, retries }
    } catch (error) {
      if (exec.signal?.aborted) throw new StudioError('运行已取消', 'RUN_CANCELLED', 499)
      const normalized = normalizeNodeFailure(error)
      if (
        retry?.enabled === true
        && retries < retry.maxRetries
        && isRetryableNodeError(normalized)
      ) {
        retries += 1
        const delayMs = retryDelayMs(retry, retries)
        exec.emit?.({
          type: 'node-retry',
          at: Date.now(),
          nodeId: exec.node.id,
          attempt: retries,
          maxRetries: retry.maxRetries,
          delayMs,
          error: { message: normalized.message, code: normalized.code },
        })
        await delayWithAbort(delayMs, exec.signal)
        continue
      }
      return { error: normalized, retries }
    }
  }
}
