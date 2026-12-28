import { registerStudioRoutes } from './http'
import { createStore, resolveDataDir, type StudioHostConfig } from './storage'
import { registerWorkflowTool } from './tool'

export const name = 'dify-studio'

export type Config = StudioHostConfig

/**
 * DSH Host half of dsh-dify-studio.
 *
 * Provides:
 *  - local HTTP API under /dify-studio (bootstrap/save/run) for the client half;
 *  - workflow persistence under the configured dataDir;
 *  - a linear Start -> LLM -> End executor using the DSH LLM service;
 *  - the DSH tool `dify_studio_run` (P2 publish), letting agents run a saved
 *    workflow through the DSH tool pipeline instead of any external HTTP API.
 *
 * Tool registration is optional: a missing/failing `tools` service only warns
 * and never blocks the plugin or its local API.
 *
 * The plugin is independent from dsh-visual-workflow: it shares no services,
 * data directories, slots, or code with that plugin.
 */
export function apply(ctx: { get(name: string): unknown; effect(fn: () => (() => void) | void, label?: string): unknown; logger?: { warn?(message: string): void } }, config: StudioHostConfig = {}): void {
  const dataDir = resolveDataDir(config)
  const store = createStore(dataDir)
  ctx.effect(() => registerStudioRoutes(ctx, config, store), 'dify-studio: local api')
  ctx.effect(() => {
    try {
      return registerWorkflowTool(ctx, config, store)
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      ctx.logger?.warn?.(`[dify-studio] 工具注册流程异常，已跳过：${message}`)
      return () => {}
    }
  }, 'dify-studio: workflow tool')
}

// Exported for host tests (the plugin loader only needs apply/Config).
export { assertPublicUrl, isPrivateAddress } from './http-node'
export { createStore, isValidAppId } from './storage'
export { registerWorkflowTool, TOOL_NAME } from './tool'
