import type { StudioHumanInputPrompt, StudioNodeKind, StudioRunResult, StudioRunStep } from './workflow'

/**
 * Streaming run events emitted by the Host NDJSON endpoint
 * `POST /workflow-canvas/run-stream` (one JSON object per line).
 *
 * Event order for a successful run:
 *   run-start -> (node-start -> (node-token | node-reasoning)* -> node-end)* -> run-end
 * Any failure after the stream starts is reported as a single `run-error`;
 * pre-flight failures (bad request, untrusted origin) use the normal JSON error
 * envelope with a non-2xx status instead.
 */
export type StudioRunEvent =
  | { type: 'run-start'; at: number }
  | {
    type: 'node-start'
    at: number
    nodeId: string
    nodeType: StudioNodeKind
    title: string
    /** 1-based execution order along the active path. */
    index: number
  }
  | { type: 'node-token'; at: number; nodeId: string; delta: string }
  /** Separate reasoning stream (native DSH reasoning and separated `<think>` content). */
  | { type: 'node-reasoning'; at: number; nodeId: string; delta: string }
  /** A failed node attempt is being retried; clients should discard that attempt's partial stream. */
  | {
    type: 'node-retry'
    at: number
    nodeId: string
    /** 1-based retry number (the first retry is 1). */
    attempt: number
    maxRetries: number
    delayMs: number
    error: { message: string; code: string }
  }
  | { type: 'node-end'; at: number; nodeId: string; step: StudioRunStep }
  /** Execution paused at a Human Input node; resume through /human-resume or /human-resume-stream. */
  | { type: 'run-paused'; at: number; pause: StudioHumanInputPrompt }
  | { type: 'run-end'; at: number; result: StudioRunResult }
  | { type: 'run-error'; at: number; error: { message: string; code: string } }
