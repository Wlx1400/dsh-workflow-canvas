import { promises as fs } from 'node:fs'
import path from 'node:path'
import { stringify as stringifyYaml } from 'yaml'

import { StudioError } from './errors'
import { runWorkflow } from './engine'
import { runSingleNode } from './single-node'
import { createHumanPauseStore, type HumanPauseRecord } from './human-pause-store'
import { createHumanPauseCallback } from './human-pause-service'
import { submitHumanInput } from './human-input'
import { executeIntegrationEvent } from './integration-trigger'
import { dispatchWebhookRequest, formatWebhookError } from './webhook-trigger'
import { createKnowledgeStore } from './knowledge'
import { modelSummary } from './llm'
import { generateSchema } from './schema-generation'
import { listHostTools } from './tools-catalog'
import type { StudioScheduleManager } from './schedule'
import {
  clampRunHistoryLimit,
  resolveDataDir,
  type RunRecordInput,
  type StudioHostConfig,
  type StudioStore,
  type WorkflowLoadResult,
} from './storage'
import { normalizeWorkflow, StudioValidationError, type StudioRunResult, type StudioWorkflow } from '../shared/workflow'
import type { StudioHumanInputPrompt } from '../shared/workflow'
import { DifyDslError, exportDifyDsl, importDifyDsl } from '../shared/dify-dsl'
import type { StudioRunEvent } from '../shared/run-events'

/**
 * Minimal req/res shapes used here; the official webServer hands the plugin
 * Node IncomingMessage/ServerResponse objects, but keeping the contract narrow
 * avoids a compile-time dependency on DSH's host package.
 */
interface StudioRequest {
  method?: unknown
  url?: unknown
  headers?: Record<string, string | string[] | undefined>
  on(event: string, listener: (chunk?: unknown) => void): unknown
  destroy?(): void
}

interface StudioResponse {
  writeHead(status: number, headers: Record<string, string>): unknown
  write?(chunk: string): unknown
  end(body?: string): unknown
  /** Present on real Node ServerResponse (EventEmitter); fakes may omit it. */
  on?(event: string, listener: (...args: unknown[]) => void): unknown
  off?(event: string, listener: (...args: unknown[]) => void): unknown
  writableEnded?: boolean
}

interface WebServerLike {
  register(route: {
    kind: 'exact' | 'prefix'
    path: string
    handler(req: unknown, res: unknown): Promise<void> | void
  }): () => void
}

const BODY_LIMIT = 2 * 1024 * 1024
const LOOPBACK_HOSTS = new Set(['127.0.0.1', 'localhost', '[::1]', '::1'])

function headerOf(headers: Record<string, string | string[] | undefined> | undefined, name: string): string {
  if (!headers) return ''
  const key = Object.keys(headers).find((item) => item.toLowerCase() === name)
  if (key === undefined) return ''
  const value = headers[key]
  return Array.isArray(value) ? String(value[0] ?? '') : String(value ?? '')
}

/**
 * Same-origin guard mirroring the local-trust boundary of other DSH plugins:
 * cross-site browser requests are rejected; local processes without browser
 * headers are allowed. No app-level token is introduced in P0.
 */
function requestTrusted(headers: StudioRequest['headers']): { ok: true } | { ok: false; reason: string } {
  const site = headerOf(headers, 'sec-fetch-site').toLowerCase()
  if (site !== '' && site !== 'same-origin' && site !== 'none') {
    return { ok: false, reason: `cross-site request rejected (Sec-Fetch-Site: ${site})` }
  }
  const origin = headerOf(headers, 'origin')
  if (origin === '') return { ok: true }
  let host: string
  try {
    host = new URL(origin).host
  } catch {
    return { ok: false, reason: 'cross-site request rejected (invalid Origin)' }
  }
  const requestHost = headerOf(headers, 'host')
  if (requestHost !== '' && host === requestHost) return { ok: true }
  const hostname = host.replace(/:\d+$/, '')
  if (LOOPBACK_HOSTS.has(hostname) || LOOPBACK_HOSTS.has(host)) return { ok: true }
  return { ok: false, reason: `cross-site request rejected (Origin: ${origin})` }
}

function readBody(req: StudioRequest, limit: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    let size = 0
    let settled = false
    const fail = (error: Error): void => {
      if (settled) return
      settled = true
      reject(error)
    }
    req.on('data', (chunk) => {
      if (settled) return
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk ?? ''))
      size += buffer.length
      if (size > limit) {
        fail(new StudioError('请求体过大', 'BODY_TOO_LARGE', 413))
        req.destroy?.()
        return
      }
      chunks.push(buffer)
    })
    req.on('end', () => {
      if (settled) return
      settled = true
      resolve(Buffer.concat(chunks).toString('utf8'))
    })
    req.on('error', (error) => {
      fail(error instanceof Error ? error : new Error(String(error)))
    })
    req.on('aborted', () => fail(new StudioError('请求在读取完成前中断', 'REQUEST_ABORTED', 400)))
  })
}

function readBodyBuffer(req: StudioRequest, limit: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    let size = 0
    let settled = false
    const fail = (error: Error): void => {
      if (settled) return
      settled = true
      reject(error)
    }
    req.on('data', (chunk) => {
      if (settled) return
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk ?? ''))
      size += buffer.length
      if (size > limit) {
        fail(new StudioError('请求体过大', 'BODY_TOO_LARGE', 413))
        req.destroy?.()
        return
      }
      chunks.push(buffer)
    })
    req.on('end', () => {
      if (settled) return
      settled = true
      resolve(Buffer.concat(chunks))
    })
    req.on('error', (error) => {
      fail(error instanceof Error ? error : new Error(String(error)))
    })
    req.on('aborted', () => fail(new StudioError('请求在读取完成前中断', 'REQUEST_ABORTED', 400)))
  })
}

function sendJson(res: StudioResponse, status: number, payload: unknown): void {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  res.end(body)
}

interface WebhookHttpResult {
  statusCode: number
  body: string
  headOnly: boolean
}

/**
 * Webhook requests are actual HTTP requests under the plugin prefix. They must
 * be intercepted before the JSON-envelope API's POST-only / args parser, then
 * answered with the trigger's configured status/body (Dify-style errors on
 * validation failures).
 */
function sendWebhookResponse(res: StudioResponse, result: WebhookHttpResult): void {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  }
  if (result.headOnly) {
    headers['Content-Length'] = String(Buffer.byteLength(result.body))
    res.writeHead(result.statusCode, headers)
    res.end()
    return
  }
  res.writeHead(result.statusCode, headers)
  res.end(result.body)
}

type WebhookRoute = { appId: string; nodeId: string } | 'invalid'

/** Parse `/…/workflow-canvas/webhook/<appId>/<nodeId>` from URL path segments. */
function webhookRouteOf(segments: string[]): WebhookRoute | null {
  const root = segments.lastIndexOf('workflow-canvas')
  if (root < 0 || segments[root + 1] !== 'webhook') return null
  if (segments.length !== root + 4) return 'invalid'
  try {
    const appId = decodeURIComponent(segments[root + 2] ?? '')
    const nodeId = decodeURIComponent(segments[root + 3] ?? '')
    if (appId === '' || nodeId === '') return 'invalid'
    return { appId, nodeId }
  } catch {
    return 'invalid'
  }
}

function webServerOf(ctx: { get(name: string): unknown }): WebServerLike | null {
  const service = ctx.get('webServer')
  if (service === null || typeof service !== 'object') return null
  return typeof (service as WebServerLike).register === 'function' ? (service as WebServerLike) : null
}

function optionalAppId(args: Record<string, unknown>): string | undefined {
  if (args.id === undefined || args.id === null) return undefined
  if (typeof args.id !== 'string' || args.id === '') throw new StudioError('应用 id 必须是非空字符串', 'INVALID_APP_ID', 400)
  return args.id
}

/**
 * Optional preview target for "run to this node" (/run and /run-stream).
 * Validated before any stream headers or execution: a provided but invalid
 * (non-string / empty) value is a plain 400 INVALID_REQUEST.
 */
function optionalStopAtNodeId(args: Record<string, unknown>): string | undefined {
  if (args.stopAtNodeId === undefined || args.stopAtNodeId === null) return undefined
  if (typeof args.stopAtNodeId !== 'string' || args.stopAtNodeId === '') {
    throw new StudioError('args.stopAtNodeId 必须是非空字符串', 'INVALID_REQUEST', 400)
  }
  return args.stopAtNodeId
}

/**
 * Optional single-node run target ("run only this node", /run-stream only;
 * see docs/SINGLE-NODE.md). Validated before any stream headers or execution:
 * a provided but invalid (non-string / empty) value is a plain 400
 * INVALID_REQUEST. Mutually exclusive with stopAtNodeId.
 */
function optionalOnlyNodeId(args: Record<string, unknown>): string | undefined {
  if (args.onlyNodeId === undefined || args.onlyNodeId === null) return undefined
  if (typeof args.onlyNodeId !== 'string' || args.onlyNodeId === '') {
    throw new StudioError('args.onlyNodeId 必须是非空字符串', 'INVALID_REQUEST', 400)
  }
  return args.onlyNodeId
}

/** Required non-empty string arg (knowledge endpoints); shape is re-validated by the store. */
function requiredStringArg(args: Record<string, unknown>, key: string): string {
  const value = args[key]
  if (typeof value !== 'string' || value === '') {
    throw new StudioError(`缺少 args.${key}`, 'INVALID_REQUEST', 400)
  }
  return value
}

/** Stable { message, code } pair for a thrown run error (recording only). */
function errorInfoOf(error: unknown): { message: string; code: string } {
  const message = error instanceof Error ? error.message : String(error)
  const code = typeof (error as { code?: unknown } | null)?.code === 'string'
    ? (error as { code: string }).code
    : 'RUN_FAILED'
  return { message, code }
}

/** The input the engine actually used: requested input, else the start node default. */
function effectiveInput(workflow: StudioWorkflow, requested: string | undefined): string {
  if (typeof requested === 'string') return requested
  const start = workflow.workflow.graph.nodes.find((node) => node.type === 'start')
  return typeof start?.data.input === 'string' ? start.data.input : ''
}

/**
 * Resolve { appId, appName } for run-history recording. Explicit args.id wins;
 * otherwise the already-loaded app is used, else the active app, else 'default'.
 * Never throws: recording is best-effort and must not affect the run.
 */
async function resolveHistoryTarget(
  store: StudioStore,
  args: Record<string, unknown>,
  loaded: WorkflowLoadResult | undefined,
  workflow: StudioWorkflow,
): Promise<{ appId: string; appName: string }> {
  const appName = workflow.app.name
  if (typeof args.id === 'string' && args.id !== '') return { appId: args.id, appName }
  if (loaded !== undefined) return { appId: loaded.appId, appName }
  try {
    const active = await store.loadApp()
    return { appId: active.appId, appName }
  } catch {
    return { appId: 'default', appName }
  }
}

/** Record a run; any storage failure is silently ignored (history is advisory). */
async function recordRunQuietly(store: StudioStore, input: RunRecordInput): Promise<void> {
  try {
    await store.recordRun(input)
  } catch {
    // Disk issues must never change run results or stream events.
  }
}

/**
 * Register the plugin's local HTTP endpoints under /workflow-canvas:
 *   POST /workflow-canvas/bootstrap -> { appId, workflow, savedAt, isDefault, warning?, apps, activeId, model, models, tools }
 *        args: { id? }  (loads that app and makes it active; defaults to the active app)
 *   POST /workflow-canvas/save      -> { id, savedAt, apps }   body { args: { workflow, id? } }
 *   POST /workflow-canvas/run       -> StudioRunResult        body { args: { workflow?, id?, input?, stopAtNodeId? } }
 *   POST /workflow-canvas/run-stream -> NDJSON StudioRunEvent stream; same body as /run plus onlyNodeId?
 *   POST /workflow-canvas/human-pending -> { appId, pauses }  args: { id? }
 *   POST /workflow-canvas/human-resume -> StudioRunResult     args: { pauseId, actionId, values }
 *   POST /workflow-canvas/human-resume-stream -> NDJSON stream (resume a paused run)
 *   POST /workflow-canvas/human-cancel -> { cancelled, pauseId }  args: { pauseId }
 *   POST /workflow-canvas/schedule-status -> { plans }         args: { id? }
 *   POST /workflow-canvas/integration-event -> { result, runId? }  args: { id?, nodeId, eventName?, payload }
 *   POST /workflow-canvas/run-history -> RunHistoryPayload    body { args: { id?, limit?, clear? } }
 *   POST /workflow-canvas/monitor   -> MonitorStats             body { args: { limit? } }
 *   POST /workflow-canvas/create    -> { id, workflow, savedAt, apps }   args: { name? }
 *   POST /workflow-canvas/duplicate -> { id, workflow, savedAt, apps }   args: { id }
 *        Copy an existing app into a new one named "<source> 副本"; the copy
 *        becomes active. Run history is not copied; the source app and its
 *        history are never modified.
 *   POST /workflow-canvas/delete    -> { activeId, apps, workflow, savedAt, isDefault }  args: { id }
 *   POST /workflow-canvas/import-dsl -> { workflow, warnings, skippedNodes? }  args: { dsl }
 *   POST /workflow-canvas/export-dsl -> { dsl, warnings, path? }  args: { workflow?, id?, saveToFile? }
 *   POST /workflow-canvas/generate-schema -> { schema, provider, model }  args: { description, provider?, model?, reasoningEffort?, temperature?, maxTokens? }
 *        Ask the DSH model to design a JSON Schema from a natural-language description.
 *
 * Local knowledge base (P2, lexical BM25 retrieval; see docs/KNOWLEDGE.md):
 *   POST /workflow-canvas/knowledge-list       -> { bases }            args: {}
 *   POST /workflow-canvas/knowledge-create     -> { base, bases }      args: { name, description? }
 *   POST /workflow-canvas/knowledge-get        -> { base }             args: { id }
 *   POST /workflow-canvas/knowledge-delete     -> { bases }            args: { id }
 *   POST /workflow-canvas/knowledge-add-doc    -> { base }             args: { kbId, title?, text }
 *   POST /workflow-canvas/knowledge-delete-doc -> { base }             args: { kbId, docId }
 *   POST /workflow-canvas/knowledge-query      -> { result }           args: { kbId, query, topK?, scoreThreshold? }
 *
 * /run and /run-stream record each completed or failed run into the per-app
 * history (best effort; pre-flight errors are not recorded).
 *
 * `args.stopAtNodeId` (optional, non-empty string) turns the run into a
 * preview/debug run ("run to this node"): execution stops right after the
 * target node completes and the result carries `stoppedAt`. Preview runs are
 * never recorded into run history (success or error); normal runs keep
 * recording unchanged. An unknown target fails with PREVIEW_TARGET_NOT_FOUND,
 * a target never reached (e.g. on an unselected if-else branch) with
 * PREVIEW_TARGET_NOT_REACHED — both after run-start, so /run-stream reports
 * them as an in-band run-error event.
 *
 * `args.onlyNodeId` (optional, non-empty string, /run-stream only; see
 * docs/SINGLE-NODE.md) executes exactly one node: no graph validation, no
 * upstream/downstream nodes, empty variables/outputs, one step in the result.
 * It is mutually exclusive with stopAtNodeId (both -> 400 INVALID_REQUEST),
 * invalid values are rejected before stream headers, and single-node runs are
 * never recorded into run history (like previews). /run rejects onlyNodeId
 * with 400 INVALID_REQUEST. An unknown target fails in-band with
 * NODE_NOT_FOUND (404).
 *
 * /run-stream additionally supports client-disconnect cancellation: when the
 * response connection closes before the handler finished it normally, the run
 * is aborted through an AbortSignal and fails with RUN_CANCELLED (499). A
 * cancelled stream run is recorded into history as status:'error' with
 * code RUN_CANCELLED (previews stay unrecorded). /run has no cancellation.
 *
 * Human Input: /run and /run-stream pause when reaching a human-input node
 * (the stream emits run-paused and ends without run-end). The pause record
 * contains a workflow snapshot and execution checkpoint in dataDir/pauses/;
 * paused runs are not written to run history. /human-resume and
 * /human-resume-stream validate and claim the pause once, continue from the
 * checkpoint, and record history only when the resumed run reaches a terminal
 * node or fails. Preview/single-node runs reject human-input nodes.
 *
 * /monitor aggregates the per-app run history into MonitorStats (totals,
 * per-app stats, newest-first recent runs). It is strictly read-only and never
 * touches run-history behaviour. `args.limit` (optional) bounds the `recent`
 * list: non-numeric/invalid values fall back to 20 and clamp into 1..50.
 */
export function registerStudioRoutes(
  ctx: { get(name: string): unknown; logger?: { warn?(message: string): void } },
  config: StudioHostConfig,
  store: StudioStore,
  schedules?: StudioScheduleManager,
): () => void {
  const webServer = webServerOf(ctx)
  if (!webServer) {
    ctx.logger?.warn?.('[workflow-canvas] webServer 服务不可用，本地 API 未挂载')
    return () => {}
  }
  const knowledge = createKnowledgeStore(resolveDataDir(config))
  const pauses = createHumanPauseStore(resolveDataDir(config))
  void pauses.purgeExpired().catch(() => {})

  /**
   * Validate a Human Input submission against the paused snapshot, then claim
   * (delete) the pause so the same checkpoint can only be resumed once.
   * Invalid submissions leave the pause intact so the user can correct them.
   */
  const claimHumanResume = async (args: Record<string, unknown>): Promise<{
    record: HumanPauseRecord
    workflow: StudioWorkflow
    actionId: string
    values: Record<string, unknown>
  }> => {
    const pauseId = requiredStringArg(args, 'pauseId')
    const actionId = requiredStringArg(args, 'actionId')
    const rawValues = args.values
    if (
      rawValues !== undefined
      && rawValues !== null
      && (typeof rawValues !== 'object' || Array.isArray(rawValues))
    ) {
      throw new StudioError('args.values 必须是对象', 'INVALID_REQUEST', 400)
    }
    const values = rawValues !== undefined && rawValues !== null
      ? rawValues as Record<string, unknown>
      : {}
    const record = await pauses.get(pauseId)
    if (!record) {
      throw new StudioError('人工介入暂停不存在或已恢复', 'HUMAN_PAUSE_NOT_FOUND', 404)
    }
    if (Date.parse(record.prompt.expiresAt) <= Date.now()) {
      await pauses.take(pauseId)
      throw new StudioError('人工介入表单已过期，请重新运行工作流', 'HUMAN_INPUT_EXPIRED', 410)
    }
    let workflow: StudioWorkflow
    try {
      workflow = normalizeWorkflow(record.workflow)
    } catch (error) {
      await pauses.take(pauseId)
      if (error instanceof StudioValidationError) {
        throw new StudioError(`人工介入恢复快照无效：${error.message}`, 'HUMAN_PAUSE_INVALID', 400)
      }
      throw error
    }
    const node = workflow.workflow.graph.nodes.find((item) => item.id === record.checkpoint.nodeId)
    if (!node || node.type !== 'human-input' || record.prompt.nodeId !== node.id) {
      await pauses.take(pauseId)
      throw new StudioError('人工介入恢复点无效：目标节点不存在或不是人工介入节点', 'HUMAN_PAUSE_INVALID', 400)
    }
    // Validate action/field values before consuming the pause. The engine
    // validates the same payload again on execution; this pass protects the
    // pause from being lost to an invalid submission.
    submitHumanInput(node, actionId, values, {
      input: record.checkpoint.input,
      variables: record.checkpoint.variables,
      outputs: record.checkpoint.outputs,
    })
    const taken = await pauses.take(pauseId)
    if (!taken) {
      throw new StudioError('人工介入暂停不存在或已恢复', 'HUMAN_PAUSE_NOT_FOUND', 404)
    }
    return { record: taken, workflow, actionId, values }
  }

  return webServer.register({
    kind: 'prefix',
    path: '/workflow-canvas',
    async handler(rawReq, rawRes) {
      const req = rawReq as StudioRequest
      const res = rawRes as StudioResponse
      let streamStarted = false
      // Set right before res.end() so a later 'close' event (which Node also
      // emits after a normal finish) never cancels a completed run.
      let responseFinished = false
      let detachStreamClose: (() => void) | undefined
      try {
        const requestMethod = String(req.method ?? '').toUpperCase()
        const url = new URL(String(req.url ?? '/'), 'http://localhost')
        const segments = url.pathname.split('/').filter(Boolean)
        const webhookRoute = webhookRouteOf(segments)
        if (webhookRoute !== null) {
          const headOnly = requestMethod === 'HEAD'
          const trust = requestTrusted(req.headers)
          if (!trust.ok) {
            sendWebhookResponse(res, formatWebhookError(
              new StudioError(trust.reason, 'CROSS_SITE_REJECTED', 403),
              headOnly,
            ))
            return
          }
          if (webhookRoute === 'invalid') {
            sendWebhookResponse(res, formatWebhookError(
              new StudioError(
                'Webhook 路径无效：需要 /workflow-canvas/webhook/<appId>/<nodeId>',
                'WEBHOOK_NOT_FOUND',
                404,
              ),
              headOnly,
            ))
            return
          }
          let webhookBody: Buffer
          try {
            webhookBody = await readBodyBuffer(req, BODY_LIMIT)
          } catch (error) {
            sendWebhookResponse(res, formatWebhookError(error, headOnly))
            return
          }
          const headers: Record<string, string> = {}
          for (const [name, value] of Object.entries(req.headers ?? {})) {
            if (value === undefined) continue
            headers[name.toLowerCase()] = Array.isArray(value) ? value.join(', ') : String(value)
          }
          const query: Record<string, string> = {}
          for (const [name, value] of url.searchParams) {
            if (!Object.prototype.hasOwnProperty.call(query, name)) query[name] = value
          }
          let webhookResult
          try {
            webhookResult = await dispatchWebhookRequest(ctx, config, store, {
              appId: webhookRoute.appId,
              nodeId: webhookRoute.nodeId,
              method: requestMethod,
              headers,
              query,
              contentTypeHeader: headers['content-type'] ?? '',
              body: webhookBody,
            })
          } catch (error) {
            webhookResult = formatWebhookError(error, headOnly)
          }
          sendWebhookResponse(res, webhookResult)
          return
        }
        if (requestMethod !== 'POST') {
          sendJson(res, 405, { ok: false, error: { message: '仅支持 POST', code: 'METHOD_NOT_ALLOWED' } })
          return
        }
        const trust = requestTrusted(req.headers)
        if (!trust.ok) throw new StudioError(trust.reason, 'CROSS_SITE_REJECTED', 403)
        const endpoint = segments[segments.length - 1] ?? ''
        const rawBody = await readBody(req, BODY_LIMIT)
        let args: Record<string, unknown> = {}
        if (rawBody.trim() !== '') {
          let parsed: unknown
          try {
            parsed = JSON.parse(rawBody)
          } catch {
            throw new StudioError('请求体不是合法 JSON', 'INVALID_JSON', 400)
          }
          if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
            const candidate = (parsed as { args?: unknown }).args
            if (candidate !== null && typeof candidate === 'object' && !Array.isArray(candidate)) {
              args = candidate as Record<string, unknown>
            }
          }
        }

        if (endpoint === 'bootstrap') {
          const loaded = await store.loadApp(optionalAppId(args))
          const summary = await modelSummary(ctx, config)
          sendJson(res, 200, {
            ok: true,
            value: {
              ...loaded,
              model: summary.selection,
              models: summary.models,
              tools: listHostTools(ctx),
            },
          })
          return
        }
        if (endpoint === 'save') {
          if (args.workflow === undefined) throw new StudioError('缺少 args.workflow', 'INVALID_REQUEST', 400)
          const saved = await store.saveApp(args.workflow, optionalAppId(args))
          await schedules?.syncApp(saved.id)
          sendJson(res, 200, { ok: true, value: saved })
          return
        }
        if (endpoint === 'create') {
          const name = typeof args.name === 'string' ? args.name : undefined
          const created = await store.createApp(name)
          sendJson(res, 200, { ok: true, value: created })
          return
        }
        if (endpoint === 'duplicate') {
          const id = requiredStringArg(args, 'id')
          const duplicated = await store.duplicateApp(id)
          await schedules?.syncApp(duplicated.id)
          sendJson(res, 200, { ok: true, value: duplicated })
          return
        }
        if (endpoint === 'delete') {
          if (typeof args.id !== 'string' || args.id === '') throw new StudioError('缺少 args.id', 'INVALID_REQUEST', 400)
          const deleted = await store.deleteApp(args.id)
          await pauses.removeByApp(args.id)
          await schedules?.removeApp(args.id)
          sendJson(res, 200, { ok: true, value: deleted })
          return
        }
        if (endpoint === 'run') {
          const stopAtNodeId = optionalStopAtNodeId(args)
          // Single-node runs are a /run-stream feature only (they stream node
          // events); /run rejects the argument instead of silently ignoring it.
          if (args.onlyNodeId !== undefined && args.onlyNodeId !== null) {
            throw new StudioError('/run 不支持 args.onlyNodeId（请使用 /run-stream）', 'INVALID_REQUEST', 400)
          }
          let workflow
          let loaded: WorkflowLoadResult | undefined
          if (args.workflow !== undefined) {
            try {
              workflow = normalizeWorkflow(args.workflow)
            } catch (error) {
              if (error instanceof StudioValidationError) throw new StudioError(error.message, error.code, 400)
              throw error
            }
          } else {
            loaded = await store.loadApp(optionalAppId(args))
            workflow = loaded.workflow
          }
          const input = typeof args.input === 'string' ? args.input : undefined
          // Preview runs are debug-only and must not pollute run history.
          const isPreview = stopAtNodeId !== undefined
          const history = await resolveHistoryTarget(store, args, loaded, workflow)
          const recordInput = effectiveInput(workflow, input)
          const startedAt = Date.now()
          const onPause = createHumanPauseCallback(pauses, history, workflow, recordInput, 'run', startedAt)
          let result: StudioRunResult | undefined
          try {
            result = await runWorkflow(ctx, config, workflow, input, undefined, { stopAtNodeId, onPause })
          } catch (error) {
            if (!isPreview) {
              await recordRunQuietly(store, {
                appId: history.appId, appName: history.appName, input: recordInput,
                source: 'run', startedAt, finishedAt: Date.now(), error: errorInfoOf(error),
              })
            }
            throw error
          }
          if (!isPreview && result.paused === undefined) {
            await recordRunQuietly(store, {
              appId: history.appId, appName: history.appName, input: recordInput,
              source: 'run', startedAt, finishedAt: Date.now(), result,
            })
          }
          sendJson(res, 200, { ok: true, value: result })
          return
        }
        if (endpoint === 'run-stream') {
          // Validate before any stream headers go out: an invalid preview
          // target answers with the normal JSON error envelope.
          const stopAtNodeId = optionalStopAtNodeId(args)
          const onlyNodeId = optionalOnlyNodeId(args)
          if (onlyNodeId !== undefined && stopAtNodeId !== undefined) {
            throw new StudioError('args.onlyNodeId 与 args.stopAtNodeId 互斥', 'INVALID_REQUEST', 400)
          }
          let workflow
          let loaded: WorkflowLoadResult | undefined
          if (args.workflow !== undefined) {
            try {
              workflow = normalizeWorkflow(args.workflow)
            } catch (error) {
              if (error instanceof StudioValidationError) throw new StudioError(error.message, error.code, 400)
              throw error
            }
          } else {
            loaded = await store.loadApp(optionalAppId(args))
            workflow = loaded.workflow
          }
          const input = typeof args.input === 'string' ? args.input : undefined
          if (typeof res.write !== 'function') {
            sendJson(res, 500, { ok: false, error: { message: '流式响应不可用（res.write 缺失）', code: 'STREAM_UNAVAILABLE' } })
            return
          }
          // Preview and single-node runs are debug-only and must not pollute run history.
          const isPreview = stopAtNodeId !== undefined || onlyNodeId !== undefined
          const history = await resolveHistoryTarget(store, args, loaded, workflow)
          const recordInput = effectiveInput(workflow, input)
          const startedAt = Date.now()
          const onPause = createHumanPauseCallback(pauses, history, workflow, recordInput, 'stream', startedAt)
          // Client disconnect cancels the run (only /run-stream supports this).
          const cancelController = new AbortController()
          const onClose = (): void => {
            if (!responseFinished && res.writableEnded !== true) cancelController.abort()
          }
          res.on?.('close', onClose)
          detachStreamClose = () => { res.off?.('close', onClose) }
          streamStarted = true
          res.writeHead(200, {
            'Content-Type': 'application/x-ndjson; charset=utf-8',
            'Cache-Control': 'no-store',
          })
          // Invoke res.write as a method (never extract-and-call unbound):
          // Node's ServerResponse.write requires its receiver.
          const writeEvent = (event: StudioRunEvent): void => {
            res.write?.(`${JSON.stringify(event)}\n`)
          }
          let result: StudioRunResult | undefined
          try {
            result = onlyNodeId !== undefined
              ? await runSingleNode(ctx, config, workflow, onlyNodeId, input, writeEvent, { signal: cancelController.signal })
              : await runWorkflow(ctx, config, workflow, input, writeEvent, { stopAtNodeId, signal: cancelController.signal, onPause })
          } catch (error) {
            if (!isPreview) {
              await recordRunQuietly(store, {
                appId: history.appId, appName: history.appName, input: recordInput,
                source: 'stream', startedAt, finishedAt: Date.now(), error: errorInfoOf(error),
              })
            }
            throw error
          }
          if (!isPreview && result.paused === undefined) {
            await recordRunQuietly(store, {
              appId: history.appId, appName: history.appName, input: recordInput,
              source: 'stream', startedAt, finishedAt: Date.now(), result,
            })
          }
          responseFinished = true
          detachStreamClose?.()
          res.end()
          return
        }
        if (endpoint === 'human-pending') {
          let appId = optionalAppId(args)
          if (appId === undefined) {
            try {
              appId = (await store.loadApp()).appId
            } catch {
              appId = 'default'
            }
          }
          const pending = await pauses.listByApp(appId)
          sendJson(res, 200, { ok: true, value: { appId, pauses: pending } })
          return
        }
        if (endpoint === 'human-cancel') {
          const pauseId = requiredStringArg(args, 'pauseId')
          const cancelled = await pauses.take(pauseId)
          if (!cancelled) {
            throw new StudioError('人工介入暂停不存在或已恢复', 'HUMAN_PAUSE_NOT_FOUND', 404)
          }
          sendJson(res, 200, { ok: true, value: { cancelled: true, pauseId } })
          return
        }
        if (endpoint === 'schedule-status') {
          const appId = optionalAppId(args)
          const plans = schedules ? await schedules.status(appId) : []
          sendJson(res, 200, { ok: true, value: { plans } })
          return
        }
        if (endpoint === 'integration-event') {
          const eventResult = await executeIntegrationEvent(ctx, config, store, args)
          sendJson(res, 200, { ok: true, value: eventResult })
          return
        }
        if (endpoint === 'human-resume') {
          const claim = await claimHumanResume(args)
          const { record, workflow, actionId, values } = claim
          const target = { appId: record.prompt.appId, appName: record.prompt.appName }
          const onPause = createHumanPauseCallback(pauses, target, workflow, record.input, record.source, record.startedAt)
          let result: StudioRunResult
          try {
            result = await runWorkflow(ctx, config, workflow, record.input, undefined, {
              resume: { checkpoint: record.checkpoint, actionId, values },
              onPause,
            })
          } catch (error) {
            await recordRunQuietly(store, {
              appId: target.appId,
              appName: target.appName,
              input: record.input,
              source: record.source,
              startedAt: record.startedAt,
              finishedAt: Date.now(),
              error: errorInfoOf(error),
            })
            throw error
          }
          if (result.paused === undefined) {
            await recordRunQuietly(store, {
              appId: target.appId,
              appName: target.appName,
              input: record.input,
              source: record.source,
              startedAt: record.startedAt,
              finishedAt: Date.now(),
              result,
            })
          }
          sendJson(res, 200, { ok: true, value: result })
          return
        }
        if (endpoint === 'human-resume-stream') {
          if (typeof res.write !== 'function') {
            sendJson(res, 500, { ok: false, error: { message: '流式响应不可用（res.write 缺失）', code: 'STREAM_UNAVAILABLE' } })
            return
          }
          const claim = await claimHumanResume(args)
          const { record, workflow, actionId, values } = claim
          const target = { appId: record.prompt.appId, appName: record.prompt.appName }
          const onPause = createHumanPauseCallback(pauses, target, workflow, record.input, record.source, record.startedAt)
          const cancelController = new AbortController()
          const onClose = (): void => {
            if (!responseFinished && res.writableEnded !== true) cancelController.abort()
          }
          res.on?.('close', onClose)
          detachStreamClose = () => { res.off?.('close', onClose) }
          streamStarted = true
          res.writeHead(200, {
            'Content-Type': 'application/x-ndjson; charset=utf-8',
            'Cache-Control': 'no-store',
          })
          const writeEvent = (event: StudioRunEvent): void => {
            res.write?.(`${JSON.stringify(event)}\n`)
          }
          let result: StudioRunResult
          try {
            result = await runWorkflow(ctx, config, workflow, record.input, writeEvent, {
              signal: cancelController.signal,
              onPause,
              resume: { checkpoint: record.checkpoint, actionId, values },
            })
          } catch (error) {
            await recordRunQuietly(store, {
              appId: target.appId,
              appName: target.appName,
              input: record.input,
              source: record.source,
              startedAt: record.startedAt,
              finishedAt: Date.now(),
              error: errorInfoOf(error),
            })
            throw error
          }
          if (result.paused === undefined) {
            await recordRunQuietly(store, {
              appId: target.appId,
              appName: target.appName,
              input: record.input,
              source: record.source,
              startedAt: record.startedAt,
              finishedAt: Date.now(),
              result,
            })
          }
          responseFinished = true
          detachStreamClose?.()
          res.end()
          return
        }
        if (endpoint === 'run-history') {
          const requestedId = optionalAppId(args)
          let appId = requestedId
          if (appId === undefined) {
            try {
              appId = (await store.loadApp()).appId
            } catch {
              appId = 'default'
            }
          }
          const limit = clampRunHistoryLimit(args.limit)
          if (args.clear === true) {
            await store.clearRuns(appId)
            sendJson(res, 200, { ok: true, value: { appId, runs: [], total: 0, limit } })
            return
          }
          const payload = await store.listRuns(appId, limit)
          sendJson(res, 200, { ok: true, value: { appId, runs: payload.runs, total: payload.total, limit: payload.limit } })
          return
        }
        if (endpoint === 'monitor') {
          // Aggregated run-monitor stats (P2): read-only across every app;
          // an invalid/missing limit falls back to 20 and clamps into 1..50.
          const stats = await store.monitorStats(clampRunHistoryLimit(args.limit))
          sendJson(res, 200, { ok: true, value: stats })
          return
        }
        if (endpoint === 'knowledge-list') {
          sendJson(res, 200, { ok: true, value: { bases: await knowledge.listBases() } })
          return
        }
        if (endpoint === 'knowledge-create') {
          const created = await knowledge.createBase({ name: args.name, description: args.description })
          sendJson(res, 200, { ok: true, value: created })
          return
        }
        if (endpoint === 'knowledge-get') {
          const id = requiredStringArg(args, 'id')
          sendJson(res, 200, { ok: true, value: { base: await knowledge.getBase(id) } })
          return
        }
        if (endpoint === 'knowledge-delete') {
          const id = requiredStringArg(args, 'id')
          sendJson(res, 200, { ok: true, value: await knowledge.deleteBase(id) })
          return
        }
        if (endpoint === 'knowledge-add-doc') {
          const kbId = requiredStringArg(args, 'kbId')
          if (typeof args.text !== 'string') throw new StudioError('缺少 args.text', 'INVALID_REQUEST', 400)
          const added = await knowledge.addDocument({
            kbId,
            title: typeof args.title === 'string' ? args.title : undefined,
            text: args.text,
          })
          sendJson(res, 200, { ok: true, value: added })
          return
        }
        if (endpoint === 'knowledge-delete-doc') {
          const kbId = requiredStringArg(args, 'kbId')
          const docId = requiredStringArg(args, 'docId')
          const removed = await knowledge.deleteDocument({ kbId, docId })
          sendJson(res, 200, { ok: true, value: removed })
          return
        }
        if (endpoint === 'knowledge-query') {
          const kbId = requiredStringArg(args, 'kbId')
          const query = requiredStringArg(args, 'query')
          const result = await knowledge.query({
            kbId,
            query,
            topK: args.topK,
            scoreThreshold: args.scoreThreshold,
          })
          sendJson(res, 200, { ok: true, value: { result } })
          return
        }
        if (endpoint === 'import-dsl') {
          if (args.dsl === undefined) throw new StudioError('缺少 args.dsl', 'INVALID_REQUEST', 400)
          try {
            const imported = importDifyDsl(args.dsl)
            sendJson(res, 200, { ok: true, value: imported })
          } catch (error) {
            if (error instanceof DifyDslError) throw new StudioError(error.message, error.code, 400)
            throw error
          }
          return
        }
        if (endpoint === 'export-dsl') {
          let workflow
          if (args.workflow !== undefined) {
            try {
              workflow = normalizeWorkflow(args.workflow)
            } catch (error) {
              if (error instanceof StudioValidationError) throw new StudioError(error.message, error.code, 400)
              throw error
            }
          } else {
            const loaded = await store.loadApp(optionalAppId(args))
            workflow = loaded.workflow
          }
          try {
            const exported = exportDifyDsl(workflow)
            let savedPath: string | undefined
            if (args.saveToFile === true) {
              const exportsDir = path.join(resolveDataDir(config), 'exports')
              await fs.mkdir(exportsDir, { recursive: true })
              const base = (workflow.app.name || 'workflow').replace(/[\\/:*?"<>|\s]+/g, '_').slice(0, 60) || 'workflow'
              const stamp = new Date().toISOString().replace(/[:.]/g, '-')
              savedPath = path.join(exportsDir, `${base}-${stamp}.dify.yml`)
              await fs.writeFile(savedPath, stringifyYaml(exported.dsl, { lineWidth: 0 }), 'utf8')
            }
            sendJson(res, 200, { ok: true, value: { ...exported, ...(savedPath ? { path: savedPath } : {}) } })
          } catch (error) {
            if (error instanceof DifyDslError) throw new StudioError(error.message, error.code, 400)
            throw error
          }
          return
        }
        if (endpoint === 'generate-schema') {
          const generated = await generateSchema(ctx, config, args)
          sendJson(res, 200, { ok: true, value: generated })
          return
        }
        throw new StudioError(`未知端点：${endpoint}`, 'UNKNOWN_ENDPOINT', 404)
      } catch (error) {
        let status = 500
        let code = 'INTERNAL_ERROR'
        let message = '内部错误'
        if (error instanceof StudioError) {
          status = error.status
          code = error.code
          message = error.message
        } else if (error instanceof StudioValidationError) {
          status = 400
          code = error.code
          message = error.message
        } else {
          message = error instanceof Error ? error.message : String(error)
        }
        if (streamStarted) {
          // The NDJSON headers are already on the wire: report in-band, never as JSON.
          responseFinished = true
          detachStreamClose?.()
          try {
            res.write?.(`${JSON.stringify({ type: 'run-error', at: Date.now(), error: { message, code } })}\n`)
            res.end()
          } catch {
            // The connection is already gone; nothing recoverable here.
          }
          return
        }
        sendJson(res, status, { ok: false, error: { message, code } })
      }
    },
  })
}
