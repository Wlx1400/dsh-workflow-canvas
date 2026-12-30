import { promises as fs } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import { StudioError } from './errors'
import { resolveDataDir, type StudioHostConfig } from './storage'

/**
 * Code node execution.
 *
 * Security posture: user code always runs as a child process confined through
 * the DSH sandbox service (read-only policy), spawned via the DSH subprocess
 * service. If no sandbox/subprocess is available, the node fails closed; it
 * never silently runs unconfined. Network access is NOT blocked by the DSH
 * file sandbox; use the HTTP node for controlled network requests.
 *
 * Contract:
 *   inputs = { input: <upstream text>, vars: {...}, nodes: { <id>: {...} } }
 *   python:     def main(inputs): return {...}     (also may return a string)
 *   javascript: function main(inputs) { return {...} }  (async allowed)
 * The returned object's string keys become node output fields; `text`
 * (or `output` / `result` when a string) becomes the primary output.
 */

export interface CodeNodeOptions {
  ctx: { get(name: string): unknown }
  config: StudioHostConfig
  code: string
  language: 'python' | 'javascript'
  input: string
  variables: Record<string, string>
  outputs: Record<string, Record<string, string>>
  /** External cancellation (workflow/run cancel); aborts the confined subprocess. */
  signal?: AbortSignal
}

export interface CodeNodeResult {
  text: string
  fields: Record<string, string>
}

const RESULT_MARKER = '\n__WORKFLOW_CANVAS_RESULT__'
const MAX_STDOUT_BYTES = 2 * 1024 * 1024
const MAX_STDERR_BYTES = 512 * 1024
const MAX_CODE_TIMEOUT_MS = 60_000
const DEFAULT_CODE_TIMEOUT_MS = 15_000

interface SandboxLike {
  confine(argv: readonly string[], policy: { mode: 'read-only'; workspaceRoot: string }, signal?: AbortSignal): Promise<{ argv: string[] }>
}

interface SubprocessLike {
  spawn(spec: {
    argv: readonly string[]
    cwd: string
    stdio: { stdin: { data: string } | 'ignore'; stdout: { maxBytes: number; spill?: { maxBytes: number } }; stderr: { maxBytes: number; spill?: { maxBytes: number } } }
    graceMs: number
    signal?: AbortSignal
    env?: NodeJS.ProcessEnv
  }): {
    done: Promise<{ exitCode: number | null; signal: NodeJS.Signals | null }>
    collected?: { stdout?: { readFrom(offset: number): { text: string } }; stderr?: { readFrom(offset: number): { text: string } } }
    terminate?(): void
    waitForExit?(signal?: AbortSignal): Promise<boolean>
  }
}

function objectService<T>(value: unknown): T | undefined {
  return value !== null && typeof value === 'object' ? (value as T) : undefined
}

function clampTimeout(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback
  return Math.min(MAX_CODE_TIMEOUT_MS, Math.max(1000, Math.floor(value)))
}

async function exists(file: string): Promise<boolean> {
  try {
    await fs.access(file)
    return true
  } catch {
    return false
  }
}

async function runtimeCandidates(): Promise<{ python: string[]; node: string[] }> {
  const home = os.homedir()
  const dshHome = process.env.DSH_HOME || path.join(home, '.dsh')
  const runtimesRoot = path.join(dshHome, 'dsh-runtimes')
  const python: string[] = []
  const node: string[] = []
  try {
    for (const runtime of await fs.readdir(runtimesRoot)) {
      const deps = path.join(runtimesRoot, runtime, 'dependencies')
      if (process.platform === 'win32') {
        python.push(path.join(deps, 'python', 'python.exe'))
        node.push(path.join(deps, 'node', 'bin', 'node.exe'))
      } else {
        python.push(path.join(deps, 'python', 'bin', 'python3'), path.join(deps, 'python', 'bin', 'python'))
        node.push(path.join(deps, 'node', 'bin', 'node'))
      }
    }
  } catch {
    // dsh-runtimes may be absent on other installations; bare names are tried next.
  }
  return { python, node }
}

export async function resolveRuntime(
  ctx: { get(name: string): unknown },
  kind: 'python' | 'javascript',
  config: StudioHostConfig,
): Promise<{ executable: string; env: Record<string, string> }> {
  const subprocess = objectService<{ resolveExecutable?(command: string): Promise<string> }>(ctx.get('subprocess'))
  const candidates: string[] = []
  if (kind === 'python') {
    if (config.pythonPath) candidates.push(config.pythonPath)
    if (process.env.WORKFLOW_CANVAS_PYTHON) candidates.push(process.env.WORKFLOW_CANVAS_PYTHON)
    candidates.push(...(await runtimeCandidates()).python)
  } else {
    if (config.nodePath) candidates.push(config.nodePath)
    if (process.env.WORKFLOW_CANVAS_NODE) candidates.push(process.env.WORKFLOW_CANVAS_NODE)
    candidates.push(...(await runtimeCandidates()).node)
  }
  for (const candidate of candidates) {
    if (candidate && await exists(candidate)) return { executable: path.resolve(candidate), env: {} }
  }
  const bareNames = kind === 'python'
    ? (process.platform === 'win32' ? ['python', 'python3'] : ['python3', 'python'])
    : ['node']
  for (const name of bareNames) {
    try {
      const resolved = await subprocess?.resolveExecutable?.(name)
      if (resolved) return { executable: resolved, env: {} }
    } catch {
      // try the next name
    }
  }
  if (kind === 'javascript' && process.versions.electron && process.execPath) {
    // Electron can act as Node for a child process when this flag is set.
    return { executable: process.execPath, env: { ELECTRON_RUN_AS_NODE: '1' } }
  }
  throw new StudioError(
    kind === 'python'
      ? '未找到可用的 Python 运行时（可配置 pythonPath，或使用 DSH 自带 runtime）'
      : '未找到可用的 Node.js 运行时（可配置 nodePath）',
    'CODE_RUNTIME_UNAVAILABLE',
    503,
  )
}

function childEnvironment(extra: Record<string, string> = {}): NodeJS.ProcessEnv {
  const allowed = new Set([
    'PATH', 'SYSTEMROOT', 'SYSTEMDRIVE', 'COMSPEC', 'PATHEXT', 'TEMP', 'TMP', 'HOME', 'USERPROFILE',
    'APPDATA', 'LOCALAPPDATA', 'LANG', 'LC_ALL', 'LC_CTYPE', 'PROGRAMDATA', 'WINDIR', 'OS',
  ])
  const env: NodeJS.ProcessEnv = {}
  for (const [key, value] of Object.entries(process.env)) {
    if (typeof value === 'string' && allowed.has(key.toUpperCase())) env[key] = value
  }
  return {
    ...env,
    PYTHONIOENCODING: 'utf-8',
    PYTHONUTF8: '1',
    PYTHONDONTWRITEBYTECODE: '1',
    PYTHONNOUSERSITE: '1',
    ...extra,
  }
}

function pythonScript(code: string): string {
  return [
    'import json, sys',
    '',
    code,
    '',
    'def __workflow_canvas_main__():',
    '    raw = sys.stdin.read()',
    '    payload = json.loads(raw) if raw.strip() else {}',
    '    result = main(payload)',
    '    sys.stdout.write("\\n__WORKFLOW_CANVAS_RESULT__" + json.dumps(result, ensure_ascii=False) + "\\n")',
    '',
    'if __name__ == "__main__":',
    '    __workflow_canvas_main__()',
    '',
  ].join('\n')
}

function javascriptScript(code: string): string {
  return [
    code,
    '',
    ';(async () => {',
    '  const fs = require("node:fs");',
    '  const raw = fs.readFileSync(0, "utf8");',
    '  const inputs = raw.trim() ? JSON.parse(raw) : {};',
    '  const result = await main(inputs);',
    '  process.stdout.write("\\n__WORKFLOW_CANVAS_RESULT__" + JSON.stringify(result) + "\\n");',
    '})().catch((error) => {',
    '  console.error(error && error.stack ? error.stack : String(error));',
    '  process.exit(1);',
    '});',
    '',
  ].join('\n')
}

function tail(text: string, max = 3000): string {
  return text.length > max ? text.slice(text.length - max) : text
}

function normalizeResult(raw: unknown): CodeNodeResult {
  if (raw === null || raw === undefined) return { text: '', fields: {} }
  if (typeof raw === 'string') return { text: raw, fields: {} }
  if (typeof raw === 'number' || typeof raw === 'boolean') return { text: String(raw), fields: {} }
  if (Array.isArray(raw)) {
    const json = JSON.stringify(raw)
    return { text: json, fields: { value: json } }
  }
  if (typeof raw === 'object') {
    const record = raw as Record<string, unknown>
    const fields: Record<string, string> = {}
    for (const [key, value] of Object.entries(record)) {
      if (typeof value === 'string') fields[key] = value
      else if (value === null || value === undefined) fields[key] = ''
      else if (typeof value === 'object') fields[key] = JSON.stringify(value)
      else fields[key] = String(value)
    }
    let text = ''
    for (const key of ['text', 'output', 'result']) {
      const value = record[key]
      if (typeof value === 'string') { text = value; break }
    }
    if (text === '') text = fields.text ?? JSON.stringify(record)
    return { text, fields }
  }
  return { text: String(raw), fields: {} }
}

export async function executeCode(options: CodeNodeOptions): Promise<CodeNodeResult> {
  if (options.signal?.aborted) throw new StudioError('代码执行已取消', 'CODE_CANCELLED', 499)
  const sandbox = objectService<SandboxLike>(options.ctx.get('sandbox'))
  const subprocess = objectService<SubprocessLike>(options.ctx.get('subprocess'))
  if (!sandbox || typeof sandbox.confine !== 'function') {
    throw new StudioError('DSH 沙箱服务不可用，代码节点已拒绝执行（不会无沙箱运行）', 'CODE_SANDBOX_UNAVAILABLE', 503)
  }
  if (!subprocess || typeof subprocess.spawn !== 'function') {
    throw new StudioError('DSH 子进程服务不可用，代码节点无法执行', 'CODE_SUBPROCESS_UNAVAILABLE', 503)
  }
  const code = typeof options.code === 'string' ? options.code : ''
  if (code.trim() === '') throw new StudioError('代码节点缺少代码', 'CODE_EMPTY', 400)

  const runtime = await resolveRuntime(options.ctx, options.language, options.config)
  const dataDir = resolveDataDir(options.config)
  const runDir = path.join(dataDir, 'code-runs', `run-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`)
  const scriptPath = path.join(runDir, options.language === 'python' ? 'main.py' : 'main.cjs')
  const timeoutMs = clampTimeout(options.config.codeTimeoutMs, DEFAULT_CODE_TIMEOUT_MS)
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  // Merge the external cancellation signal into the controller that drives
  // sandbox.confine / subprocess spawn: an external abort terminates the
  // child process and is reported as CODE_CANCELLED (499), while the timeout
  // alone stays CODE_TIMEOUT (504).
  const externalSignal = options.signal
  const abortError = (): StudioError => externalSignal?.aborted
    ? new StudioError('代码执行已取消', 'CODE_CANCELLED', 499)
    : new StudioError('代码执行超时', 'CODE_TIMEOUT', 504)
  const onExternalAbort = (): void => { controller.abort() }
  if (externalSignal) {
    if (externalSignal.aborted) controller.abort()
    else externalSignal.addEventListener('abort', onExternalAbort, { once: true })
  }
  let handle: ReturnType<SubprocessLike['spawn']> | undefined

  try {
    await fs.mkdir(runDir, { recursive: true })
    const script = options.language === 'python' ? pythonScript(code) : javascriptScript(code)
    await fs.writeFile(scriptPath, script, 'utf8')
    const inputJson = JSON.stringify({ input: options.input, vars: options.variables, nodes: options.outputs })

    let workspaceRoot = dataDir
    try {
      const policyService = objectService<{ resolve?: () => { workspaceRoot?: string } }>(options.ctx.get('sandboxPolicy'))
      const resolved = policyService?.resolve?.()
      if (resolved && typeof resolved.workspaceRoot === 'string' && resolved.workspaceRoot !== '') workspaceRoot = resolved.workspaceRoot
    } catch {
      // fall back to the plugin data directory
    }
    await fs.mkdir(workspaceRoot, { recursive: true }).catch(() => {})

    let confinedArgv: string[]
    try {
      const confined = await sandbox.confine([runtime.executable, scriptPath], { mode: 'read-only', workspaceRoot }, controller.signal)
      confinedArgv = confined.argv
    } catch (error) {
      if (controller.signal.aborted) throw abortError()
      const message = error instanceof Error ? error.message : String(error)
      throw new StudioError(`代码沙箱不可用或拒绝执行：${message}`, 'CODE_SANDBOX_UNAVAILABLE', 503)
    }

    try {
      handle = subprocess.spawn({
        argv: confinedArgv,
        cwd: runDir,
        stdio: {
          stdin: { data: inputJson },
          stdout: { maxBytes: MAX_STDOUT_BYTES, spill: { maxBytes: MAX_STDOUT_BYTES * 2 } },
          stderr: { maxBytes: MAX_STDERR_BYTES, spill: { maxBytes: MAX_STDERR_BYTES * 2 } },
        },
        graceMs: 1000,
        signal: controller.signal,
        env: childEnvironment(runtime.env),
      })
    } catch (error) {
      if (controller.signal.aborted) throw abortError()
      const message = error instanceof Error ? error.message : String(error)
      throw new StudioError(`代码进程启动失败：${message}`, 'CODE_SPAWN_FAILED', 503)
    }

    let outcome: { exitCode: number | null; signal: NodeJS.Signals | null }
    try {
      outcome = await handle.done
    } catch (error) {
      if (controller.signal.aborted) throw abortError()
      const message = error instanceof Error ? error.message : String(error)
      throw new StudioError(`代码进程执行失败：${message}`, 'CODE_EXECUTION_FAILED', 502)
    }
    if (controller.signal.aborted) throw abortError()

    const stdout = handle.collected?.stdout?.readFrom(0)?.text ?? ''
    const stderr = handle.collected?.stderr?.readFrom(0)?.text ?? ''
    if (outcome.exitCode !== 0 || outcome.signal !== null) {
      const detail = tail(stderr.trim() || stdout.trim() || '无输出')
      throw new StudioError(`代码执行失败（exit=${String(outcome.exitCode)}）：${detail}`, 'CODE_EXECUTION_FAILED', 400)
    }
    const markerIndex = stdout.lastIndexOf(RESULT_MARKER)
    if (markerIndex === -1) {
      const detail = tail(stderr.trim() || stdout.trim() || '无输出')
      throw new StudioError(`代码没有返回结果（需定义 main(inputs) 并返回可 JSON 序列化的值）：${detail}`, 'CODE_NO_RESULT', 400)
    }
    const resultText = stdout.slice(markerIndex + RESULT_MARKER.length).trim()
    let parsed: unknown
    try {
      parsed = JSON.parse(resultText)
    } catch {
      throw new StudioError(`代码返回的结果不是合法 JSON：${tail(resultText, 500)}`, 'CODE_INVALID_RESULT', 400)
    }
    return normalizeResult(parsed)
  } finally {
    clearTimeout(timer)
    externalSignal?.removeEventListener('abort', onExternalAbort)
    if (handle && controller.signal.aborted) {
      try { handle.terminate?.() } catch { /* already gone */ }
    }
    try { await fs.rm(runDir, { recursive: true, force: true }) } catch { /* best effort */ }
  }
}
