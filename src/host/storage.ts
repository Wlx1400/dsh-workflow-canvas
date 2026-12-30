import { promises as fs } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import { StudioError } from './errors'
import {
  defaultWorkflow,
  normalizeWorkflow,
  type StudioWorkflow,
} from '../shared/workflow'
import type { StudioRunRecord, StudioRunSource } from '../shared/run-history'
import type { StudioRunResult, StudioRunStep } from '../shared/workflow'
import type { MonitorAppStats, MonitorRecentRun, MonitorStats, MonitorTotals } from '../shared/monitor'

export interface StudioHostConfig {
  /** Data directory configured through cordis.patch.yml (`dshHomePath('workflow-canvas')`). */
  dataDir?: string
  /** Optional default model route override; otherwise the DSH agent default is used. */
  provider?: string
  model?: string
  reasoningEffort?: string
  /** Per-LLM-call timeout; defaults to 180 seconds. */
  requestTimeoutMs?: number
  /** Optional explicit runtimes for the code node; otherwise DSH runtime candidates are probed. */
  pythonPath?: string
  nodePath?: string
  /** Code node timeout; defaults to 15 seconds, capped at 60 seconds. */
  codeTimeoutMs?: number
  /** HTTP node timeout; defaults to 30 seconds, capped at 120 seconds. */
  httpTimeoutMs?: number
}

export interface AppSummary {
  id: string
  name: string
  createdAt: string | null
  updatedAt: string | null
}

export interface WorkflowLoadResult {
  appId: string
  workflow: StudioWorkflow
  savedAt: string | null
  isDefault: boolean
  warning?: string
  apps: AppSummary[]
  activeId: string
}

export interface SaveResult {
  id: string
  savedAt: string
  apps: AppSummary[]
}

export interface CreateResult {
  id: string
  workflow: StudioWorkflow
  savedAt: string
  apps: AppSummary[]
}

export interface DeleteResult {
  activeId: string
  apps: AppSummary[]
  workflow: StudioWorkflow
  savedAt: string | null
  isDefault: boolean
  warning?: string
}

/** Input for recording one run into the per-app run history. */
export interface RunRecordInput {
  appId: string
  appName: string
  input: string
  source: StudioRunSource
  startedAt: number
  finishedAt: number
  /** Present for successful runs; stored (truncated) on the record. */
  result?: StudioRunResult
  /** Present for failed runs; message is truncated before storage. */
  error?: { message: string; code: string }
}

export interface RunHistoryList {
  runs: StudioRunRecord[]
  total: number
  limit: number
}

/** Read-only resolution result for tool runs (P2 publish; see docs/PUBLISH.md). */
export interface ResolvedSavedApp {
  appId: string
  appName: string
  workflow: StudioWorkflow
}

export interface StudioStore {
  readonly dataDir: string
  readonly legacyWorkflowPath: string
  readonly workflowsDir: string
  loadApp(id?: string): Promise<WorkflowLoadResult>
  saveApp(rawWorkflow: unknown, id?: string): Promise<SaveResult>
  createApp(name?: string): Promise<CreateResult>
  /**
   * Copy an existing app into a new one (id, name "<source> 副本", fresh
   * timestamps, activeId = the copy). The source workflow file, its index
   * entry and its run history are never modified; run history and knowledge
   * bases are NOT copied (history files are keyed per app id). A missing or
   * corrupt source file throws (the HTTP layer maps it) without quarantining
   * or rewriting anything. When nothing is saved yet (virtual default app),
   * duplicating 'default' materializes a copy of the built-in default
   * workflow; any other id then reports APP_NOT_FOUND.
   */
  duplicateApp(id: string): Promise<CreateResult>
  deleteApp(id: string): Promise<DeleteResult>
  recordRun(input: RunRecordInput): Promise<StudioRunRecord>
  listRuns(appId: string, limit?: number): Promise<RunHistoryList>
  clearRuns(appId: string): Promise<void>
  /**
   * Aggregated run-monitor statistics across every app (P2). Strictly
   * read-only: never migrates, quarantines or writes any data file.
   * `limit` bounds the `recent` list (invalid values fall back to 20, clamped 1..50).
   */
  monitorStats(limit?: number): Promise<MonitorStats>
  /**
   * Resolve a saved workflow read-only for tool runs (P2): match by app id or
   * exact app name; an omitted reference resolves to the active app (the
   * virtual default app when nothing is saved). Strictly read-only: never
   * writes index.json or any workflow file and never changes activeId.
   * A missing/corrupt index falls back to an in-memory view rebuilt from
   * workflows/*.json (nothing is written to disk).
   */
  resolveSavedApp(reference?: string): Promise<ResolvedSavedApp>
}

interface AppIndex {
  version: 1
  activeId: string | null
  apps: AppSummary[]
}

const APP_ID = /^[A-Za-z0-9_-]{1,80}$/
const DEFAULT_APP_ID = 'default'
const DEFAULT_NEW_APP_NAME = '未命名工作流'
const DUPLICATE_NAME_SUFFIX = ' 副本'
const APP_NAME_MAX = 120

/** Per-app history caps: newest-first retention, truncation limits. */
export const MAX_RUN_HISTORY = 20
const DEFAULT_RUN_HISTORY_LIMIT = 20
const MAX_RUN_HISTORY_LIMIT = 50
const TRUNCATE_INPUT = 4000
const TRUNCATE_RESULT_TEXT = 32_000
const TRUNCATE_ERROR_MESSAGE = 2000
const TRUNCATE_VARIABLE = 4000
const TRUNCATION_SUFFIX = '\n…（已截断）'
const ERROR_TRUNCATION_SUFFIX = '…（已截断）'

export function isValidAppId(value: unknown): value is string {
  return typeof value === 'string' && APP_ID.test(value)
}

export function resolveDataDir(config: StudioHostConfig): string {
  if (typeof config.dataDir === 'string' && config.dataDir.trim() !== '') {
    return path.resolve(config.dataDir)
  }
  const home = process.env.DSH_HOME || path.join(os.homedir(), '.dsh')
  return path.join(home, 'workflow-canvas')
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function cleanName(value: unknown, fallback: string): string {
  const text = typeof value === 'string' ? value.trim() : ''
  return text === '' ? fallback : text.slice(0, 120)
}

function cleanAppSummary(value: unknown): AppSummary | null {
  if (!isRecord(value) || !isValidAppId(value.id)) return null
  const name = cleanName(value.name, DEFAULT_NEW_APP_NAME)
  const createdAt = typeof value.createdAt === 'string' ? value.createdAt : null
  const updatedAt = typeof value.updatedAt === 'string' ? value.updatedAt : null
  return { id: value.id, name, createdAt, updatedAt }
}

function appTimestamp(): string {
  return new Date().toISOString()
}

async function writeAtomic(file: string, text: string): Promise<void> {
  await fs.mkdir(path.dirname(file), { recursive: true })
  const tmp = `${file}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}.tmp`
  await fs.writeFile(tmp, text, 'utf8')
  await fs.rename(tmp, file)
}

export function createStore(dataDir: string): StudioStore {
  const legacyWorkflowPath = path.join(dataDir, 'workflow.json')
  const workflowsDir = path.join(dataDir, 'workflows')
  const runsDir = path.join(dataDir, 'runs')
  const indexPath = path.join(dataDir, 'index.json')
  const appPath = (id: string): string => path.join(workflowsDir, `${id}.json`)
  const runsPath = (id: string): string => path.join(runsDir, `${id}.json`)

  async function readIndex(): Promise<AppIndex | null> {
    try {
      const text = (await fs.readFile(indexPath, 'utf8')).replace(/^\uFEFF/, '')
      const parsed: unknown = JSON.parse(text)
      if (!isRecord(parsed) || parsed.version !== 1 || !Array.isArray(parsed.apps)) return null
      const apps = parsed.apps.map(cleanAppSummary).filter((entry): entry is AppSummary => entry !== null)
      const activeId = isValidAppId(parsed.activeId) && apps.some((entry) => entry.id === parsed.activeId)
        ? parsed.activeId as string
        : apps[0]?.id ?? null
      return { version: 1, activeId, apps }
    } catch (error) {
      if ((error as NodeJS.ErrnoException | undefined)?.code === 'ENOENT') return null
      // Corrupt index: quarantine it; callers rebuild from workflow files.
      try {
        const stamp = new Date().toISOString().replace(/[:.]/g, '-')
        await fs.rename(indexPath, path.join(dataDir, `index.invalid-${stamp}.json`))
      } catch { /* best effort */ }
      return null
    }
  }

  async function writeIndex(index: AppIndex): Promise<void> {
    await writeAtomic(indexPath, JSON.stringify(index, null, 2))
  }

  /**
   * Read one app's history file. Missing file -> []; corrupt/invalid content is
   * quarantined best-effort and reported as [] so the history API never fails.
   * Records stay newest-first (the order they were written in).
   */
  async function readRunsRaw(appId: string): Promise<StudioRunRecord[]> {
    const file = runsPath(appId)
    let text: string
    try {
      text = (await fs.readFile(file, 'utf8')).replace(/^\uFEFF/, '')
    } catch {
      return []
    }
    try {
      const parsed: unknown = JSON.parse(text)
      if (!isRecord(parsed) || !Array.isArray(parsed.runs)) throw new Error('bad history shape')
      return parsed.runs.filter(isValidRunRecord)
    } catch {
      // Corrupt history file: quarantine it so the next record starts fresh.
      try {
        const stamp = new Date().toISOString().replace(/[:.]/g, '-')
        await fs.rename(file, path.join(runsDir, `${appId}.invalid-${stamp}.json`))
      } catch { /* best effort */ }
      return []
    }
  }

  async function readAppFile(id: string): Promise<{ workflow: StudioWorkflow; savedAt: string }> {
    const file = appPath(id)
    const text = (await fs.readFile(file, 'utf8')).replace(/^\uFEFF/, '')
    const workflow = normalizeWorkflow(JSON.parse(text))
    const stat = await fs.stat(file)
    return { workflow, savedAt: stat.mtime.toISOString() }
  }

  async function rebuildFromFiles(): Promise<AppIndex> {
    const apps: AppSummary[] = []
    let names: string[] = []
    try {
      names = await fs.readdir(workflowsDir)
    } catch {
      names = []
    }
    for (const file of names) {
      if (!file.endsWith('.json')) continue
      const id = file.slice(0, -5)
      if (!isValidAppId(id)) continue
      try {
        const { workflow, savedAt } = await readAppFile(id)
        apps.push({ id, name: workflow.app.name, createdAt: savedAt, updatedAt: savedAt })
      } catch {
        // Ignore unreadable workflow files during index rebuild; loadApp will surface them later.
      }
    }
    const index: AppIndex = { version: 1, activeId: apps[0]?.id ?? null, apps }
    if (apps.length > 0) await writeIndex(index)
    return index
  }

  async function ensureIndex(): Promise<AppIndex> {
    await fs.mkdir(dataDir, { recursive: true })
    const existing = await readIndex()
    if (existing) return existing
    // Legacy P0/P1 single-workflow file: migrate once into workflows/default.json.
    try {
      const legacyText = (await fs.readFile(legacyWorkflowPath, 'utf8')).replace(/^\uFEFF/, '')
      const workflow = normalizeWorkflow(JSON.parse(legacyText))
      const savedAt = (await fs.stat(legacyWorkflowPath)).mtime.toISOString()
      await writeAtomic(appPath(DEFAULT_APP_ID), JSON.stringify(workflow, null, 2))
      const index: AppIndex = {
        version: 1,
        activeId: DEFAULT_APP_ID,
        apps: [{ id: DEFAULT_APP_ID, name: workflow.app.name, createdAt: savedAt, updatedAt: savedAt }],
      }
      await writeIndex(index)
      return index
    } catch (error) {
      if ((error as NodeJS.ErrnoException | undefined)?.code !== 'ENOENT') {
        // Corrupt legacy file: quarantine it, then fall through to a fresh store.
        try {
          const stamp = new Date().toISOString().replace(/[:.]/g, '-')
          await fs.rename(legacyWorkflowPath, path.join(dataDir, `workflow.invalid-${stamp}.json`))
        } catch { /* best effort */ }
      }
    }
    return rebuildFromFiles()
  }

  function virtualDefault(warning?: string): WorkflowLoadResult {
    const workflow = defaultWorkflow()
    const apps: AppSummary[] = [{ id: DEFAULT_APP_ID, name: workflow.app.name, createdAt: null, updatedAt: null }]
    return {
      appId: DEFAULT_APP_ID,
      workflow,
      savedAt: null,
      isDefault: true,
      apps,
      activeId: DEFAULT_APP_ID,
      ...(warning ? { warning } : {}),
    }
  }

  async function loadApp(requestedId?: string): Promise<WorkflowLoadResult> {
    if (requestedId !== undefined && !isValidAppId(requestedId)) {
      throw new StudioError('工作流 id 不合法', 'INVALID_APP_ID', 400)
    }
    let index = await ensureIndex()
    if (index.apps.length === 0) return virtualDefault()

    if (requestedId !== undefined && !index.apps.some((app) => app.id === requestedId)) {
      throw new StudioError(`工作流不存在：${requestedId}`, 'APP_NOT_FOUND', 404)
    }
    let targetId = requestedId
      ?? (index.activeId && index.apps.some((app) => app.id === index.activeId) ? index.activeId : index.apps[0].id)
    let warning: string | undefined

    for (;;) {
      const app = index.apps.find((entry) => entry.id === targetId)
      if (!app) return virtualDefault(warning)
      try {
        const { workflow, savedAt } = await readAppFile(app.id)
        if (index.activeId !== app.id) {
          index = { ...index, activeId: app.id }
          await writeIndex(index)
        }
        const apps = index.apps.map((entry) => entry.id === app.id ? { ...entry, name: workflow.app.name } : entry)
        // Keep the index name in sync if the file was edited externally.
        if (apps.some((entry, i) => entry.name !== index.apps[i].name)) {
          index = { ...index, apps }
          await writeIndex(index)
        }
        return {
          appId: app.id,
          workflow,
          savedAt,
          isDefault: false,
          apps,
          activeId: app.id,
          ...(warning ? { warning } : {}),
        }
      } catch (error) {
        const reason = error instanceof Error ? error.message : String(error)
        try {
          const stamp = new Date().toISOString().replace(/[:.]/g, '-')
          await fs.rename(appPath(app.id), path.join(workflowsDir, `${app.id}.invalid-${stamp}.json`))
        } catch { /* best effort */ }
        const remaining = index.apps.filter((entry) => entry.id !== app.id)
        const activeId = remaining.some((entry) => entry.id === index.activeId) ? index.activeId : (remaining[0]?.id ?? null)
        index = { version: 1, activeId, apps: remaining }
        await writeIndex(index)
        warning = `工作流「${app.name}」无法读取，已隔离并回退：${reason}`
        if (remaining.length === 0) return virtualDefault(warning)
        targetId = activeId ?? remaining[0].id
      }
    }
  }

  async function saveApp(rawWorkflow: unknown, requestedId?: string): Promise<SaveResult> {
    if (requestedId !== undefined && !isValidAppId(requestedId)) {
      throw new StudioError('工作流 id 不合法', 'INVALID_APP_ID', 400)
    }
    const workflow = normalizeWorkflow(rawWorkflow)
    const index = await ensureIndex()
    let id = requestedId
    if (id === undefined) {
      id = index.activeId && index.apps.some((app) => app.id === index.activeId)
        ? index.activeId
        : (index.apps[0]?.id ?? DEFAULT_APP_ID)
    }
    const savedAt = appTimestamp()
    await writeAtomic(appPath(id), JSON.stringify(workflow, null, 2))
    const apps = [...index.apps]
    const existing = apps.findIndex((app) => app.id === id)
    if (existing === -1) {
      apps.push({ id, name: workflow.app.name, createdAt: savedAt, updatedAt: savedAt })
    } else {
      apps[existing] = { ...apps[existing], name: workflow.app.name, updatedAt: savedAt }
    }
    await writeIndex({ version: 1, activeId: id, apps })
    return { id, savedAt, apps }
  }

  async function createApp(name?: string): Promise<CreateResult> {
    const index = await ensureIndex()
    let id: string
    do {
      id = `wf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
    } while (index.apps.some((app) => app.id === id))
    const workflow = defaultWorkflow()
    workflow.app.name = cleanName(name, DEFAULT_NEW_APP_NAME)
    const savedAt = appTimestamp()
    await writeAtomic(appPath(id), JSON.stringify(workflow, null, 2))
    const apps = [...index.apps, { id, name: workflow.app.name, createdAt: savedAt, updatedAt: savedAt }]
    await writeIndex({ version: 1, activeId: id, apps })
    return { id, workflow, savedAt, apps }
  }

  async function duplicateApp(id: string): Promise<CreateResult> {
    if (!isValidAppId(id)) throw new StudioError('工作流 id 不合法', 'INVALID_APP_ID', 400)
    const index = await ensureIndex()
    let source: StudioWorkflow
    if (index.apps.length === 0) {
      // Nothing saved yet: the only app is the virtual default; materialize a
      // real copy of the built-in default workflow (legacy files untouched).
      if (id !== DEFAULT_APP_ID) throw new StudioError(`工作流不存在：${id}`, 'APP_NOT_FOUND', 404)
      source = defaultWorkflow()
    } else {
      if (!index.apps.some((app) => app.id === id)) {
        throw new StudioError(`工作流不存在：${id}`, 'APP_NOT_FOUND', 404)
      }
      // Read the source file; a missing/corrupt source throws here (mapped by
      // the HTTP layer) and neither the source file nor the index is touched.
      source = (await readAppFile(id)).workflow
    }
    // Deep copy so later edits to either app never share structure.
    const copy: StudioWorkflow = JSON.parse(JSON.stringify(source))
    // "<source name> 副本", capped at 120 chars; a source name that is already
    // 120 chars keeps a prefix plus the suffix. Names need not be unique.
    const baseName = copy.app.name.length + DUPLICATE_NAME_SUFFIX.length > APP_NAME_MAX
      ? copy.app.name.slice(0, APP_NAME_MAX - DUPLICATE_NAME_SUFFIX.length)
      : copy.app.name
    copy.app.name = cleanName(`${baseName}${DUPLICATE_NAME_SUFFIX}`, DEFAULT_NEW_APP_NAME)
    let newId: string
    do {
      newId = `wf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
    } while (index.apps.some((app) => app.id === newId))
    const savedAt = appTimestamp()
    await writeAtomic(appPath(newId), JSON.stringify(copy, null, 2))
    // Run history is intentionally not copied: runs/<id>.json is per app id and
    // the new id starts with an empty history.
    const apps = [...index.apps, { id: newId, name: copy.app.name, createdAt: savedAt, updatedAt: savedAt }]
    await writeIndex({ version: 1, activeId: newId, apps })
    return { id: newId, workflow: copy, savedAt, apps }
  }

  async function deleteApp(id: string): Promise<DeleteResult> {
    if (!isValidAppId(id)) throw new StudioError('工作流 id 不合法', 'INVALID_APP_ID', 400)
    const index = await ensureIndex()
    if (!index.apps.some((app) => app.id === id)) {
      throw new StudioError(`工作流不存在：${id}`, 'APP_NOT_FOUND', 404)
    }
    try { await fs.unlink(appPath(id)) } catch (error) {
      if ((error as NodeJS.ErrnoException | undefined)?.code !== 'ENOENT') throw error
    }
    // Remove the app's run history too (best effort; ENOENT and friends ignored).
    try { await fs.unlink(runsPath(id)) } catch { /* best effort */ }
    const apps = index.apps.filter((app) => app.id !== id)
    const activeId = index.activeId === id
      ? (apps[0]?.id ?? null)
      : (index.activeId && apps.some((app) => app.id === index.activeId) ? index.activeId : (apps[0]?.id ?? null))
    await writeIndex({ version: 1, activeId, apps })
    const next = await loadApp(activeId ?? undefined)
    return {
      activeId: next.activeId,
      apps: next.apps,
      workflow: next.workflow,
      savedAt: next.savedAt,
      isDefault: next.isDefault,
      ...(next.warning ? { warning: next.warning } : {}),
    }
  }

  async function recordRun(input: RunRecordInput): Promise<StudioRunRecord> {
    if (!isValidAppId(input.appId)) throw new StudioError('工作流 id 不合法', 'INVALID_APP_ID', 400)
    const startedAt = Number.isFinite(input.startedAt) ? input.startedAt : Date.now()
    const finishedAt = Number.isFinite(input.finishedAt) ? input.finishedAt : startedAt
    const record: StudioRunRecord = {
      id: `run-${startedAt.toString(36)}-${randomSuffix(6)}`,
      appId: input.appId,
      appName: cleanName(input.appName, DEFAULT_NEW_APP_NAME),
      input: truncateText(typeof input.input === 'string' ? input.input : '', TRUNCATE_INPUT),
      status: input.result !== undefined ? 'success' : 'error',
      source: input.source === 'stream'
        || input.source === 'schedule'
        || input.source === 'webhook'
        || input.source === 'integration'
        ? input.source
        : 'run',
      startedAt: new Date(startedAt).toISOString(),
      finishedAt: new Date(finishedAt).toISOString(),
      ms: finishedAt - startedAt,
    }
    if (input.result !== undefined) record.result = truncateRunResult(input.result)
    if (input.error !== undefined) {
      record.error = {
        message: truncateText(typeof input.error.message === 'string' ? input.error.message : '', TRUNCATE_ERROR_MESSAGE, ERROR_TRUNCATION_SUFFIX),
        code: typeof input.error.code === 'string' && input.error.code !== '' ? input.error.code : 'RUN_FAILED',
      }
    }
    const existing = await readRunsRaw(input.appId)
    const runs = [record, ...existing].slice(0, MAX_RUN_HISTORY)
    await writeAtomic(runsPath(input.appId), JSON.stringify({ version: 1, runs }, null, 2))
    return record
  }

  async function listRuns(appId: string, limit?: number): Promise<RunHistoryList> {
    if (!isValidAppId(appId)) throw new StudioError('工作流 id 不合法', 'INVALID_APP_ID', 400)
    const effective = clampRunHistoryLimit(limit)
    const all = (await readRunsRaw(appId)).slice(0, MAX_RUN_HISTORY)
    return { runs: all.slice(0, effective), total: all.length, limit: effective }
  }

  async function clearRuns(appId: string): Promise<void> {
    if (!isValidAppId(appId)) throw new StudioError('工作流 id 不合法', 'INVALID_APP_ID', 400)
    await writeAtomic(runsPath(appId), JSON.stringify({ version: 1, runs: [] }, null, 2))
  }

  /**
   * Read index.json without ever writing or quarantining it (monitor is
   * strictly read-only); missing/corrupt content is treated as an empty index.
   */
  async function readIndexReadOnly(): Promise<AppIndex> {
    try {
      const text = (await fs.readFile(indexPath, 'utf8')).replace(/^\uFEFF/, '')
      const parsed: unknown = JSON.parse(text)
      if (!isRecord(parsed) || parsed.version !== 1 || !Array.isArray(parsed.apps)) {
        return { version: 1, activeId: null, apps: [] }
      }
      const apps = parsed.apps.map(cleanAppSummary).filter((entry): entry is AppSummary => entry !== null)
      const activeId = isValidAppId(parsed.activeId) && apps.some((entry) => entry.id === parsed.activeId)
        ? parsed.activeId as string
        : apps[0]?.id ?? null
      return { version: 1, activeId, apps }
    } catch {
      return { version: 1, activeId: null, apps: [] }
    }
  }

  /** Valid app ids that have a runs file (quarantined `.invalid-` files never match). */
  async function listRunsAppIdsReadOnly(): Promise<string[]> {
    try {
      const names = await fs.readdir(runsDir)
      const ids: string[] = []
      for (const name of names) {
        if (!name.endsWith('.json')) continue
        const id = name.slice(0, -5)
        if (isValidAppId(id)) ids.push(id)
      }
      return ids
    } catch {
      return []
    }
  }

  /**
   * Read one app's history without quarantine (unlike readRunsRaw): corrupt or
   * missing content is treated as [] so /monitor never fails and never touches disk.
   */
  async function readRunsReadOnly(appId: string): Promise<StudioRunRecord[]> {
    try {
      const text = (await fs.readFile(runsPath(appId), 'utf8')).replace(/^\uFEFF/, '')
      const parsed: unknown = JSON.parse(text)
      if (!isRecord(parsed) || !Array.isArray(parsed.runs)) return []
      return parsed.runs.filter(isValidRunRecord)
    } catch {
      return []
    }
  }

  /**
   * Aggregated monitor statistics across every app (P2).
   *
   * Sources: index.json (app list) plus every `runs/<appId>.json` history file
   * (up to MAX_RUN_HISTORY records per app, newest-first). Index apps with no
   * history still appear (runs=0, successRate/avgMs/lastRunAt null); runs-only
   * apps outside the index appear too (appName from the newest record, falling
   * back to the appId). An empty index additionally yields the virtual
   * 'default' app (name from defaultWorkflow), mirroring loadApp's behaviour.
   *
   * Counting rules: cancelled runs are errors with code RUN_CANCELLED and are
   * counted inside `error` (success + error === runs, cancelled <= error).
   * Tokens come from each record's result.usage; a missing totalTokens falls
   * back to input+output; records without usage contribute 0.
   *
   * Ordering (deterministic): apps by runs desc then appName asc then appId asc;
   * recent merged newest-first by startedAt desc with an id-asc tie-break.
   */
  async function monitorStats(limit?: number): Promise<MonitorStats> {
    const recentLimit = clampRunHistoryLimit(limit)
    const index = await readIndexReadOnly()
    const runsOnlyIds = (await listRunsAppIdsReadOnly())
      .filter((id) => !index.apps.some((app) => app.id === id))
    const appIds = [...index.apps.map((app) => app.id), ...runsOnlyIds]
    // Virtual default app when the index is empty (mirrors loadApp's virtualDefault).
    if (index.apps.length === 0 && !appIds.includes(DEFAULT_APP_ID)) appIds.push(DEFAULT_APP_ID)
    const indexIdSet = new Set(index.apps.map((app) => app.id))

    const apps: MonitorAppStats[] = []
    const recentAll: MonitorRecentRun[] = []
    for (const appId of appIds) {
      const records = await readRunsReadOnly(appId)
      // A runs-only app whose file is missing/corrupt/empty contributes nothing
      // (treated as empty per the fault-tolerance rule); index apps and the
      // virtual default always appear.
      if (!indexIdSet.has(appId) && appId !== DEFAULT_APP_ID && records.length === 0) continue
      let success = 0
      let error = 0
      let cancelled = 0
      let totalMs = 0
      let inputTokens = 0
      let outputTokens = 0
      let totalTokens = 0
      let lastRunAt: string | null = null
      let latest: StudioRunRecord | undefined
      for (const record of records) {
        if (record.status === 'success') success += 1
        else {
          error += 1
          if (isCancelledRun(record)) cancelled += 1
        }
        totalMs += record.ms
        if (lastRunAt === null || record.startedAt > lastRunAt) lastRunAt = record.startedAt
        if (latest === undefined || record.startedAt >= latest.startedAt) latest = record
        const tokens = recordTokens(record)
        inputTokens += tokens.input
        outputTokens += tokens.output
        totalTokens += tokens.total
        recentAll.push({
          id: record.id,
          appId: record.appId,
          appName: record.appName,
          status: record.status,
          cancelled: isCancelledRun(record),
          startedAt: record.startedAt,
          ms: record.ms,
          preview: previewOf(record),
          ...(record.status === 'error' && typeof record.error?.code === 'string' && record.error.code !== ''
            ? { errorCode: record.error.code }
            : {}),
        })
      }
      const runs = records.length
      const indexName = index.apps.find((app) => app.id === appId)?.name
      const appName = indexName
        ?? (latest !== undefined && latest.appName !== '' ? latest.appName : undefined)
        ?? (appId === DEFAULT_APP_ID ? defaultWorkflow().app.name : appId)
      apps.push({
        appId,
        appName,
        runs,
        success,
        error,
        cancelled,
        successRate: runs > 0 ? success / runs : null,
        totalMs,
        avgMs: runs > 0 ? totalMs / runs : null,
        lastRunAt,
        inputTokens,
        outputTokens,
        totalTokens,
      })
    }

    // Deterministic ordering: runs desc, then appName asc, then appId asc.
    apps.sort((a, b) => b.runs - a.runs
      || (a.appName < b.appName ? -1 : a.appName > b.appName ? 1 : 0)
      || (a.appId < b.appId ? -1 : a.appId > b.appId ? 1 : 0))
    // Newest first; ties broken by id ascending for determinism.
    recentAll.sort((a, b) => (a.startedAt < b.startedAt ? 1 : a.startedAt > b.startedAt ? -1 : 0)
      || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))

    const totalRuns = apps.reduce((sum, app) => sum + app.runs, 0)
    const totalSuccess = apps.reduce((sum, app) => sum + app.success, 0)
    const totalMs = apps.reduce((sum, app) => sum + app.totalMs, 0)
    const totals: MonitorTotals = {
      apps: apps.length,
      appsWithRuns: apps.filter((app) => app.runs > 0).length,
      runs: totalRuns,
      success: totalSuccess,
      error: apps.reduce((sum, app) => sum + app.error, 0),
      cancelled: apps.reduce((sum, app) => sum + app.cancelled, 0),
      successRate: totalRuns > 0 ? totalSuccess / totalRuns : null,
      totalMs,
      avgMs: totalRuns > 0 ? totalMs / totalRuns : null,
      inputTokens: apps.reduce((sum, app) => sum + app.inputTokens, 0),
      outputTokens: apps.reduce((sum, app) => sum + app.outputTokens, 0),
      totalTokens: apps.reduce((sum, app) => sum + app.totalTokens, 0),
    }
    return {
      generatedAt: new Date().toISOString(),
      totals,
      apps,
      recent: recentAll.slice(0, recentLimit),
      retention: { perAppLimit: MAX_RUN_HISTORY },
    }
  }

  /**
   * In-memory app index rebuilt from workflows/*.json without writing anything
   * (resolveSavedApp must stay read-only). Unreadable files still appear as
   * entries so a referenced corrupt id reports WORKFLOW_FILE_CORRUPT instead of
   * a misleading APP_NOT_FOUND. Files are scanned in sorted order; the first
   * entry becomes the fallback active app when no index exists.
   */
  async function rebuildIndexFromFilesReadOnly(): Promise<AppIndex> {
    let names: string[] = []
    try {
      names = await fs.readdir(workflowsDir)
    } catch {
      names = []
    }
    const apps: AppSummary[] = []
    for (const file of names.sort()) {
      if (!file.endsWith('.json')) continue
      const id = file.slice(0, -5)
      if (!isValidAppId(id)) continue
      try {
        const { workflow, savedAt } = await readAppFile(id)
        apps.push({ id, name: workflow.app.name, createdAt: savedAt, updatedAt: savedAt })
      } catch {
        apps.push({ id, name: '', createdAt: null, updatedAt: null })
      }
    }
    return { version: 1, activeId: apps[0]?.id ?? null, apps }
  }

  /** Load one app's workflow file; a corrupt/missing file fails the tool run clearly. */
  async function resolveOne(app: AppSummary): Promise<ResolvedSavedApp> {
    try {
      const { workflow } = await readAppFile(app.id)
      return { appId: app.id, appName: workflow.app.name, workflow }
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error)
      throw new StudioError(`工作流文件损坏，无法运行「${app.name || app.id}」：${reason}`, 'WORKFLOW_FILE_CORRUPT', 500)
    }
  }

  async function resolveSavedApp(reference?: string): Promise<ResolvedSavedApp> {
    let index = await readIndexReadOnly()
    if (index.apps.length === 0) index = await rebuildIndexFromFilesReadOnly()
    if (reference === undefined || reference === null) {
      const targetId = index.activeId && index.apps.some((app) => app.id === index.activeId)
        ? index.activeId
        : (index.apps[0]?.id ?? null)
      if (targetId === null) {
        // Nothing saved at all: mirror loadApp's virtual default app (read-only).
        const workflow = defaultWorkflow()
        return { appId: DEFAULT_APP_ID, appName: workflow.app.name, workflow }
      }
      return resolveOne(index.apps.find((app) => app.id === targetId) as AppSummary)
    }
    if (typeof reference !== 'string') {
      throw new StudioError('工作流引用必须是非空字符串', 'INVALID_REQUEST', 400)
    }
    const ref = reference.trim()
    if (ref === '') throw new StudioError('工作流引用必须是非空字符串', 'INVALID_REQUEST', 400)
    const app = index.apps.find((entry) => entry.id === ref)
      ?? index.apps.find((entry) => entry.name === ref && entry.name !== '')
    if (!app) throw new StudioError(`工作流不存在：${ref}`, 'APP_NOT_FOUND', 404)
    return resolveOne(app)
  }

  return { dataDir, legacyWorkflowPath, workflowsDir, loadApp, saveApp, createApp, duplicateApp, deleteApp, recordRun, listRuns, clearRuns, monitorStats, resolveSavedApp }
}

/** Clamp a requested history limit into 1..50; anything non-finite falls back to 20. */
export function clampRunHistoryLimit(limit: unknown): number {
  if (typeof limit !== 'number' || !Number.isFinite(limit)) return DEFAULT_RUN_HISTORY_LIMIT
  return Math.min(MAX_RUN_HISTORY_LIMIT, Math.max(1, Math.floor(limit)))
}

function randomSuffix(length: number): string {
  let out = ''
  while (out.length < length) out += Math.random().toString(36).slice(2)
  return out.slice(0, length)
}

function truncateText(value: string, max: number, suffix: string = TRUNCATION_SUFFIX): string {
  return value.length > max ? value.slice(0, max) + suffix : value
}

function truncateRunResult(result: StudioRunResult): StudioRunResult {
  const out: StudioRunResult = { ...result }
  if (typeof out.output === 'string') out.output = truncateText(out.output, TRUNCATE_RESULT_TEXT)
  if (Array.isArray(out.steps)) {
    out.steps = out.steps.map((step) => {
      const copy: StudioRunStep = { ...step }
      if (typeof copy.input === 'string') copy.input = truncateText(copy.input, TRUNCATE_RESULT_TEXT)
      if (typeof copy.output === 'string') copy.output = truncateText(copy.output, TRUNCATE_RESULT_TEXT)
      if (isRecord(copy.fields)) {
        const fields: Record<string, string> = {}
        for (const [key, value] of Object.entries(copy.fields)) {
          fields[key] = typeof value === 'string' ? truncateText(value, TRUNCATE_RESULT_TEXT) : value
        }
        copy.fields = fields
      }
      return copy
    })
  }
  if (isRecord(out.variables)) {
    const variables: Record<string, string> = {}
    for (const [key, value] of Object.entries(out.variables)) {
      variables[key] = typeof value === 'string' ? truncateText(value, TRUNCATE_VARIABLE) : value
    }
    out.variables = variables
  }
  if (isRecord(out.outputs)) {
    const outputs: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(out.outputs)) {
      if (typeof value === 'string') {
        outputs[key] = truncateText(value, TRUNCATE_RESULT_TEXT)
      } else {
        const json = JSON.stringify(value) ?? ''
        outputs[key] = json.length > TRUNCATE_RESULT_TEXT
          ? truncateText(json, TRUNCATE_RESULT_TEXT)
          : value
      }
    }
    out.outputs = outputs
  }
  return out
}

/** Defensive shape check for records read back from disk; obviously bad ones are dropped. */
function isValidRunRecord(value: unknown): value is StudioRunRecord {
  if (!isRecord(value)) return false
  if (typeof value.id !== 'string' || value.id === '') return false
  if (!isValidAppId(value.appId)) return false
  if (typeof value.appName !== 'string') return false
  if (typeof value.input !== 'string') return false
  if (value.status !== 'success' && value.status !== 'error') return false
  if (
    value.source !== 'run'
    && value.source !== 'stream'
    && value.source !== 'schedule'
    && value.source !== 'webhook'
    && value.source !== 'integration'
  ) return false
  if (typeof value.startedAt !== 'string' || typeof value.finishedAt !== 'string') return false
  if (typeof value.ms !== 'number' || !Number.isFinite(value.ms)) return false
  return true
}

function finiteNumber(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0
}

/** Token contribution of one record; missing/invalid usage counts as zero. */
function recordTokens(record: StudioRunRecord): { input: number; output: number; total: number } {
  const usage = isRecord(record.result?.usage) ? record.result?.usage as Record<string, unknown> : undefined
  if (!usage) return { input: 0, output: 0, total: 0 }
  const input = finiteNumber(usage.inputTokens)
  const output = finiteNumber(usage.outputTokens)
  // totalTokens falls back to input+output when absent.
  const total = typeof usage.totalTokens === 'number' && Number.isFinite(usage.totalTokens) ? usage.totalTokens : input + output
  return { input, output, total }
}

const PREVIEW_MAX = 140

/** Preview text for one recent run: whitespace-flattened, trimmed, truncated to 140 chars + '…'. */
function previewOf(record: StudioRunRecord): string {
  const raw = record.status === 'success'
    ? (typeof record.result?.output === 'string' ? record.result.output : '')
    : (typeof record.error?.message === 'string' ? record.error.message : '')
  const flat = raw.replace(/\s+/g, ' ').trim()
  return flat.length > PREVIEW_MAX ? `${flat.slice(0, PREVIEW_MAX)}…` : flat
}

/** A cancelled run is an error record whose error code is RUN_CANCELLED. */
function isCancelledRun(record: StudioRunRecord): boolean {
  return record.status === 'error' && record.error?.code === 'RUN_CANCELLED'
}
