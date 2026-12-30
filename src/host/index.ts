import { registerStudioRoutes } from './http'
import { createScheduleManager } from './schedule'
import { createStore, resolveDataDir, type StudioHostConfig } from './storage'
import { registerWorkflowTool } from './tool'

export const name = 'workflow-canvas'

/**
 * Cordis service dependencies. Declaring them makes the loader run `apply`
 * only after both services are ready, and re-run it when either service is
 * recomposed (for example after a profile/plugin reload). Without this the
 * Host half can activate before the HTTP carrier or tool registry exists and
 * silently lose its `/workflow-canvas` routes and the `workflow_canvas_run` tool.
 */
export const inject = ['webServer', 'tools']

export type Config = StudioHostConfig

/**
 * DSH Host half of dsh-workflow-canvas.
 *
 * Provides:
 *  - local HTTP API under /workflow-canvas (bootstrap/save/run) for the client half;
 *  - workflow persistence under the configured dataDir;
 *  - a linear Start -> LLM -> End executor using the DSH LLM service;
 *  - the DSH tool `workflow_canvas_run` (P2 publish), letting agents run a saved
 *    workflow through the DSH tool pipeline instead of any external HTTP API.
 *
 * Tool registration failure is non-fatal: a throwing `registerWorkflowTool`
 * only warns and never blocks the plugin or its local API. The `tools`
 * service itself is a declared dependency so registration happens once the
 * registry is available.
 *
 * The plugin is independent from dsh-visual-workflow: it shares no services,
 * data directories, slots, or code with that plugin.
 */
export function apply(ctx: { get(name: string): unknown; effect(fn: () => (() => void) | void, label?: string): unknown; logger?: { warn?(message: string): void } }, config: StudioHostConfig = {}): void {
  const dataDir = resolveDataDir(config)
  const store = createStore(dataDir)
  const schedules = createScheduleManager(ctx, config, store)
  ctx.effect(() => registerStudioRoutes(ctx, config, store, schedules), 'workflow-canvas: local api')
  ctx.effect(() => {
    schedules.start()
    return () => schedules.stop()
  }, 'workflow-canvas: schedule triggers')
  ctx.effect(() => {
    try {
      return registerWorkflowTool(ctx, config, store)
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      ctx.logger?.warn?.(`[workflow-canvas] 工具注册流程异常，已跳过：${message}`)
      return () => {}
    }
  }, 'workflow-canvas: workflow tool')
}

// Exported for host tests (the plugin loader only needs apply/Config).
export { assertPublicUrl, isPrivateAddress } from './http-node'
export { createStore, isValidAppId } from './storage'
export { createScheduleManager } from './schedule'
export {
  defaultScheduleSpec,
  effectiveScheduleCron,
  nextCronOccurrences,
  nextScheduleOccurrence,
  validateScheduleSpec,
} from '../shared/schedule'
export {
  buildIntegrationEventFields,
  integrationSamplePayload,
  parseIntegrationOutputSchema,
} from '../shared/integration'
export {
  buildWebhookManualFields,
  normalizeWebhookBodyParams,
  normalizeWebhookContentType,
  normalizeWebhookHeaders,
  normalizeWebhookMethod,
  normalizeWebhookQueryParams,
  normalizeWebhookStatusCode,
  webhookOutputFieldNames,
  webhookSampleRequest,
} from '../shared/webhook'
export { registerWorkflowTool, TOOL_NAME } from './tool'
