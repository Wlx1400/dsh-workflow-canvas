import { promises as fs } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import {
  StudioValidationError,
  defaultWorkflow,
  normalizeWorkflow,
  type StudioWorkflow,
} from '../shared/workflow'

export interface StudioHostConfig {
  /** Data directory configured through cordis.patch.yml (`dshHomePath('dify-studio')`). */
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

export interface WorkflowLoadResult {
  workflow: StudioWorkflow
  savedAt: string | null
  isDefault: boolean
  warning?: string
}

export interface StudioStore {
  readonly dataDir: string
  readonly workflowPath: string
  load(): Promise<WorkflowLoadResult>
  save(rawWorkflow: unknown): Promise<{ savedAt: string }>
}

export function resolveDataDir(config: StudioHostConfig): string {
  if (typeof config.dataDir === 'string' && config.dataDir.trim() !== '') {
    return path.resolve(config.dataDir)
  }
  const home = process.env.DSH_HOME || path.join(os.homedir(), '.dsh')
  return path.join(home, 'dify-studio')
}

export function createStore(dataDir: string): StudioStore {
  const workflowPath = path.join(dataDir, 'workflow.json')
  return {
    dataDir,
    workflowPath,
    async load() {
      try {
        // Tolerate a UTF-8 BOM written by Windows editors/tools.
        const text = (await fs.readFile(workflowPath, 'utf8')).replace(/^\uFEFF/, '')
        const parsed: unknown = JSON.parse(text)
        const workflow = normalizeWorkflow(parsed)
        const stat = await fs.stat(workflowPath)
        return { workflow, savedAt: stat.mtime.toISOString(), isDefault: false }
      } catch (error) {
        if ((error as NodeJS.ErrnoException | undefined)?.code === 'ENOENT') {
          return { workflow: defaultWorkflow(), savedAt: null, isDefault: true }
        }
        // A corrupt saved workflow must not brick the studio. Move it aside and
        // start from the default; the next save writes a clean file.
        try {
          const stamp = new Date().toISOString().replace(/[:.]/g, '-')
          await fs.rename(workflowPath, path.join(dataDir, `workflow.invalid-${stamp}.json`))
        } catch {
          // Best-effort quarantine; the default still opens.
        }
        const reason = error instanceof StudioValidationError
          ? error.message
          : error instanceof Error
            ? error.message
            : String(error)
        return {
          workflow: defaultWorkflow(),
          savedAt: null,
          isDefault: true,
          warning: `已保存的工作流无法读取，已回退到默认模板：${reason}`,
        }
      }
    },
    async save(rawWorkflow: unknown) {
      const workflow = normalizeWorkflow(rawWorkflow)
      await fs.mkdir(dataDir, { recursive: true })
      const savedAt = new Date().toISOString()
      const tmpPath = path.join(dataDir, `workflow.${process.pid}.${Date.now()}.tmp`)
      const text = JSON.stringify(workflow, null, 2)
      await fs.writeFile(tmpPath, text, 'utf8')
      await fs.rename(tmpPath, workflowPath)
      return { savedAt }
    },
  }
}
