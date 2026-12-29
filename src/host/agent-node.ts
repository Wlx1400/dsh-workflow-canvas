import { randomUUID } from 'node:crypto'
import { mkdir } from 'node:fs/promises'

import { StudioError } from './errors'
import { resolveModelSelection, type ModelCallUsage } from './llm'
import type { StudioHostConfig } from './storage'

/**
 * Agent node execution (DSH official agent runtime).
 *
 * Route: one dedicated live Agent per node run, created through the official
 * `ctx.agents.create()` registry (factory owned by `@deepseek-ai/dsh-agent-loop`),
 * driven by the official agent loop (`agent.followup()` -> tool-calling React loop),
 * observed through the session event log, then disposed. No parent Agent is
 * required: the registry's `create()` path performs no initiator check (DSH
 * 0.4.0-rc.1, dsh-agent/src/index.ts `create()` and dsh-agent-loop/src/index.ts
 * `startAgent()`), and the driver installs the new Agent itself as the turn
 * initiator (`withInitiator(this, kick)`), so tools, approvals, sandbox and the
 * permission preset all run under DSH's official mechanisms.
 *
 * Fail-closed posture:
 *  - never hand-rolls a tool-calling loop; the official loop owns it;
 *  - never bypasses approval/permission: a tool that needs approval pauses the
 *    Agent (`agent/paused`) and the node waits until `timeoutMs`;
 *  - missing services, unknown preset, no model route, timeout, cancellation,
 *    turn failure and step-limit all surface as StudioError with stable codes.
 *
 * Not wired into the node executor yet; this module is the standalone function
 * the workflow host can call (see docs/AGENT-NODE.md).
 */

// ---------------------------------------------------------------------------
// Structural contracts (no compile-time dependency on @deepseek-ai packages;
// services are resolved at runtime through ctx.get and validated where used).
// Evidence: DSH 0.4.0-rc.1 dsh-agent / dsh-agent-loop / dsh-agent-preset-registry
// / dsh-session sources read from the running installation.
// ---------------------------------------------------------------------------

interface AgentHandleLike {
  agent: AgentLike
  dispose(): Promise<void>
}

interface AgentLike {
  id: string
  session: SessionLike
  followup(message: unknown): void
  cancel(cause: { kind: 'user' | 'parent' | 'hook' | 'disposed'; reason?: string }, options?: { keepInbox?: boolean }): void
  whenIdle(): Promise<void>
  ctx?: { get(name: string): unknown }
}

interface SessionLike {
  id: string
  /** Current log length (branded number at runtime; plain number here). */
  seq: number
  readEvents(fromSeq?: number, toSeqExclusive?: number): Promise<readonly SessionEventLike[]>
}

interface SessionEventLike {
  type: string
  seq: number
  time: number
  data: Record<string, unknown>
}

interface AgentsServiceLike {
  create(options: Record<string, unknown>): Promise<AgentHandleLike>
}

interface AgentPresetsServiceLike {
  resolve(id?: string): Promise<{ id?: string; broken?: string } | undefined>
  mount(ctx: unknown, id: string): Promise<{ id?: string } | undefined>
}

interface SystemPromptServiceLike {
  section(section: { name: string; order: number; text: string; interpolate: boolean }): unknown
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export interface AgentNodeOptions {
  /** Host context used to resolve DSH services (`ctx.get(name)`). */
  ctx: { get(name: string): unknown }
  /** Plugin configuration; supplies fallback model route and is otherwise optional. */
  config?: StudioHostConfig
  /** The task text handed to the Agent as its user message. Required, non-blank. */
  task: string
  /** Optional custom system prompt, injected as an agent-scoped literal section. */
  systemPrompt?: string
  /** Agent preset id; omitted means the deployment default (e.g. `standard`). */
  agentPreset?: string
  /** Model route overrides; omitted fields fall back like the LLM node. */
  provider?: string
  model?: string
  reasoningEffort?: string
  /** Optional working directory; created when missing and recorded on the session header. */
  cwd?: string
  /** Hard timeout for the whole Agent run; default 180s, clamped to [1s, 600s]. */
  timeoutMs?: number
  /** Optional soft cap on model steps (`step/start` events); excess cancels the run. */
  maxSteps?: number
  /** External cancellation (workflow cancel): aborts the Agent through official cancel. */
  signal?: AbortSignal
}

export interface AgentNodeResult {
  /** Final assistant text: the last assistant message of the turn with non-empty text. */
  text: string
  /** The Agent/session identity; the conversation is persisted like any chat session. */
  sessionId: string
  provider: string
  model: string
  reasoningEffort?: string
  /** Preset the Agent was composed under; absent without a preset roster. */
  preset?: string
  /** Token usage summed across the turn's model steps. */
  usage?: ModelCallUsage
  /** Model steps executed in the turn. */
  steps: number
  /** Tool calls observed in the turn. */
  toolCalls: number
  /** Stable `turn/end` reason kind: `completed`, `max-tokens`, ... */
  turnEndReason: string
}

const DEFAULT_AGENT_TIMEOUT_MS = 180_000
const MIN_AGENT_TIMEOUT_MS = 1_000
const MAX_AGENT_TIMEOUT_MS = 600_000
const STEP_WATCHER_INTERVAL_MS = 500
/** Section order after DEPLOYMENT_PERSONA_SUFFIX (10200): custom instructions last. */
const CUSTOM_SYSTEM_PROMPT_ORDER = 10_300
const CUSTOM_SYSTEM_PROMPT_SECTION = 'workflow-canvas-agent-node'

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function objectService<T>(value: unknown): T | undefined {
  return value !== null && typeof value === 'object' ? (value as T) : undefined
}

function clampTimeout(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback
  return Math.min(MAX_AGENT_TIMEOUT_MS, Math.max(MIN_AGENT_TIMEOUT_MS, Math.floor(value)))
}

function clampSteps(value: unknown): number | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value)) return undefined
  const steps = Math.floor(value)
  return steps >= 1 ? steps : undefined
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

/** RemoteError-style codes from the preset registry (`error.code`). */
function remoteCodeOf(error: unknown): string | undefined {
  const code = (error as { code?: unknown } | null)?.code
  return typeof code === 'string' ? code : undefined
}

function mapPresetError(error: unknown, requested: string | undefined): StudioError {
  const code = remoteCodeOf(error)
  if (code === 'agent-preset/not-found') {
    return new StudioError(`Agent preset 不存在：${requested ?? '(default)'}（${errorMessage(error)}）`, 'AGENT_PRESET_NOT_FOUND', 404)
  }
  return new StudioError(`Agent preset 不可用：${errorMessage(error)}`, 'AGENT_PRESET_UNAVAILABLE', 503)
}

function mapCreateError(error: unknown): StudioError {
  const message = errorMessage(error)
  if (message.includes('no agent factory registered')) {
    return new StudioError('DSH 没有可用的 Agent 工厂（请确认 agent-loop 已加载）', 'AGENT_FACTORY_UNAVAILABLE', 503)
  }
  const code = remoteCodeOf(error)
  if (code === 'agent-preset/not-found') return new StudioError(message, 'AGENT_PRESET_NOT_FOUND', 404)
  if (code === 'agent-preset/no-default' || code === 'agent-preset/invalid') {
    return new StudioError(message, 'AGENT_PRESET_UNAVAILABLE', 503)
  }
  return new StudioError(`Agent 创建失败：${message}`, 'AGENT_CREATE_FAILED', 502)
}

/** Sum TokenUsage across assistant events; a field appears only when reported at least once. */
function sumUsage(events: readonly SessionEventLike[]): ModelCallUsage | undefined {
  const sums: ModelCallUsage = {}
  let reported = false
  for (const event of events) {
    if (event.type !== 'assistant/message') continue
    const usage = isRecord(event.data.usage) ? event.data.usage : undefined
    if (!usage) continue
    reported = true
    for (const key of ['inputTokens', 'outputTokens', 'totalTokens', 'cacheReadTokens', 'cacheWriteTokens', 'reasoningTokens'] as const) {
      const value = usage[key]
      if (typeof value === 'number' && Number.isFinite(value)) sums[key] = (sums[key] ?? 0) + value
    }
  }
  return reported ? sums : undefined
}

function textOfAssistantEvent(event: SessionEventLike): string {
  const message = isRecord(event.data.message) ? event.data.message : undefined
  const content = message?.content
  if (!Array.isArray(content)) return ''
  return content
    .filter((block): block is Record<string, unknown> => isRecord(block) && block.type === 'text')
    .map((block) => (typeof block.text === 'string' ? block.text : ''))
    .join('\n')
    .trim()
}

const delay = (ms: number): Promise<void> => new Promise((resolve) => { setTimeout(resolve, ms) })

/**
 * Run one real DSH Agent to completion and return its final assistant text.
 *
 * Lifecycle per call:
 *  1. validate task, resolve services, model route and preset (fail closed);
 *  2. `ctx.agents.create()` a dedicated Agent (setup injects the custom system
 *     prompt section and mounts the preset revision, mirroring the official
 *     API session controller);
 *  3. submit the task via `agent.followup()` (the official delivery channel);
 *  4. await `agent.whenIdle()` racing timeout / external cancel / step cap;
 *  5. read the session log from the pre-send offset, classify `turn/end`,
 *     extract the final text, usage, step and tool-call counts;
 *  6. dispose the handle in `finally` (the persisted session log remains).
 *
 * Throws StudioError with stable codes (see docs/AGENT-NODE.md for the table).
 */
export async function executeAgentNode(options: AgentNodeOptions): Promise<AgentNodeResult> {
  const task = typeof options.task === 'string' ? options.task : ''
  if (task.trim() === '') throw new StudioError('Agent 节点缺少任务文本', 'AGENT_NODE_TASK_EMPTY', 400)

  const agents = objectService<AgentsServiceLike>(options.ctx.get('agents'))
  if (!agents || typeof agents.create !== 'function') {
    throw new StudioError('DSH Agent 服务不可用（ctx.agents）', 'AGENT_SERVICE_UNAVAILABLE', 503)
  }

  // Model route: node override > DSH default selection > plugin config > catalog.
  // The official loop fails the step without provider+model (dsh-agent-loop
  // preStep), so resolving here fails closed before any session is created.
  const selection = await resolveModelSelection(options.ctx, options.config ?? {}, {
    ...(options.provider ? { provider: options.provider } : {}),
    ...(options.model ? { model: options.model } : {}),
    ...(options.reasoningEffort ? { reasoningEffort: options.reasoningEffort } : {}),
  })

  // Preset roster (optional): resolve the requested or default preset up front so
  // unknown/broken/default-missing presets fail before creating any session.
  const presets = objectService<AgentPresetsServiceLike>(options.ctx.get('agentPresets'))
  let presetId: string | undefined
  if (presets && typeof presets.resolve === 'function') {
    try {
      const resolved = await presets.resolve(options.agentPreset)
      const broken = resolved && typeof resolved.broken === 'string' ? resolved.broken : undefined
      if (broken) throw new StudioError(`Agent preset 不可用：${broken}`, 'AGENT_PRESET_UNAVAILABLE', 503)
      presetId = resolved && typeof resolved.id === 'string' && resolved.id !== '' ? resolved.id : undefined
    } catch (error) {
      if (error instanceof StudioError) throw error
      throw mapPresetError(error, options.agentPreset)
    }
  }

  // Optional workspace: created when missing, recorded on the session header.
  let cwd: string | undefined
  if (typeof options.cwd === 'string' && options.cwd.trim() !== '') {
    cwd = options.cwd
    try {
      await mkdir(cwd, { recursive: true })
    } catch (error) {
      throw new StudioError(`无法准备工作目录：${errorMessage(error)}`, 'AGENT_CWD_FAILED', 400)
    }
  }

  const externalSignal = options.signal
  if (externalSignal?.aborted) throw new StudioError('Agent 节点已取消', 'AGENT_CANCELLED', 500)

  const timeoutMs = clampTimeout(options.timeoutMs, DEFAULT_AGENT_TIMEOUT_MS)
  const maxSteps = clampSteps(options.maxSteps)
  const systemPromptText = typeof options.systemPrompt === 'string' ? options.systemPrompt.trim() : ''

  let handle: AgentHandleLike | undefined
  // Run state lives outside the try so the finally can always clean up.
  let timer: ReturnType<typeof setTimeout> | undefined
  let stepWatcher: Promise<void> | undefined
  let watcherStopped = false
  let timedOut = false
  let externallyCancelled = false
  let stepLimitHit = false
  // Pre-creation abort only flips the flag: the creation abort controller
  // below rejects agents.create, and no live agent exists to cancel yet.
  const onExternal = (): void => { externallyCancelled = true }
  if (externalSignal) externalSignal.addEventListener('abort', onExternal, { once: true })

  try {
    // Creation cancellation mirrors the external signal.
    const creationAbort = new AbortController()
    const onCreationAbort = (): void => { creationAbort.abort() }
    externalSignal?.addEventListener('abort', onCreationAbort, { once: true })
    try {
      handle = await agents.create({
        agentOptions: {
          provider: selection.provider,
          model: selection.model,
          ...(selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {}),
        },
        meta: {
          ...(cwd ? { cwd } : {}),
          ...(presetId ? { agentPreset: presetId } : {}),
        },
        signal: creationAbort.signal,
        // Official composition pattern (dsh-api-session-controller composeAgent):
        // agent-scoped contributions are registered while the Agent is unpublished.
        setup: async (agentCtx: unknown) => {
          if (systemPromptText !== '') {
            const scopeCtx = objectService<{ get(name: string): unknown }>(agentCtx)
            const systemPrompt = scopeCtx ? objectService<SystemPromptServiceLike>(scopeCtx.get('systemPrompt')) : undefined
            if (!systemPrompt || typeof systemPrompt.section !== 'function') {
              throw new StudioError('DSH systemPrompt 服务不可用，无法注入自定义系统提示词', 'AGENT_SERVICE_UNAVAILABLE', 503)
            }
            systemPrompt.section({ name: CUSTOM_SYSTEM_PROMPT_SECTION, order: CUSTOM_SYSTEM_PROMPT_ORDER, text: systemPromptText, interpolate: false })
          }
          if (presets && typeof presets.mount === 'function' && presetId) {
            await presets.mount(agentCtx, presetId)
          }
        },
      })
    } catch (error) {
      if (creationAbort.signal.aborted) throw new StudioError('Agent 节点已取消', 'AGENT_CANCELLED', 500)
      throw mapCreateError(error)
    } finally {
      externalSignal?.removeEventListener('abort', onCreationAbort)
    }

    const agent = handle.agent
    const session = agent.session
    if (!session || typeof session.readEvents !== 'function' || typeof agent.followup !== 'function' || typeof agent.whenIdle !== 'function') {
      throw new StudioError('DSH Agent 运行时接口不完整（session/followup/whenIdle 缺失）', 'AGENT_SERVICE_UNAVAILABLE', 503)
    }

    // Submit the task through the official follow-up channel and remember the
    // pre-send log offset so result extraction only sees this run's events.
    const startSeq = Number(session.seq)
    agent.followup({
      id: randomUUID(),
      role: 'user',
      content: [{ type: 'text', text: task }],
      source: { kind: 'user' },
    })

    // Hard timeout + external cancellation abort through the official Agent
    // cancel; the turn then settles as `aborted` and whenIdle resolves.
    const cancelAgent = (reason: string): void => {
      try { agent.cancel({ kind: 'hook', reason }) } catch { /* already settled */ }
    }
    timer = setTimeout(() => {
      timedOut = true
      cancelAgent('workflow-canvas agent node timeout')
    }, timeoutMs)
    const onAbort = (): void => { cancelAgent('workflow-canvas workflow cancelled') }
    externalSignal?.addEventListener('abort', onAbort, { once: true })

    // Soft step cap: poll the session log between steps and cancel once the cap
    // is exceeded. Official builds expose no native per-agent iteration cap.
    if (maxSteps !== undefined) {
      stepWatcher = (async () => {
        while (!watcherStopped) {
          await delay(STEP_WATCHER_INTERVAL_MS)
          if (watcherStopped) return
          try {
            const events = await session.readEvents(startSeq)
            const steps = events.filter((event) => event.type === 'step/start').length
            if (steps > maxSteps) {
              stepLimitHit = true
              cancelAgent(`workflow-canvas agent node step limit (${String(maxSteps)})`)
              return
            }
          } catch {
            // Best-effort guard: a failed poll must not break the run.
          }
        }
      })()
    }

    try {
      await agent.whenIdle()
    } finally {
      watcherStopped = true
      if (timer !== undefined) clearTimeout(timer)
      externalSignal?.removeEventListener('abort', onAbort)
      await stepWatcher?.catch(() => undefined)
    }

    if (timedOut) throw new StudioError('Agent 执行超时', 'AGENT_TIMEOUT', 504)
    if (externallyCancelled || externalSignal?.aborted) throw new StudioError('Agent 节点已取消', 'AGENT_CANCELLED', 500)
    if (stepLimitHit) throw new StudioError(`Agent 超过最大步数（${String(maxSteps)}）`, 'AGENT_STEP_LIMIT', 500)

    // Classify the turn and extract the result from the durable log.
    const events = await session.readEvents(startSeq)
    const turnEnd = [...events].reverse().find((event) => event.type === 'turn/end')
    if (!turnEnd) throw new StudioError('Agent 回合没有正常结束（未观察到 turn/end）', 'AGENT_NO_TURN', 502)
    const reason = isRecord(turnEnd.data.reason) ? turnEnd.data.reason : undefined
    const kind = typeof reason?.kind === 'string' ? reason.kind : 'unknown'
    const turnNumber = typeof turnEnd.data.turn === 'number' ? turnEnd.data.turn : -1
    const turnEvents = events.filter((event) => event.data.turn === turnNumber)

    if (kind === 'error') {
      const failure = isRecord(reason?.error) ? reason.error : undefined
      const message = typeof failure?.message === 'string' && failure.message !== '' ? failure.message : '未知错误'
      const code = typeof failure?.code === 'string' && failure.code !== '' ? failure.code : 'AGENT_TURN_FAILED'
      throw new StudioError(`Agent 执行失败：${message}`, code, 502)
    }
    if (kind === 'aborted') throw new StudioError('Agent 回合被中止', 'AGENT_TURN_ABORTED', 500)
    if (kind === 'blocked') throw new StudioError('Agent 回合被拒绝（pre-step blocked）', 'AGENT_TURN_BLOCKED', 500)

    let text = ''
    for (const event of turnEvents) {
      if (event.type !== 'assistant/message') continue
      const candidate = textOfAssistantEvent(event)
      if (candidate !== '') text = candidate
    }
    const steps = turnEvents.filter((event) => event.type === 'step/start').length
    const toolCalls = turnEvents.filter((event) => event.type === 'tool/call').length
    const usage = sumUsage(turnEvents)

    return {
      text,
      sessionId: agent.id,
      provider: selection.provider,
      model: selection.model,
      ...(selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {}),
      ...(presetId ? { preset: presetId } : {}),
      ...(usage ? { usage } : {}),
      steps,
      toolCalls,
      turnEndReason: kind,
    }
  } finally {
    watcherStopped = true
    if (timer !== undefined) clearTimeout(timer)
    externalSignal?.removeEventListener('abort', onExternal)
    // Dispose stops the loop and unregisters the Agent; the persisted session
    // log remains on disk as the run's audit trail.
    if (handle) {
      try { await handle.dispose() } catch { /* best effort */ }
    }
  }
}
