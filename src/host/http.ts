import { StudioError } from './errors'
import { runWorkflow } from './engine'
import { modelSummary } from './llm'
import type { StudioHostConfig, StudioStore } from './storage'
import { normalizeWorkflow, StudioValidationError } from '../shared/workflow'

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
  end(body?: string): unknown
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

function sendJson(res: StudioResponse, status: number, payload: unknown): void {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  res.end(body)
}

function webServerOf(ctx: { get(name: string): unknown }): WebServerLike | null {
  const service = ctx.get('webServer')
  if (service === null || typeof service !== 'object') return null
  return typeof (service as WebServerLike).register === 'function' ? (service as WebServerLike) : null
}

/**
 * Register the plugin's local HTTP endpoints under /dify-studio:
 *   POST /dify-studio/bootstrap  -> { workflow, savedAt, isDefault, warning?, model, models }
 *   POST /dify-studio/save       -> { savedAt }            body { args: { workflow } }
 *   POST /dify-studio/run        -> StudioRunResult       body { args: { workflow?, input? } }
 */
export function registerStudioRoutes(
  ctx: { get(name: string): unknown; logger?: { warn?(message: string): void } },
  config: StudioHostConfig,
  store: StudioStore,
): () => void {
  const webServer = webServerOf(ctx)
  if (!webServer) {
    ctx.logger?.warn?.('[dify-studio] webServer 服务不可用，本地 API 未挂载')
    return () => {}
  }
  return webServer.register({
    kind: 'prefix',
    path: '/dify-studio',
    async handler(rawReq, rawRes) {
      const req = rawReq as StudioRequest
      const res = rawRes as StudioResponse
      try {
        if (req.method !== 'POST') {
          sendJson(res, 405, { ok: false, error: { message: '仅支持 POST', code: 'METHOD_NOT_ALLOWED' } })
          return
        }
        const trust = requestTrusted(req.headers)
        if (!trust.ok) throw new StudioError(trust.reason, 'CROSS_SITE_REJECTED', 403)
        const url = new URL(String(req.url ?? '/'), 'http://localhost')
        const segments = url.pathname.split('/').filter(Boolean)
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
          const loaded = await store.load()
          const summary = await modelSummary(ctx, config)
          sendJson(res, 200, {
            ok: true,
            value: { ...loaded, model: summary.selection, models: summary.models },
          })
          return
        }
        if (endpoint === 'save') {
          if (args.workflow === undefined) throw new StudioError('缺少 args.workflow', 'INVALID_REQUEST', 400)
          const saved = await store.save(args.workflow)
          sendJson(res, 200, { ok: true, value: saved })
          return
        }
        if (endpoint === 'run') {
          let workflow
          if (args.workflow !== undefined) {
            try {
              workflow = normalizeWorkflow(args.workflow)
            } catch (error) {
              if (error instanceof StudioValidationError) throw new StudioError(error.message, error.code, 400)
              throw error
            }
          } else {
            const loaded = await store.load()
            workflow = loaded.workflow
          }
          const input = typeof args.input === 'string' ? args.input : undefined
          const result = await runWorkflow(ctx, config, workflow, input)
          sendJson(res, 200, { ok: true, value: result })
          return
        }
        throw new StudioError(`未知端点：${endpoint}`, 'UNKNOWN_ENDPOINT', 404)
      } catch (error) {
        const status = error instanceof StudioError ? error.status : 500
        const code = error instanceof StudioError ? error.code : 'INTERNAL_ERROR'
        const message = error instanceof Error ? error.message : String(error)
        sendJson(res, status, { ok: false, error: { message, code } })
      }
    },
  })
}
