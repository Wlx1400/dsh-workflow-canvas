import { promises as fs } from 'node:fs'
import path from 'node:path'

import type {
  StudioHumanInputPrompt,
  StudioHumanResumeCheckpoint,
  StudioWorkflow,
} from '../shared/workflow'
import type { StudioRunSource } from '../shared/run-history'

export type HumanPauseSource = StudioRunSource

/** Full persisted execution state for one waiting Human Input node. */
export interface HumanPauseRecord {
  prompt: StudioHumanInputPrompt
  workflow: StudioWorkflow
  input: string
  checkpoint: StudioHumanResumeCheckpoint
  startedAt: number
  source: HumanPauseSource
}

export interface HumanPauseStore {
  save(record: HumanPauseRecord): Promise<void>
  get(pauseId: string): Promise<HumanPauseRecord | null>
  take(pauseId: string): Promise<HumanPauseRecord | null>
  listByApp(appId: string, now?: number): Promise<StudioHumanInputPrompt[]>
  removeByApp(appId: string): Promise<void>
  purgeExpired(now?: number): Promise<void>
}

const PAUSE_ID = /^[A-Za-z0-9_-]{8,120}$/

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function validRecord(value: unknown): value is HumanPauseRecord {
  if (!isRecord(value)) return false
  const prompt = value.prompt
  const workflow = value.workflow
  const checkpoint = value.checkpoint
  return isRecord(prompt)
    && typeof prompt.pauseId === 'string'
    && typeof prompt.appId === 'string'
    && typeof prompt.nodeId === 'string'
    && typeof prompt.expiresAt === 'string'
    && isRecord(workflow)
    && isRecord(checkpoint)
    && typeof checkpoint.nodeId === 'string'
    && typeof value.startedAt === 'number'
    && (
      value.source === 'run'
      || value.source === 'stream'
      || value.source === 'schedule'
      || value.source === 'webhook'
      || value.source === 'integration'
    )
}

function timestamp(value: string): number {
  const parsed = Date.parse(value)
  return Number.isFinite(parsed) ? parsed : 0
}

/**
 * Pending Human Input pauses live in `<dataDir>/pauses/` as one JSON file per
 * pause. They are separate from run history: a paused run is not a completed
 * history entry until its resume reaches a terminal node or fails.
 */
export function createHumanPauseStore(dataDir: string): HumanPauseStore {
  const pausesDir = path.join(dataDir, 'pauses')
  const fileOf = (pauseId: string): string => path.join(pausesDir, `${pauseId}.json`)

  async function removeFile(pauseId: string): Promise<void> {
    try {
      await fs.unlink(fileOf(pauseId))
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
    }
  }

  async function readOne(pauseId: string): Promise<HumanPauseRecord | null> {
    if (!PAUSE_ID.test(pauseId)) return null
    try {
      const parsed: unknown = JSON.parse(await fs.readFile(fileOf(pauseId), 'utf8'))
      return validRecord(parsed) ? parsed : null
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null
      return null
    }
  }

  async function listFiles(): Promise<string[]> {
    try {
      return await fs.readdir(pausesDir)
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return []
      throw error
    }
  }

  return {
    async save(record) {
      if (!PAUSE_ID.test(record.prompt.pauseId)) throw new Error('非法的人工介入暂停 id')
      await fs.mkdir(pausesDir, { recursive: true })
      const file = fileOf(record.prompt.pauseId)
      const tmp = `${file}.${process.pid}.${Date.now()}.tmp`
      await fs.writeFile(tmp, JSON.stringify(record), 'utf8')
      await fs.rename(tmp, file)
    },

    get: readOne,

    async take(pauseId) {
      const record = await readOne(pauseId)
      if (!record) return null
      // Claim by removing the file so a second submission cannot run the same
      // checkpoint twice. The caller has already validated the submission.
      await removeFile(pauseId)
      return record
    },

    async listByApp(appId, now = Date.now()) {
      const prompts: StudioHumanInputPrompt[] = []
      for (const name of await listFiles()) {
        if (!name.endsWith('.json')) continue
        const record = await readOne(name.slice(0, -'.json'.length))
        if (!record) continue
        if (timestamp(record.prompt.expiresAt) <= now) {
          await removeFile(record.prompt.pauseId)
          continue
        }
        if (record.prompt.appId !== appId) continue
        prompts.push(record.prompt)
      }
      prompts.sort((a, b) => timestamp(b.createdAt) - timestamp(a.createdAt))
      return prompts
    },

    async removeByApp(appId) {
      for (const name of await listFiles()) {
        if (!name.endsWith('.json')) continue
        const pauseId = name.slice(0, -'.json'.length)
        const record = await readOne(pauseId)
        if (record?.prompt.appId === appId) await removeFile(pauseId)
      }
    },

    async purgeExpired(now = Date.now()) {
      for (const name of await listFiles()) {
        if (!name.endsWith('.json')) continue
        const pauseId = name.slice(0, -'.json'.length)
        const record = await readOne(pauseId)
        if (record && timestamp(record.prompt.expiresAt) <= now) await removeFile(pauseId)
      }
    },
  }
}
