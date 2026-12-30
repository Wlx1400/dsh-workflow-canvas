import { runWorkflow } from './engine'
import { StudioError } from './errors'
import type { RunRecordInput, StudioHostConfig, StudioStore } from './storage'
import type { StudioRunResult, StudioWorkflow } from '../shared/workflow'

/**
 * DSH tool half of dsh-workflow-canvas (P2 publish): registers `workflow_canvas_run`,
 * letting agents run a saved workflow through the DSH tool pipeline instead of
 * any external HTTP surface. Registration is optional: a missing or failing
 * `tools` service only warns and never blocks the plugin or its local API.
 *
 * Rules (see docs/PUBLISH.md):
 *  - saved-workflow resolution is read-only: it never changes the active
 *    workflow and never writes index.json or workflow files;
 *  - tool runs are recorded into run history with source 'run' (best effort);
 *  - the caller's AbortSignal cancels the run (RUN_CANCELLED);
 *  - the tool result carries the final output plus bounded counts/timing —
 *    full per-step details stay out of the tool result.
 */

export const TOOL_NAME = 'workflow_canvas_run'

/** Hard cap for one tool call; matches the agent-node timeout ceiling (600 s). */
export const TOOL_TIMEOUT_MS = 600_000

/** Bound for the rendered output text (the structured value keeps the full output). */
const RENDER_OUTPUT_MAX = 4000
const RENDER_TRUNCATION_SUFFIX = '\n…（已截断）'

export interface WorkflowToolUsage {
  inputTokens: number
  outputTokens: number
  totalTokens: number
}

/** JSON-safe value returned by execute() and described by output.schema. */
export interface WorkflowToolResult {
  workflowId: string
  workflowName: string
  output: string
  outputs?: Record<string, unknown>
  steps: number
  ms: number
  usage?: WorkflowToolUsage
}

/** Minimal local shapes for the DSH tool contract (no compile-time DSH dependency). */
interface ContentBlock {
  type: 'text'
  text: string
}

interface ToolRunContext {
  signal?: AbortSignal
  agent?: unknown
}

export interface ToolDefinition {
  name: string
  description: string
  /** JSON Schema for the tool arguments. */
  parameters: Record<string, unknown>
  output: {
    schema: Record<string, unknown>
    render(args: unknown, value: unknown): ContentBlock[]
  }
  execute(args: unknown, exec: ToolRunContext): Promise<unknown>
  timeoutMs?: number
}

interface ToolsService {
  register(tool: ToolDefinition): () => void
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

/** Stable { message, code } pair for a thrown run error (history recording only). */
function errorInfoOf(error: unknown): { message: string; code: string } {
  const message = error instanceof Error ? error.message : String(error)
  const code = typeof (error as { code?: unknown } | null)?.code === 'string'
    ? (error as { code: string }).code
    : 'RUN_FAILED'
  return { message, code }
}

/** The input the engine actually uses when the tool call omits one. */
function startDefaultInput(workflow: StudioWorkflow): string {
  const start = workflow.workflow.graph.nodes.find((node) => node.type === 'start')
  return typeof start?.data.input === 'string' ? start.data.input : ''
}

function truncate(text: string, max: number): string {
  return text.length > max ? text.slice(0, max) + RENDER_TRUNCATION_SUFFIX : text
}

function finiteNumber(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0
}

/** Record a run; any storage failure is silently ignored (history is advisory). */
async function recordRunQuietly(store: StudioStore, input: RunRecordInput): Promise<void> {
  try {
    await store.recordRun(input)
  } catch {
    // Disk issues must never change tool results.
  }
}

function toolsServiceOf(ctx: { get(name: string): unknown }): ToolsService | null {
  const raw = ctx.get('tools') ?? (ctx as unknown as { tools?: unknown }).tools
  if (raw === null || typeof raw !== 'object') return null
  return typeof (raw as ToolsService).register === 'function' ? (raw as ToolsService) : null
}

/** Bounded text rendering of a tool result; never dumps full per-step details. */
function renderToolResult(_args: unknown, value: unknown): ContentBlock[] {
  if (!isRecord(value)) return [{ type: 'text', text: '(no result)' }]
  const name = typeof value.workflowName === 'string' && value.workflowName !== '' ? value.workflowName : '(unnamed)'
  const id = typeof value.workflowId === 'string' ? value.workflowId : ''
  const rawOutput = typeof value.output === 'string' ? value.output : ''
  const output = rawOutput === '' ? '(empty output)' : truncate(rawOutput, RENDER_OUTPUT_MAX)
  const steps = typeof value.steps === 'number' && Number.isFinite(value.steps) ? value.steps : 0
  const ms = typeof value.ms === 'number' && Number.isFinite(value.ms) ? value.ms : 0
  const lines = [
    `工作流「${name}」（${id}）运行完成`,
    `输出：${output}`,
    `步数：${steps}，耗时：${ms} ms`,
  ]
  if (isRecord(value.outputs)) {
    lines.push(`输出变量：${truncate(JSON.stringify(value.outputs), RENDER_OUTPUT_MAX)}`)
  }
  const usage = isRecord(value.usage) ? value.usage : undefined
  if (usage) {
    const inputTokens = finiteNumber(usage.inputTokens)
    const outputTokens = finiteNumber(usage.outputTokens)
    const totalTokens = typeof usage.totalTokens === 'number' && Number.isFinite(usage.totalTokens)
      ? usage.totalTokens
      : inputTokens + outputTokens
    lines.push(`Tokens：输入 ${inputTokens} / 输出 ${outputTokens} / 合计 ${totalTokens}`)
  }
  return [{ type: 'text', text: lines.join('\n') }]
}

/** Validate tool args; returns { workflowRef?, input? } with defaults applied. */
function parseToolArgs(args: unknown): { workflowRef?: string; input?: string } {
  if (!isRecord(args)) {
    throw new StudioError('工具参数必须是一个 JSON 对象', 'INVALID_REQUEST', 400)
  }
  let workflowRef: string | undefined
  if (args.workflow !== undefined && args.workflow !== null) {
    if (typeof args.workflow !== 'string' || args.workflow.trim() === '') {
      throw new StudioError('workflow 必须是非空字符串（工作流 id 或精确名称）', 'INVALID_REQUEST', 400)
    }
    workflowRef = args.workflow.trim()
  }
  let input: string | undefined
  if (args.input !== undefined && args.input !== null) {
    if (typeof args.input !== 'string') {
      throw new StudioError('input 必须是字符串', 'INVALID_REQUEST', 400)
    }
    input = args.input
  }
  return { workflowRef, input }
}

async function runTool(
  ctx: { get(name: string): unknown },
  config: StudioHostConfig,
  store: StudioStore,
  args: unknown,
  exec: ToolRunContext,
): Promise<WorkflowToolResult> {
  const { workflowRef, input } = parseToolArgs(args)

  // Read-only resolution: never changes the active workflow (P2 publish rule).
  const resolved = await store.resolveSavedApp(workflowRef)
  const recordInput = input ?? startDefaultInput(resolved.workflow)
  const startedAt = Date.now()
  let result: StudioRunResult
  try {
    result = await runWorkflow(ctx, config, resolved.workflow, input, undefined, {
      ...(exec && typeof exec === 'object' && exec.signal ? { signal: exec.signal } : {}),
    })
  } catch (error) {
    // Failed/cancelled runs are recorded best-effort, then the original error is thrown.
    await recordRunQuietly(store, {
      appId: resolved.appId, appName: resolved.appName, input: recordInput,
      source: 'run', startedAt, finishedAt: Date.now(), error: errorInfoOf(error),
    })
    throw error
  }
  const finishedAt = Date.now()
  await recordRunQuietly(store, {
    appId: resolved.appId, appName: resolved.appName, input: recordInput,
    source: 'run', startedAt, finishedAt, result,
  })

  const out: WorkflowToolResult = {
    workflowId: resolved.appId,
    workflowName: resolved.appName,
    output: result.output,
    steps: result.steps.length,
    ms: finishedAt - startedAt,
  }
  if (result.outputs !== undefined) out.outputs = result.outputs
  if (result.usage) {
    const inputTokens = result.usage.inputTokens ?? 0
    const outputTokens = result.usage.outputTokens ?? 0
    out.usage = {
      inputTokens,
      outputTokens,
      totalTokens: result.usage.totalTokens ?? inputTokens + outputTokens,
    }
  }
  return out
}

function buildDefinition(
  ctx: { get(name: string): unknown },
  config: StudioHostConfig,
  store: StudioStore,
): ToolDefinition {
  return {
    name: TOOL_NAME,
    description: '运行 DSH Workflow Canvas 中已保存的工作流并返回最终输出；可按 id 或精确名称选择，省略则运行当前激活工作流。',
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        workflow: {
          type: 'string',
          description: '要运行的已保存工作流：工作流 id 或精确名称（完全匹配，区分大小写）。省略时运行当前激活工作流；若尚未保存任何工作流，则运行内置默认工作流。',
        },
        input: {
          type: 'string',
          description: '传给「开始」节点的输入文本，覆盖其默认输入。省略时使用开始节点的默认输入。',
        },
      },
    },
    output: {
      schema: {
        type: 'object',
        properties: {
          workflowId: { type: 'string' },
          workflowName: { type: 'string' },
          output: { type: 'string' },
          outputs: { type: 'object', additionalProperties: true },
          steps: { type: 'integer' },
          ms: { type: 'integer' },
          usage: {
            type: 'object',
            properties: {
              inputTokens: { type: 'integer' },
              outputTokens: { type: 'integer' },
              totalTokens: { type: 'integer' },
            },
          },
        },
        required: ['workflowId', 'workflowName', 'output', 'steps', 'ms'],
      },
      render: renderToolResult,
    },
    timeoutMs: TOOL_TIMEOUT_MS,
    async execute(args: unknown, exec: ToolRunContext): Promise<WorkflowToolResult> {
      return runTool(ctx, config, store, args, exec)
    },
  }
}

/**
 * Register `workflow_canvas_run` with the DSH tools service. Returns the disposer.
 * A missing/unsupported `tools` service or a failing register() (e.g. duplicate
 * name) only warns via ctx.logger and returns a noop disposer, so plugin load
 * and the local API are never affected.
 */
export function registerWorkflowTool(
  ctx: { get(name: string): unknown; logger?: { warn?(message: string): void } },
  config: StudioHostConfig,
  store: StudioStore,
): () => void {
  const noop = (): void => {}
  const tools = toolsServiceOf(ctx)
  if (!tools) {
    ctx.logger?.warn?.('[workflow-canvas] tools 服务不可用，工具 workflow_canvas_run 未注册（插件其余功能不受影响）')
    return noop
  }
  let dispose: (() => void) | undefined
  try {
    dispose = tools.register(buildDefinition(ctx, config, store))
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    ctx.logger?.warn?.(`[workflow-canvas] 工具 ${TOOL_NAME} 注册失败（重名或实现异常），已跳过：${message}`)
    return noop
  }
  return () => {
    try {
      dispose?.()
    } catch {
      // A failing disposer must not break plugin disposal.
    }
  }
}
