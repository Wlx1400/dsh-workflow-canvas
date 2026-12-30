import { StudioError } from './errors'
import { runWorkflow } from './engine'
import { createHumanPauseStore } from './human-pause-store'
import { createHumanPauseCallback } from './human-pause-service'
import type { StudioHostConfig, StudioStore } from './storage'
import {
  IntegrationSchemaError,
  buildIntegrationEventFields,
} from '../shared/integration'
import type { StudioRunResult } from '../shared/workflow'

function errorInfo(error: unknown): { message: string; code: string } {
  return {
    message: error instanceof Error ? error.message : String(error),
    code: typeof (error as { code?: unknown } | null)?.code === 'string'
      ? (error as { code: string }).code
      : 'INTEGRATION_RUN_FAILED',
  }
}

/**
 * Inject one local integration event into a saved workflow's
 * `trigger-integration` root, run the workflow and record its history.
 *
 * This is the local replacement for Dify's plugin-provider callback fan-out:
 * the caller identifies the saved app and trigger node (and optionally the
 * configured event name), supplies a JSON payload, and receives the run
 * result. Failed schema/submission checks happen before execution and are not
 * recorded; once execution starts, history uses source:'integration'.
 */
export async function executeIntegrationEvent(
  ctx: { get(name: string): unknown; logger?: { warn?(message: string): void } },
  config: StudioHostConfig,
  store: StudioStore,
  args: Record<string, unknown>,
): Promise<{ result: StudioRunResult; runId?: string }> {
  const appRef = typeof args.id === 'string' && args.id.trim() !== '' ? args.id.trim() : undefined
  const nodeId = typeof args.nodeId === 'string' ? args.nodeId.trim() : ''
  if (nodeId === '') throw new StudioError('缺少 args.nodeId（集成触发器节点 id）', 'INVALID_REQUEST', 400)
  let resolved
  try {
    resolved = await store.resolveSavedApp(appRef)
  } catch (error) {
    if (error instanceof StudioError) throw error
    throw new StudioError(error instanceof Error ? error.message : String(error), 'APP_NOT_FOUND', 404)
  }
  const node = resolved.workflow.workflow.graph.nodes.find((item) => item.id === nodeId && item.type === 'trigger-integration')
  if (!node) {
    throw new StudioError(`集成触发器节点不存在：${nodeId}`, 'INTEGRATION_TRIGGER_NOT_FOUND', 404)
  }
  const requestedEventName = typeof args.eventName === 'string' ? args.eventName.trim() : ''
  const configuredEventName = (node.data.integrationEventName ?? '').trim()
  if (requestedEventName !== '' && configuredEventName !== '' && requestedEventName !== configuredEventName) {
    throw new StudioError(
      `事件名不匹配：节点配置为「${configuredEventName}」，请求为「${requestedEventName}」`,
      'INTEGRATION_EVENT_MISMATCH',
      400,
    )
  }
  const payload = args.payload === undefined ? {} : args.payload
  let fields: Record<string, string>
  try {
    fields = buildIntegrationEventFields(
      node.data.integrationOutputSchema,
      node.data.integrationEventParameters,
      payload,
    )
  } catch (error) {
    if (error instanceof IntegrationSchemaError) {
      throw new StudioError(`集成事件负载无效：${error.message}`, 'INTEGRATION_EVENT_INVALID', 400)
    }
    throw error
  }

  const appId = resolved.appId
  const appName = resolved.appName
  const input = JSON.stringify(fields)
  const startedAt = Date.now()
  const pauses = createHumanPauseStore(store.dataDir)
  const onPause = createHumanPauseCallback(
    pauses,
    { appId, appName },
    resolved.workflow,
    input,
    'integration',
    startedAt,
  )
  let result: StudioRunResult
  try {
    result = await runWorkflow(ctx, config, resolved.workflow, input, undefined, {
      startNodeId: nodeId,
      trigger: {
        nodeId,
        type: 'integration',
        source: 'integration',
        firedAt: new Date(startedAt).toISOString(),
        payload: fields,
      },
      onPause,
    })
  } catch (error) {
    try {
      await store.recordRun({
        appId,
        appName,
        input,
        source: 'integration',
        startedAt,
        finishedAt: Date.now(),
        error: errorInfo(error),
      })
    } catch {
      // History is advisory.
    }
    throw error
  }
  if (result.paused !== undefined) return { result }
  let runId: string | undefined
  try {
    const record = await store.recordRun({
      appId,
      appName,
      input,
      source: 'integration',
      startedAt,
      finishedAt: Date.now(),
      result,
    })
    runId = record.id
  } catch {
    // History is advisory.
  }
  return { result, ...(runId !== undefined ? { runId } : {}) }
}
