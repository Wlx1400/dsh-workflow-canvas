import { registerStudioRoutes } from './http'
import { createStore, resolveDataDir, type StudioHostConfig } from './storage'

export const name = 'dify-studio'

export type Config = StudioHostConfig

/**
 * DSH Host half of dsh-dify-studio.
 *
 * P0 provides:
 *  - local HTTP API under /dify-studio (bootstrap/save/run) for the client half;
 *  - workflow persistence under the configured dataDir;
 *  - a linear Start -> LLM -> End executor using the DSH LLM service.
 *
 * The plugin is independent from dsh-visual-workflow: it shares no services,
 * data directories, slots, or code with that plugin.
 */
export function apply(ctx: { get(name: string): unknown; effect(fn: () => (() => void) | void, label?: string): unknown; logger?: { warn?(message: string): void } }, config: StudioHostConfig = {}): void {
  const dataDir = resolveDataDir(config)
  const store = createStore(dataDir)
  ctx.effect(() => registerStudioRoutes(ctx, config, store), 'dify-studio: local api')
}

// Exported for host tests (the plugin loader only needs apply/Config).
export { assertPublicUrl, isPrivateAddress } from './http-node'
export { createStore, isValidAppId } from './storage'
