import type { StudioRunStatus } from './run-history'

export interface MonitorTotals {
  apps: number
  appsWithRuns: number
  runs: number
  success: number
  error: number
  cancelled: number
  /** success / runs; null when runs === 0. */
  successRate: number | null
  totalMs: number
  avgMs: number | null
  inputTokens: number
  outputTokens: number
  totalTokens: number
}

export interface MonitorAppStats {
  appId: string
  appName: string
  runs: number
  success: number
  error: number
  cancelled: number
  successRate: number | null
  totalMs: number
  avgMs: number | null
  lastRunAt: string | null
  inputTokens: number
  outputTokens: number
  totalTokens: number
}

export interface MonitorRecentRun {
  id: string
  appId: string
  appName: string
  status: StudioRunStatus
  cancelled: boolean
  startedAt: string
  ms: number
  /** Flattened output / error preview (bounded server-side). */
  preview: string
  errorCode?: string
}

export interface MonitorStats {
  generatedAt: string
  totals: MonitorTotals
  /** Every app in the index (plus any runs-only app), sorted by runs desc then name. */
  apps: MonitorAppStats[]
  /** Newest first across all apps, up to the requested limit. */
  recent: MonitorRecentRun[]
  retention: { perAppLimit: number }
}
