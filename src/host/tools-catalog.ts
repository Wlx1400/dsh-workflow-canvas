/**
 * Read-only view of the tools currently visible through DSH's `tools` service.
 *
 * This is used only to help the Tool node author pick names for the prompt
 * hints shown in the Inspector. It never executes a tool and never treats the
 * listing as an allow-list: actual tool availability and permissions come from
 * the selected Agent preset and DSH's own execution/approval pipeline.
 */

export interface HostToolSummary {
  name: string
  description: string
}

interface ToolsCatalogService {
  getAll?: () => unknown
}

const MAX_TOOLS = 80
const MAX_DESCRIPTION = 400

export function listHostTools(ctx: { get(name: string): unknown }): HostToolSummary[] {
  let service: unknown
  try {
    service = ctx.get('tools')
  } catch {
    return []
  }
  if (service === null || typeof service !== 'object') return []
  const tools = service as ToolsCatalogService
  if (typeof tools.getAll !== 'function') return []

  let raw: unknown
  try {
    raw = tools.getAll()
  } catch {
    // No selected/unscoped root (or a registry conflict): the listing is
    // advisory, so fail closed to an empty catalog instead of blocking bootstrap.
    return []
  }
  if (!Array.isArray(raw)) return []

  const out: HostToolSummary[] = []
  const seen = new Set<string>()
  for (const item of raw) {
    if (out.length >= MAX_TOOLS) break
    if (item === null || typeof item !== 'object') continue
    const record = item as { name?: unknown; description?: unknown }
    if (typeof record.name !== 'string') continue
    const name = record.name.trim()
    if (name === '' || seen.has(name)) continue
    seen.add(name)
    const description = typeof record.description === 'string'
      ? record.description.trim().slice(0, MAX_DESCRIPTION)
      : ''
    out.push({ name, description })
  }
  return out
}
