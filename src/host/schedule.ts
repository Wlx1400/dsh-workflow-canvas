import { promises as fs } from 'node:fs'
import path from 'node:path'

import { runWorkflow } from './engine'
import { createHumanPauseStore } from './human-pause-store'
import { createHumanPauseCallback } from './human-pause-service'
import type { StudioHostConfig, StudioStore } from './storage'
import {
  STUDIO_SCHEDULE_DEFAULT_TIMEZONE,
  ScheduleConfigError,
  defaultScheduleVisualConfig,
  effectiveScheduleCron,
  nextCronOccurrence,
  scheduleSpecFingerprint,
  type StudioSchedulePlan,
  type StudioScheduleSpec,
  type StudioScheduleLastStatus,
} from '../shared/schedule'
import type { StudioNode, StudioWorkflow } from '../shared/workflow'

interface SchedulePlanRecord extends StudioSchedulePlan {
  fingerprint: string
}

interface ScheduleStateFile {
  version: 1
  plans: Record<string, Record<string, SchedulePlanRecord>>
}

export interface ScheduleManagerOptions {
  /** Test/live clock injection. */
  now?: () => number
  /** Poll interval; default 5 seconds. */
  pollMs?: number
}

export interface StudioScheduleManager {
  start(): void
  stop(): void
  tick(nowMs?: number): Promise<void>
  syncApp(appId: string): Promise<void>
  removeApp(appId: string): Promise<void>
  status(appId?: string): Promise<StudioSchedulePlan[]>
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function specFromNode(node: StudioNode): StudioScheduleSpec {
  const data = node.data
  return {
    mode: data.scheduleMode === 'cron' ? 'cron' : 'visual',
    frequency: data.scheduleFrequency ?? 'daily',
    cronExpression: data.scheduleCronExpression ?? '',
    visualConfig: data.scheduleVisualConfig ?? defaultScheduleVisualConfig(),
    timezone: data.scheduleTimezone ?? STUDIO_SCHEDULE_DEFAULT_TIMEZONE,
  }
}

function planKey(appId: string, nodeId: string): string {
  return `${appId}\u0000${nodeId}`
}

function errorInfo(error: unknown): { message: string; code: string } {
  return {
    message: error instanceof Error ? error.message : String(error),
    code: typeof (error as { code?: unknown } | null)?.code === 'string'
      ? (error as { code: string }).code
      : 'SCHEDULE_RUN_FAILED',
  }
}

function validLeftoverPlan(value: unknown): value is SchedulePlanRecord {
  if (!isRecord(value)) return false
  return typeof value.appId === 'string'
    && typeof value.appName === 'string'
    && typeof value.nodeId === 'string'
    && typeof value.title === 'string'
    && typeof value.enabled === 'boolean'
    && typeof value.cronExpression === 'string'
    && typeof value.timezone === 'string'
    && (value.nextRunAt === null || typeof value.nextRunAt === 'string')
    && (value.lastRunAt === null || typeof value.lastRunAt === 'string')
    && typeof value.fingerprint === 'string'
    && typeof value.updatedAt === 'string'
}

/**
 * Background scheduler for `trigger-schedule` workflow root nodes.
 *
 * Plans are stored in `<dataDir>/schedules/state.json`; each tick scans saved
 * workflows read-only, synchronizes plans, claims due schedules, and runs the
 * workflow from its schedule trigger root. A claim advances nextRunAt and
 * persists before execution so a crash cannot replay the same occurrence.
 */
export function createScheduleManager(
  ctx: { get(name: string): unknown; logger?: { warn?(message: string): void } },
  config: StudioHostConfig,
  store: StudioStore,
  options: ScheduleManagerOptions = {},
): StudioScheduleManager {
  const now = options.now ?? (() => Date.now())
  const pollMs = Math.max(250, Math.floor(options.pollMs ?? 5_000))
  const stateDir = path.join(store.dataDir, 'schedules')
  const statePath = path.join(stateDir, 'state.json')
  const pauses = createHumanPauseStore(store.dataDir)
  let state: ScheduleStateFile = { version: 1, plans: {} }
  let loaded = false
  let timer: ReturnType<typeof setInterval> | null = null
  let ticking = false
  let stopped = false
  let persistChain: Promise<void> = Promise.resolve()
  const running = new Map<string, string>()
  const controllers = new Map<string, AbortController>()

  async function ensureLoaded(): Promise<void> {
    if (loaded) return
    loaded = true
    try {
      const parsed: unknown = JSON.parse(await fs.readFile(statePath, 'utf8'))
      if (!isRecord(parsed) || parsed.version !== 1 || !isRecord(parsed.plans)) return
      const next: ScheduleStateFile = { version: 1, plans: {} }
      for (const [appId, nodeMap] of Object.entries(parsed.plans)) {
        if (!isRecord(nodeMap)) continue
        for (const [nodeId, value] of Object.entries(nodeMap)) {
          if (!validLeftoverPlan(value)) continue
          const plan = { ...value }
          if (plan.lastStatus === 'running') {
            plan.lastStatus = 'error'
            plan.lastError = '调度器重启时运行中断'
          }
          if (!next.plans[appId]) next.plans[appId] = {}
          next.plans[appId][nodeId] = plan
        }
      }
      state = next
    } catch {
      // A missing/corrupt state file starts with no plans; workflows are
      // re-scanned on the first tick.
    }
  }

  function snapshot(): ScheduleStateFile {
    return { version: 1, plans: state.plans }
  }

  function persist(): Promise<void> {
    const text = JSON.stringify(snapshot())
    persistChain = persistChain.then(async () => {
      await fs.mkdir(stateDir, { recursive: true })
      const tmp = `${statePath}.${process.pid}.${Date.now()}.tmp`
      await fs.writeFile(tmp, text, 'utf8')
      await fs.rename(tmp, statePath)
    }).catch(() => {})
    return persistChain
  }

  function plansForStatus(appId?: string): StudioSchedulePlan[] {
    const out: StudioSchedulePlan[] = []
    for (const [currentAppId, nodeMap] of Object.entries(state.plans)) {
      if (appId !== undefined && currentAppId !== appId) continue
      for (const plan of Object.values(nodeMap)) {
        const { fingerprint: _fingerprint, ...publicPlan } = plan
        out.push({ ...publicPlan })
      }
    }
    out.sort((a, b) => {
      const left = a.nextRunAt ?? ''
      const right = b.nextRunAt ?? ''
      if (left !== right) return left.localeCompare(right)
      return a.appId.localeCompare(b.appId) || a.nodeId.localeCompare(b.nodeId)
    })
    return out
  }

  function syncWorkflow(
    appId: string,
    appName: string,
    workflow: StudioWorkflow,
    nowMs: number,
  ): boolean {
    let changed = false
    const nodeMap = state.plans[appId]
    const trigger = workflow.workflow.graph.nodes.find((node) => node.type === 'trigger-schedule')
    if (!trigger) {
      if (nodeMap && Object.keys(nodeMap).length > 0) {
        delete state.plans[appId]
        changed = true
      }
      return changed
    }
    const existing = nodeMap?.[trigger.id]
    const updatedAt = new Date(nowMs).toISOString()
    const enabled = trigger.data.scheduleEnabled !== false
    const title = trigger.data.title || trigger.id
    const spec = specFromNode(trigger)
    let plan: SchedulePlanRecord
    try {
      const cron = effectiveScheduleCron(spec)
      const fingerprint = scheduleSpecFingerprint(cron, spec.timezone)
      const initialNext = enabled
        ? nextCronOccurrence(cron, spec.timezone, nowMs)
        : null
      if (enabled && initialNext === null) {
        throw new ScheduleConfigError('该计划没有下一次可执行时间')
      }
      const sameSchedule = existing !== undefined && existing.fingerprint === fingerprint
      const nextRunAt = enabled
        ? (sameSchedule && existing.enabled && existing.nextRunAt !== null
            ? existing.nextRunAt
            : initialNext)
        : null
      plan = {
        appId,
        appName,
        nodeId: trigger.id,
        title,
        enabled,
        cronExpression: cron,
        timezone: spec.timezone,
        nextRunAt,
        lastRunAt: existing?.lastRunAt ?? null,
        lastStatus: existing?.lastStatus ?? 'idle',
        ...(existing?.lastError !== undefined ? { lastError: existing.lastError } : {}),
        ...(existing?.lastRunId !== undefined ? { lastRunId: existing.lastRunId } : {}),
        updatedAt,
        fingerprint,
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      plan = {
        appId,
        appName,
        nodeId: trigger.id,
        title,
        enabled: false,
        cronExpression: '',
        timezone: spec.timezone,
        nextRunAt: null,
        lastRunAt: existing?.lastRunAt ?? null,
        lastStatus: 'error',
        lastError: message,
        ...(existing?.lastRunId !== undefined ? { lastRunId: existing.lastRunId } : {}),
        updatedAt,
        fingerprint: `invalid:${message}`,
      }
    }
    const nextMap: Record<string, SchedulePlanRecord> = { [trigger.id]: plan }
    if (nodeMap) {
      for (const nodeId of Object.keys(nodeMap)) {
        if (nodeId !== trigger.id) changed = true
      }
    }
    if (!existing || JSON.stringify(existing) !== JSON.stringify(plan)) {
      if (
        plan.lastStatus === 'running'
        && running.get(planKey(appId, trigger.id)) !== existing?.fingerprint
      ) {
        plan.lastStatus = 'idle'
        delete plan.lastError
      }
      changed = true
      state.plans[appId] = nextMap
    }
    return changed
  }

  async function claimDuePlans(nowMs: number): Promise<boolean> {
    let changed = false
    const due: SchedulePlanRecord[] = []
    for (const nodeMap of Object.values(state.plans)) {
      for (const plan of Object.values(nodeMap)) {
        if (!plan.enabled || plan.nextRunAt === null) continue
        if (Date.parse(plan.nextRunAt) > nowMs) continue
        if (running.has(planKey(plan.appId, plan.nodeId))) continue
        due.push(plan)
      }
    }
    for (const plan of due) {
      const key = planKey(plan.appId, plan.nodeId)
      const scheduledAt = plan.nextRunAt
      if (scheduledAt === null) continue
      const next = nextCronOccurrence(plan.cronExpression, plan.timezone, nowMs)
      const startedAt = nowMs
      plan.lastRunAt = new Date(startedAt).toISOString()
      plan.lastStatus = 'running'
      delete plan.lastError
      plan.updatedAt = new Date(startedAt).toISOString()
      if (next === null) {
        plan.enabled = false
        plan.nextRunAt = null
        plan.lastStatus = 'error'
        plan.lastError = '没有下一次可执行时间'
        changed = true
        continue
      }
      plan.nextRunAt = next
      const fingerprint = plan.fingerprint
      const controller = new AbortController()
      running.set(key, fingerprint)
      controllers.set(key, controller)
      changed = true
      void runPlan(plan.appId, plan.nodeId, scheduledAt, startedAt, fingerprint, controller)
    }
    return changed
  }

  async function updatePlanAfterRun(
    appId: string,
    nodeId: string,
    fingerprint: string,
    status: StudioScheduleLastStatus,
    runId?: string,
    lastError?: string,
  ): Promise<void> {
    await ensureLoaded()
    const plan = state.plans[appId]?.[nodeId]
    if (!plan || plan.fingerprint !== fingerprint) return
    plan.lastStatus = status
    if (runId !== undefined) plan.lastRunId = runId
    if (lastError !== undefined) plan.lastError = lastError
    else delete plan.lastError
    plan.updatedAt = new Date(now()).toISOString()
    await persist()
  }

  async function runPlan(
    appId: string,
    nodeId: string,
    scheduledAt: string,
    startedAt: number,
    fingerprint: string,
    controller: AbortController,
  ): Promise<void> {
    const key = planKey(appId, nodeId)
    let appName = appId
    try {
      const resolved = await store.resolveSavedApp(appId)
      appName = resolved.appName
      const trigger = resolved.workflow.workflow.graph.nodes.find((node) => node.id === nodeId && node.type === 'trigger-schedule')
      if (!trigger) throw new Error('计划引用的定时触发器节点不存在')
      const target = { appId: resolved.appId, appName: resolved.appName }
      const onPause = createHumanPauseCallback(pauses, target, resolved.workflow, '', 'schedule', startedAt)
      const result = await runWorkflow(ctx, config, resolved.workflow, '', undefined, {
        startNodeId: nodeId,
        trigger: {
          nodeId,
          type: 'schedule',
          source: 'schedule',
          firedAt: new Date(startedAt).toISOString(),
          scheduledAt,
        },
        signal: controller.signal,
        onPause,
      })
      if (result.paused) {
        await updatePlanAfterRun(appId, nodeId, fingerprint, 'paused')
        return
      }
      let runId: string | undefined
      try {
        const record = await store.recordRun({
          appId,
          appName: resolved.appName,
          input: '',
          source: 'schedule',
          startedAt,
          finishedAt: now(),
          result,
        })
        runId = record.id
      } catch {
        // History is advisory; the schedule still completed.
      }
      await updatePlanAfterRun(appId, nodeId, fingerprint, 'success', runId)
    } catch (error) {
      const info = errorInfo(error)
      try {
        await store.recordRun({
          appId,
          appName,
          input: '',
          source: 'schedule',
          startedAt,
          finishedAt: now(),
          error: info,
        })
      } catch {
        // History is advisory.
      }
      await updatePlanAfterRun(appId, nodeId, fingerprint, 'error', undefined, info.message)
    } finally {
      running.delete(key)
      controllers.delete(key)
    }
  }

  async function tick(nowMs?: number): Promise<void> {
    if (ticking || stopped) return
    ticking = true
    try {
      await ensureLoaded()
      const effectiveNow = nowMs ?? now()
      let changed = false
      let files: string[] = []
      try {
        files = await fs.readdir(store.workflowsDir)
      } catch {
        files = []
      }
      const appIds = new Set<string>()
      for (const file of files) {
        if (!file.endsWith('.json')) continue
        const appId = file.slice(0, -5)
        let resolved
        try {
          resolved = await store.resolveSavedApp(appId)
        } catch {
          continue
        }
        appIds.add(resolved.appId)
        if (syncWorkflow(resolved.appId, resolved.appName, resolved.workflow, effectiveNow)) changed = true
      }
      for (const appId of Object.keys(state.plans)) {
        if (!appIds.has(appId)) {
          delete state.plans[appId]
          changed = true
        }
      }
      if (await claimDuePlans(effectiveNow)) changed = true
      if (changed) await persist()
    } catch (error) {
      ctx.logger?.warn?.(`[workflow-canvas] 定时触发器调度失败：${error instanceof Error ? error.message : String(error)}`)
    } finally {
      ticking = false
    }
  }

  async function syncApp(appId: string): Promise<void> {
    await ensureLoaded()
    try {
      const resolved = await store.resolveSavedApp(appId)
      const changed = syncWorkflow(resolved.appId, resolved.appName, resolved.workflow, now())
      if (changed) await persist()
    } catch {
      await removeApp(appId)
    }
  }

  async function removeApp(appId: string): Promise<void> {
    await ensureLoaded()
    if (!state.plans[appId]) return
    delete state.plans[appId]
    await persist()
  }

  return {
    start() {
      if (timer !== null) return
      stopped = false
      void tick()
      timer = setInterval(() => { void tick() }, pollMs)
      timer.unref?.()
    },
    stop() {
      stopped = true
      if (timer !== null) {
        clearInterval(timer)
        timer = null
      }
      for (const controller of controllers.values()) controller.abort()
    },
    tick,
    syncApp,
    removeApp,
    async status(appId) {
      await ensureLoaded()
      return plansForStatus(appId)
    },
  }
}
