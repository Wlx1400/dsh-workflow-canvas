// Smoke test for the built client bundle: evaluate it against a fake
// window.__ModuleLoader__ and a module table containing the DSH baselines.
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const require = createRequire(resolve(ROOT, 'noop.js'))
const table = {}
for (const id of ['react', 'react/jsx-runtime', 'react-dom', 'react-dom/client', '@tanstack/react-virtual']) {
  try { table[id] = require(id) } catch { /* optional */ }
}

let registered = null
const fakeWindow = { __ModuleLoader__: { load: (row) => { registered = row } } }
const source = readFileSync(resolve(ROOT, 'lib/client.js'), 'utf8')
new Function('window', source)(fakeWindow)
if (!registered || registered.id !== 'dsh-workflow-canvas') {
  throw new Error(`registration failed: ${JSON.stringify(registered?.id)}`)
}
const exports = registered.factory((id) => {
  if (!(id in table)) throw new Error(`require("${id}") missed the module table`)
  return table[id]
})
const keys = Object.keys(exports)
for (const name of ['apply', 'inject', 'StudioPage', 'StudioIcon', 'StudioNodeView', 'PANEL_ID']) {
  if (!(name in exports)) throw new Error(`missing export: ${name}`)
}
console.log('exports:', keys.join(', '))
console.log('[smoke] OK: factory executed and required exports are present')
