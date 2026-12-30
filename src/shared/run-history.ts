import type { StudioRunResult } from './workflow'

export type StudioRunStatus = 'success' | 'error'
export type StudioRunSource = 'run' | 'stream' | 'schedule' | 'webhook' | 'integration'

export interface StudioRunRecord {
  id: string
  appId: string
  appName: string
  input: string
  status: StudioRunStatus
  source: StudioRunSource
  /** ISO timestamps */
  startedAt: string
  finishedAt: string
  ms: number
  /** Present when status === 'success'. */
  result?: StudioRunResult
  /** Present when status === 'error'. */
  error?: { message: string; code: string }
}

export interface RunHistoryPayload {
  appId: string
  /** Newest first. */
  runs: StudioRunRecord[]
  /** Total records stored for this app (before `limit`). */
  total: number
  limit: number
}
