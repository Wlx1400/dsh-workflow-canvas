import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'

import { StudioError } from './errors'
import { resolveTemplate, type TemplateContext } from './template'
import type { StudioHostConfig } from './storage'
import { HTTP_METHODS, type HttpMethod, type VariableAssignment } from '../shared/workflow'

/**
 * HTTP node execution with a conservative SSRF boundary:
 *  - only http/https URLs; userinfo is rejected;
 *  - every resolved address must be public (loopback, private, link-local,
 *    CGNAT, multicast, reserved and documentation ranges are blocked);
 *  - redirects are not followed (a 3xx result is returned to the workflow);
 *  - hop-by-hop headers and Host/content-length are dropped.
 * DNS rebinding between the check and fetch is a residual risk; this is a
 * workflow convenience node, not a hardened egress proxy.
 */

export interface HttpNodeOptions {
  method: string
  url: string
  headers: VariableAssignment[]
  body: string
  timeoutMs?: number
  input: string
  variables: Record<string, string>
  outputs: Record<string, Record<string, string>>
  config: StudioHostConfig
  /** External cancellation (workflow/run cancel); aborts the fetch immediately. */
  signal?: AbortSignal
}

export interface HttpNodeResult {
  text: string
  fields: Record<string, string>
}

const MAX_RESPONSE_CHARS = 200_000
const DEFAULT_HTTP_TIMEOUT_MS = 30_000
const MAX_HTTP_TIMEOUT_MS = 120_000
const FORBIDDEN_HEADERS = new Set([
  'host', 'content-length', 'connection', 'transfer-encoding', 'upgrade', 'keep-alive',
  'proxy-authenticate', 'proxy-authorization', 'proxy-connection', 'te', 'trailer',
])
const HEADER_NAME = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/

function isPrivateV4(ip: string): boolean {
  const parts = ip.split('.').map((part) => Number(part))
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return true
  const [a, b, c] = parts
  if (a === 0 || a === 10 || a === 127) return true
  if (a === 100 && b >= 64 && b <= 127) return true // CGNAT 100.64.0.0/10
  if (a === 169 && b === 254) return true // link-local
  if (a === 172 && b >= 16 && b <= 31) return true // 172.16.0.0/12
  if (a === 192 && b === 168) return true // 192.168.0.0/16
  if (a === 192 && b === 0 && c === 0) return true // 192.0.0.0/24
  if (a === 192 && b === 0 && c === 2) return true // TEST-NET-1
  if (a === 198 && (b === 18 || b === 19)) return true // benchmarking
  if (a === 198 && b === 51 && c === 100) return true // TEST-NET-2
  if (a === 203 && b === 0 && c === 113) return true // TEST-NET-3
  if (a >= 224) return true // multicast + reserved
  return false
}

export function isPrivateAddress(ip: string): boolean {
  const family = isIP(ip)
  if (family === 4) return isPrivateV4(ip)
  if (family !== 6) return true
  const lower = ip.toLowerCase()
  if (lower === '::' || lower === '::1') return true
  if (lower.startsWith('::ffff:')) {
    const rest = lower.slice(7)
    if (isIP(rest) === 4) return isPrivateV4(rest)
    // Node may report IPv4-mapped addresses in hex (e.g. ::ffff:7f00:1).
    const groups = lower.split(':')
    const lastTwo = groups.slice(-2)
    if (lastTwo.length === 2 && /^[0-9a-f]{1,4}$/.test(lastTwo[0]) && /^[0-9a-f]{1,4}$/.test(lastTwo[1])) {
      const hi = parseInt(lastTwo[0], 16)
      const lo = parseInt(lastTwo[1], 16)
      return isPrivateV4(`${hi >> 8}.${hi & 255}.${lo >> 8}.${lo & 255}`)
    }
    return true
  }
  const groups = lower.split(':')
  const first = parseInt(groups[0] || '0', 16)
  if (Number.isNaN(first)) return true
  if ((first & 0xfe00) === 0xfc00) return true // fc00::/7 unique local
  if ((first & 0xffc0) === 0xfe80) return true // fe80::/10 link-local
  if ((first & 0xff00) === 0xff00) return true // multicast
  if (lower.startsWith('2001:db8:')) return true // documentation
  if (lower.startsWith('64:ff9b:')) return true // NAT64 well-known prefix
  if (lower.startsWith('100::')) return true // discard-only
  return false
}

/** Validate a URL and ensure every resolved address is public. Returns the parsed URL. */
export async function assertPublicUrl(rawUrl: string): Promise<URL> {
  let url: URL
  try {
    url = new URL(rawUrl)
  } catch {
    throw new StudioError(`HTTP URL 不合法：${rawUrl}`, 'HTTP_INVALID_URL', 400)
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new StudioError(`HTTP 节点仅支持 http/https：${url.protocol}`, 'HTTP_INVALID_URL', 400)
  }
  if (url.username !== '' || url.password !== '') {
    throw new StudioError('HTTP URL 不允许包含用户名/密码，请改用 Authorization Header', 'HTTP_INVALID_URL', 400)
  }
  const host = url.hostname.replace(/^\[|\]$/g, '')
  if (host === '') throw new StudioError('HTTP URL 缺少主机名', 'HTTP_INVALID_URL', 400)
  const lowerHost = host.toLowerCase()
  if (lowerHost === 'localhost' || lowerHost.endsWith('.localhost') || lowerHost.endsWith('.local') || lowerHost.endsWith('.internal')) {
    throw new StudioError(`HTTP 节点禁止访问本机/内网地址：${host}`, 'HTTP_BLOCKED_PRIVATE_NETWORK', 400)
  }
  let addresses: string[]
  if (isIP(host) !== 0) {
    addresses = [host]
  } else {
    try {
      const resolved = await lookup(host, { all: true, verbatim: true })
      addresses = resolved.map((entry) => entry.address)
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      throw new StudioError(`HTTP DNS 解析失败：${host}（${message}）`, 'HTTP_DNS_FAILED', 502)
    }
  }
  if (addresses.length === 0) throw new StudioError(`HTTP DNS 未返回地址：${host}`, 'HTTP_DNS_FAILED', 502)
  for (const address of addresses) {
    if (isPrivateAddress(address)) {
      throw new StudioError(`HTTP 节点禁止访问本机/内网地址：${host} (${address})`, 'HTTP_BLOCKED_PRIVATE_NETWORK', 400)
    }
  }
  return url
}

function clampHttpTimeout(value: unknown, configValue: unknown): number {
  const raw = typeof value === 'number' && Number.isFinite(value) ? value : configValue
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return DEFAULT_HTTP_TIMEOUT_MS
  return Math.min(MAX_HTTP_TIMEOUT_MS, Math.max(1000, Math.floor(raw)))
}

function headerText(headers: VariableAssignment[], context: TemplateContext): Record<string, string> {
  const out: Record<string, string> = {}
  let total = 0
  for (const header of headers) {
    const name = (header.name ?? '').trim()
    if (!name) continue
    if (!HEADER_NAME.test(name)) throw new StudioError(`HTTP Header 名不合法：${name}`, 'HTTP_INVALID_HEADER', 400)
    if (FORBIDDEN_HEADERS.has(name.toLowerCase())) continue
    const value = resolveTemplate(header.value ?? '', context)
    total += name.length + value.length
    if (total > 32_000) throw new StudioError('HTTP Header 总长度过大', 'HTTP_INVALID_HEADER', 400)
    out[name] = value
  }
  return out
}

export async function executeHttp(options: HttpNodeOptions): Promise<HttpNodeResult> {
  if (options.signal?.aborted) throw new StudioError('HTTP 请求已取消', 'HTTP_CANCELLED', 499)
  const context: TemplateContext = { input: options.input, variables: options.variables, outputs: options.outputs }
  const renderedUrl = resolveTemplate(options.url ?? '', context).trim()
  if (renderedUrl === '') throw new StudioError('HTTP 节点缺少 URL', 'HTTP_INVALID_URL', 400)
  const methodRaw = String(options.method ?? 'GET').toUpperCase()
  if (!(HTTP_METHODS as readonly string[]).includes(methodRaw)) {
    throw new StudioError(`不支持的 HTTP 方法：${methodRaw}`, 'HTTP_INVALID_METHOD', 400)
  }
  const method = methodRaw as HttpMethod
  const url = await assertPublicUrl(renderedUrl)

  const headers = headerText(Array.isArray(options.headers) ? options.headers : [], context)
  const hasHeader = (name: string): boolean => Object.keys(headers).some((key) => key.toLowerCase() === name.toLowerCase())
  let body: string | undefined
  if (method !== 'GET' && method !== 'HEAD') {
    body = resolveTemplate(options.body ?? '', context)
    if (body.trim() === '') body = undefined
    if (body !== undefined && !hasHeader('content-type')) {
      headers['Content-Type'] = body.trim().startsWith('{') || body.trim().startsWith('[')
        ? 'application/json'
        : 'text/plain; charset=utf-8'
    }
  }

  const timeoutMs = clampHttpTimeout(options.timeoutMs, options.config.httpTimeoutMs)
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  // Merge the external cancellation signal with the timeout controller: an
  // external abort stops the request immediately and is reported as
  // HTTP_CANCELLED (499), while the timeout alone stays HTTP_TIMEOUT (504).
  const externalSignal = options.signal
  const onExternalAbort = (): void => { controller.abort() }
  if (externalSignal) {
    if (externalSignal.aborted) controller.abort()
    else externalSignal.addEventListener('abort', onExternalAbort, { once: true })
  }
  let response: Response
  try {
    response = await fetch(url, {
      method,
      headers,
      ...(body !== undefined ? { body } : {}),
      redirect: 'manual',
      signal: controller.signal,
    })
  } catch (error) {
    if (externalSignal?.aborted) throw new StudioError('HTTP 请求已取消', 'HTTP_CANCELLED', 499)
    if (controller.signal.aborted) throw new StudioError('HTTP 请求超时', 'HTTP_TIMEOUT', 504)
    const cause = (error as { cause?: { message?: string } } | null)?.cause
    const message = cause?.message || (error instanceof Error ? error.message : String(error))
    throw new StudioError(`HTTP 请求失败：${message}`, 'HTTP_REQUEST_FAILED', 502)
  } finally {
    clearTimeout(timer)
    externalSignal?.removeEventListener('abort', onExternalAbort)
  }

  let text = ''
  try {
    text = await response.text()
  } catch {
    // A 204/304 or an empty body is fine; return what we have.
    text = ''
  }
  // The body read shares the fetch signal: an external cancel during the read
  // must surface as HTTP_CANCELLED even though the read error was swallowed.
  if (externalSignal?.aborted) throw new StudioError('HTTP 请求已取消', 'HTTP_CANCELLED', 499)
  const truncated = text.length > MAX_RESPONSE_CHARS
  if (truncated) text = text.slice(0, MAX_RESPONSE_CHARS)
  const fields: Record<string, string> = {
    status: String(response.status),
    ok: String(response.ok),
  }
  const contentType = response.headers.get('content-type')
  if (contentType) fields.contentType = contentType
  const location = response.headers.get('location')
  if (location) fields.location = location
  if (truncated) fields.truncated = 'true'
  return { text, fields }
}
