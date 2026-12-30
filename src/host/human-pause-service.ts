import { randomUUID } from 'node:crypto'

import { humanExpiresAt, type HumanPauseRequest } from './human-input'
import type { HumanPauseSource, HumanPauseStore } from './human-pause-store'
import type { StudioHumanInputPrompt, StudioWorkflow } from '../shared/workflow'

/**
 * Build the engine `onPause` callback for one run. Shared by the HTTP routes
 * and the background trigger runner so a paused run from a schedule/webhook
 * trigger can be resumed through the same endpoints and history source.
 */
export function createHumanPauseCallback(
  pauses: HumanPauseStore,
  history: { appId: string; appName: string },
  workflow: StudioWorkflow,
  input: string,
  source: HumanPauseSource,
  startedAt: number,
): (request: HumanPauseRequest) => Promise<StudioHumanInputPrompt> {
  return async (request) => {
    const pauseId = `hi_${randomUUID().replace(/-/g, '')}`
    const createdAt = new Date().toISOString()
    const node = workflow.workflow.graph.nodes.find((item) => item.id === request.nodeId)
    const prompt: StudioHumanInputPrompt = {
      pauseId,
      appId: history.appId,
      appName: history.appName,
      nodeId: request.nodeId,
      nodeTitle: request.nodeTitle,
      formContent: request.formContent,
      inputs: request.inputs,
      actions: request.actions,
      defaults: request.defaults,
      createdAt,
      expiresAt: humanExpiresAt(createdAt, node?.data.humanTimeout, node?.data.humanTimeoutUnit),
      steps: request.checkpoint.steps,
    }
    await pauses.save({
      prompt,
      workflow,
      input,
      checkpoint: request.checkpoint,
      startedAt,
      source,
    })
    return prompt
  }
}
