import { StudioError } from './errors'
import { runWorkflow } from './engine'
import { createHumanPauseStore } from './human-pause-store'
import { createHumanPauseCallback } from './human-pause-service'
import type { ResolvedSavedApp, StudioHostConfig, StudioStore } from './storage'
import type {
  StudioNode,
  StudioNodeData,
  StudioRunResult,
} from '../shared/workflow'
import {
  webhookHeaderFieldName,
  type StudioWebhookBodyParam,
  type StudioWebhookBodyType,
  type StudioWebhookContentType,
  type StudioWebhookQueryType,
} from '../shared/webhook'

const RESERVED_FIELDS = new Set(['_webhook_raw', 'trigger_type', 'trigger_source', 'triggered_at'])

export interface WebhookDispatchInput {
  appId: string
  nodeId: string
  method: string
  headers: Record<string, string>
  query: Record<string, string>
  contentTypeHeader: string
  body: Buffer
}

export interface WebhookDispatchResponse {
  statusCode: number
  body: string
  headOnly: boolean
}

interface WebhookFileMeta {
  filename: string
  contentType: string
  size: number
  base64: string
}

interface ExtractedBody {
  body: Record<string, unknown>
  files: Record<string, WebhookFileMeta>
  textRaw?: string
  octetFile?: WebhookFileMeta | null
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function errorInfo(error: unknown): { message: string; code: string } {
  return {
    message: error instanceof Error ? error.message : String(error),
    code: typeof (error as { code?: unknown } | null)?.code === 'string'
      ? (error as { code: string }).code
      : 'WEBHOOK_RUN_FAILED',
  }
}

function invalid(message: string, code = 'WEBHOOK_REQUEST_INVALID'): never {
  throw new StudioError(message, code, 400)
}

function webhookErrorTitle(status: number): string {
  if (status === 400) return 'Bad Request'
  if (status === 403) return 'Forbidden'
  if (status === 404) return 'Not Found'
  if (status === 405) return 'Method Not Allowed'
  if (status === 413) return 'Payload Too Large'
  if (status === 500) return 'Internal server error'
  return 'Webhook error'
}

/** Dify-style `{error, message}` response for request/route failures. */
export function formatWebhookError(error: unknown, headOnly: boolean): WebhookDispatchResponse {
  const statusCode = error instanceof StudioError && typeof error.status === 'number'
    ? error.status
    : typeof (error as { status?: unknown } | null)?.status === 'number'
      ? (error as { status: number }).status
      : 500
  const message = error instanceof Error ? error.message : String(error)
  const code = typeof (error as { code?: unknown } | null)?.code === 'string'
    ? (error as { code: string }).code
    : 'WEBHOOK_INTERNAL_ERROR'
  return {
    statusCode,
    body: JSON.stringify({ error: webhookErrorTitle(statusCode), message, code }),
    headOnly,
  }
}

function requestMediaType(raw: string): string {
  const trimmed = raw.trim().toLowerCase()
  if (trimmed === '') return 'application/json'
  return trimmed.split(';')[0].trim()
}

function headerValue(headers: Record<string, string>, name: string): string | undefined {
  return headers[name.toLowerCase()]
}

function headerParameter(header: string, name: string): string | undefined {
  const match = header.match(new RegExp(`(?:^|;)\\s*${name}=(?:"([^"]*)"|([^;]*))`, 'i'))
  if (!match) return undefined
  return (match[1] ?? match[2] ?? '').trim()
}

function decodePartText(buffer: Buffer): string {
  return buffer.toString('utf8')
}

/**
 * Small multipart/form-data parser for the local webhook endpoint. Text fields
 * become strings; file parts become `{filename, contentType, size, base64}`
 * metadata. It intentionally does not write uploaded files to disk.
 */
function parseMultipart(buffer: Buffer, contentTypeHeader: string): ExtractedBody {
  const boundary = headerParameter(contentTypeHeader, 'boundary')
  if (!boundary) invalid('Invalid multipart/form-data body: missing boundary')
  const raw = buffer.toString('latin1')
  const parts = raw.split(`--${boundary}`)
  const body: Record<string, unknown> = {}
  const files: Record<string, WebhookFileMeta> = {}
  let sawPart = false
  for (const part of parts.slice(1)) {
    if (part.startsWith('--')) break
    let text = part
    if (text.startsWith('\r\n')) text = text.slice(2)
    else if (text.startsWith('\n')) text = text.slice(1)
    const headerEnd = text.indexOf('\r\n\r\n') >= 0 ? text.indexOf('\r\n\r\n') : text.indexOf('\n\n')
    if (headerEnd < 0) continue
    sawPart = true
    const headerBlock = text.slice(0, headerEnd)
    const separatorLength = text.startsWith('\r\n\r\n', headerEnd) ? 4 : 2
    let value = text.slice(headerEnd + separatorLength)
    if (value.endsWith('\r\n')) value = value.slice(0, -2)
    else if (value.endsWith('\n')) value = value.slice(0, -1)
    const partHeaders = new Map<string, string>()
    for (const line of headerBlock.split(/\r?\n/)) {
      const colon = line.indexOf(':')
      if (colon > 0) partHeaders.set(line.slice(0, colon).trim().toLowerCase(), line.slice(colon + 1).trim())
    }
    const disposition = partHeaders.get('content-disposition') ?? ''
    const nameMatch = disposition.match(/(?:^|;)\s*name="([^"]*)"/i)
    if (!nameMatch) continue
    const name = nameMatch[1]
    if (name === '' || RESERVED_FIELDS.has(name)) continue
    const filenameMatch = disposition.match(/(?:^|;)\s*filename="([^"]*)"/i)
    if (filenameMatch && filenameMatch[1] !== '') {
      if (Object.prototype.hasOwnProperty.call(files, name)) continue
      const bytes = Buffer.from(value, 'latin1')
      files[name] = {
        filename: filenameMatch[1],
        contentType: partHeaders.get('content-type') ?? 'application/octet-stream',
        size: bytes.length,
        base64: bytes.toString('base64'),
      }
    } else {
      if (Object.prototype.hasOwnProperty.call(body, name)) continue
      body[name] = decodePartText(Buffer.from(value, 'latin1'))
    }
  }
  if (!sawPart) invalid('Invalid multipart/form-data body')
  return { body, files }
}

function firstValues(params: URLSearchParams): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [name, value] of params) {
    if (!Object.prototype.hasOwnProperty.call(out, name)) out[name] = value
  }
  return out
}

function extractBody(contentType: StudioWebhookContentType, input: WebhookDispatchInput): ExtractedBody {
  if (contentType === 'application/json') {
    const text = input.body.toString('utf8')
    if (text.trim() === '') return { body: {}, files: {} }
    let parsed: unknown
    try {
      parsed = JSON.parse(text)
    } catch (error) {
      invalid(`Invalid JSON body: ${error instanceof Error ? error.message : String(error)}`)
    }
    if (!isRecord(parsed)) invalid('Invalid JSON body: expected a JSON object')
    return { body: parsed, files: {} }
  }
  if (contentType === 'application/x-www-form-urlencoded') {
    return { body: firstValues(new URLSearchParams(input.body.toString('utf8'))), files: {} }
  }
  if (contentType === 'text/plain') {
    const text = input.body.toString('utf8')
    return { body: { raw: text }, files: {}, textRaw: text }
  }
  if (contentType === 'application/octet-stream') {
    if (input.body.length === 0) return { body: { raw: null }, files: {}, octetFile: null }
    const filename = headerValue(input.headers, 'x-filename')
      ?? (() => {
        const disposition = headerValue(input.headers, 'content-disposition')
        return disposition ? disposition.match(/filename="([^"]*)"/i)?.[1] : undefined
      })()
      ?? ''
    const file: WebhookFileMeta = {
      filename,
      contentType: 'application/octet-stream',
      size: input.body.length,
      base64: input.body.toString('base64'),
    }
    return { body: { raw: file }, files: {}, octetFile: file }
  }
  return parseMultipart(input.body, input.contentTypeHeader)
}

function formTypeLabel(type: StudioWebhookBodyType | StudioWebhookQueryType): string {
  return type
}

function coerceFormValue(name: string, value: string, type: StudioWebhookBodyType | StudioWebhookQueryType): unknown {
  if (type === 'string') return value
  if (type === 'number') {
    if (value.trim() === '') invalid(`Parameter '${name}' validation failed: Cannot convert '${value}' to number`)
    const number = Number(value)
    if (!Number.isFinite(number)) invalid(`Parameter '${name}' validation failed: Cannot convert '${value}' to number`)
    return number
  }
  if (type === 'boolean') {
    const lower = value.toLowerCase()
    if (lower === 'true' || lower === '1' || lower === 'yes') return true
    if (lower === 'false' || lower === '0' || lower === 'no') return false
    invalid(`Parameter '${name}' validation failed: Cannot convert '${value}' to boolean`)
  }
  invalid(`Parameter '${name}' validation failed: Unsupported type '${formTypeLabel(type)}' for form data`)
}

function matchesJsonType(value: unknown, type: StudioWebhookBodyType): boolean {
  if (type === 'string') return typeof value === 'string'
  if (type === 'number') return typeof value === 'number' && Number.isFinite(value)
  if (type === 'boolean') return typeof value === 'boolean'
  if (type === 'object') return isRecord(value)
  if (type === 'array[string]') return Array.isArray(value) && value.every((item) => typeof item === 'string')
  if (type === 'array[number]') {
    return Array.isArray(value) && value.every((item) => typeof item === 'number' && Number.isFinite(item))
  }
  if (type === 'array[boolean]') return Array.isArray(value) && value.every((item) => typeof item === 'boolean')
  if (type === 'array[object]') return Array.isArray(value) && value.every((item) => isRecord(item))
  return false
}

function validateJsonBodyValue(name: string, value: unknown, type: StudioWebhookBodyType): unknown {
  if (type === 'file') invalid(`Webhook 文件参数「${name}」仅支持 multipart/form-data 或 application/octet-stream`, 'WEBHOOK_UNSUPPORTED')
  if (!matchesJsonType(value, type)) {
    invalid(`Parameter '${name}' validation failed: Expected ${type}`)
  }
  return value
}

function serializeField(value: unknown): string {
  if (typeof value === 'string') return value
  if (value === undefined || value === null) return ''
  return JSON.stringify(value)
}

function outputBodyField(
  config: StudioWebhookBodyParam,
  contentType: StudioWebhookContentType,
  extracted: ExtractedBody,
  processedBody: Record<string, unknown>,
  processedFiles: Record<string, WebhookFileMeta>,
): string {
  if (contentType === 'text/plain') return serializeField(extracted.textRaw ?? '')
  if (contentType === 'application/octet-stream') return serializeField(extracted.octetFile ?? null)
  if (contentType === 'multipart/form-data' && config.type === 'file') return serializeField(processedFiles[config.name])
  return serializeField(processedBody[config.name])
}

function processWebhookRequest(
  nodeData: StudioNodeData,
  input: WebhookDispatchInput,
): { fields: Record<string, string>; raw: Record<string, unknown> } {
  const method = input.method.toUpperCase()
  const configuredMethod = nodeData.webhookMethod ?? 'POST'
  if (method !== configuredMethod) {
    invalid(`HTTP method mismatch. Expected ${configuredMethod}, got ${method}`, 'WEBHOOK_METHOD_MISMATCH')
  }
  const requestType = requestMediaType(input.contentTypeHeader)
  const contentType = nodeData.webhookContentType ?? 'application/json'
  if (requestType !== contentType) {
    invalid(
      `Content-type mismatch. Expected ${contentType}, got ${requestType}`,
      'WEBHOOK_CONTENT_TYPE_MISMATCH',
    )
  }

  const extracted = extractBody(contentType, input)
  const headers = input.headers
  const query: Record<string, unknown> = { ...input.query }
  const body: Record<string, unknown> = { ...extracted.body }
  const files: Record<string, WebhookFileMeta> = { ...extracted.files }
  const bodyParams = nodeData.webhookBody ?? []

  // Dify matches header names case-insensitively and accepts "-" / "_" variants.
  const headerLookup = (name: string): string | undefined => {
    const lower = name.toLowerCase()
    for (const key of [lower, lower.replace(/-/g, '_'), lower.replace(/_/g, '-')]) {
      const found = headerValue(headers, key)
      if (found !== undefined) return found
    }
    return undefined
  }
  for (const header of nodeData.webhookHeaders ?? []) {
    const value = headerLookup(header.name)
    if (header.required && value === undefined) {
      invalid(`Required header missing: ${header.name}`)
    }
  }
  for (const param of nodeData.webhookParams ?? []) {
    const value = query[param.name]
    if (value === undefined) {
      if (param.required) invalid(`Required parameter missing: ${param.name}`)
      continue
    }
    query[param.name] = coerceFormValue(param.name, String(value), param.type)
  }

  let processedBody = body
  let processedFiles = files
  if (contentType === 'text/plain') {
    const raw = extracted.textRaw ?? ''
    if (bodyParams.some((param) => param.required) && raw === '') {
      invalid('Required body content missing for text/plain request')
    }
    processedBody = { raw }
  } else if (contentType === 'application/octet-stream') {
    if (bodyParams.some((param) => param.required) && input.body.length === 0) {
      invalid('Required body content missing for application/octet-stream request')
    }
    processedBody = { raw: extracted.octetFile ?? null }
  } else {
    for (const param of bodyParams) {
      if (param.type === 'file') {
        if (contentType !== 'multipart/form-data') {
          invalid(
            `Webhook 文件参数「${param.name}」仅支持 multipart/form-data 或 application/octet-stream`,
            'WEBHOOK_UNSUPPORTED',
          )
        }
        if (param.required && files[param.name] === undefined) {
          invalid(`Required body parameter missing: ${param.name}`)
        }
        continue
      }
      const value = body[param.name]
      if (value === undefined) {
        if (param.required) invalid(`Required body parameter missing: ${param.name}`)
        continue
      }
      if (contentType === 'application/json') {
        processedBody[param.name] = validateJsonBodyValue(param.name, value, param.type)
      } else {
        processedBody[param.name] = coerceFormValue(param.name, String(value), param.type)
      }
    }
  }

  const fields: Record<string, string> = {}
  for (const header of nodeData.webhookHeaders ?? []) {
    fields[webhookHeaderFieldName(header.name)] = headerLookup(header.name) ?? ''
  }
  for (const param of nodeData.webhookParams ?? []) fields[param.name] = serializeField(query[param.name])
  for (const param of bodyParams) {
    fields[param.name] = outputBodyField(param, contentType, extracted, processedBody, processedFiles)
  }
  const raw = {
    method,
    headers,
    query_params: query,
    body: processedBody,
    files: contentType === 'multipart/form-data' ? processedFiles : {},
  }
  fields._webhook_raw = JSON.stringify(raw)
  return { fields, raw }
}

function responseBodyOf(nodeData: StudioNodeData): { statusCode: number; body: string } {
  const statusCode = nodeData.webhookStatusCode ?? 200
  const responseBody = nodeData.webhookResponseBody ?? ''
  let payload: unknown
  if (responseBody) {
    if (responseBody.trim().startsWith('{') || responseBody.trim().startsWith('[')) {
      try {
        payload = JSON.parse(responseBody)
      } catch {
        payload = { message: responseBody }
      }
    } else {
      payload = { message: responseBody }
    }
  } else {
    payload = { status: 'success', message: 'Webhook processed successfully' }
  }
  return { statusCode, body: JSON.stringify(payload) }
}

function scheduleWebhookRun(
  ctx: { get(name: string): unknown; logger?: { warn?(message: string): void } },
  config: StudioHostConfig,
  store: StudioStore,
  resolved: ResolvedSavedApp,
  nodeId: string,
  fields: Record<string, string>,
  startedAt: number,
): Promise<void> {
  const input = JSON.stringify(fields)
  const pauses = createHumanPauseStore(store.dataDir)
  const onPause = createHumanPauseCallback(
    pauses,
    { appId: resolved.appId, appName: resolved.appName },
    resolved.workflow,
    input,
    'webhook',
    startedAt,
  )
  return (async () => {
    let result: StudioRunResult
    try {
      result = await runWorkflow(ctx, config, resolved.workflow, input, undefined, {
        startNodeId: nodeId,
        trigger: {
          nodeId,
          type: 'webhook',
          source: 'webhook',
          firedAt: new Date(startedAt).toISOString(),
          payload: fields,
        },
        onPause,
      })
    } catch (error) {
      try {
        await store.recordRun({
          appId: resolved.appId,
          appName: resolved.appName,
          input,
          source: 'webhook',
          startedAt,
          finishedAt: Date.now(),
          error: errorInfo(error),
        })
      } catch {
        // History is advisory.
      }
      ctx.logger?.warn?.(`[workflow-canvas] Webhook 运行失败（${resolved.appId}/${nodeId}）：${errorInfo(error).message}`)
      return
    }
    if (result.paused !== undefined) return
    try {
      await store.recordRun({
        appId: resolved.appId,
        appName: resolved.appName,
        input,
        source: 'webhook',
        startedAt,
        finishedAt: Date.now(),
        result,
      })
    } catch {
      // History is advisory.
    }
  })()
}

/**
 * Validate one local Webhook request against a saved trigger node, start (or
 * await, when async mode is off) the workflow, and return the configured
 * Dify-style response. Request errors are Dify-style `{error, message}` JSON.
 */
export async function dispatchWebhookRequest(
  ctx: { get(name: string): unknown; logger?: { warn?(message: string): void } },
  config: StudioHostConfig,
  store: StudioStore,
  input: WebhookDispatchInput,
): Promise<WebhookDispatchResponse> {
  const headOnly = input.method.toUpperCase() === 'HEAD'
  try {
    const nodeId = input.nodeId.trim()
    if (nodeId === '') throw new StudioError('缺少 Webhook 节点 id', 'WEBHOOK_NOT_FOUND', 404)
    let resolved: ResolvedSavedApp
    try {
      resolved = await store.resolveSavedApp(input.appId)
    } catch (error) {
      if (error instanceof StudioError) throw error
      throw new StudioError(error instanceof Error ? error.message : String(error), 'WEBHOOK_NOT_FOUND', 404)
    }
    const node = resolved.workflow.workflow.graph.nodes.find(
      (item: StudioNode) => item.id === nodeId && item.type === 'trigger-webhook',
    )
    if (!node) throw new StudioError(`Webhook 目标不存在：${input.appId}/${nodeId}`, 'WEBHOOK_NOT_FOUND', 404)
    const { fields } = processWebhookRequest(node.data, input)
    const response = responseBodyOf(node.data)
    const startedAt = Date.now()
    const run = scheduleWebhookRun(ctx, config, store, resolved, node.id, fields, startedAt)
    if (node.data.webhookAsyncMode === false) await run
    else void run
    return { ...response, headOnly }
  } catch (error) {
    return formatWebhookError(error, headOnly)
  }
}
