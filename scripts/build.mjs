// Build both halves of dsh-workflow-canvas with esbuild.
//  - Host:   src/host/index.ts   -> lib/index.js   (ESM, Node)
//  - Client: src/client/index.tsx -> lib/client.js (CJS wrapped in the DSH
//    window.__ModuleLoader__.load(...) contract; React from the host module
//    table, @xyflow/react + CSS text inlined).
import { build } from 'esbuild'
import { mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const BUNDLE_ID = 'dsh-workflow-canvas'

// Modules the DSH Web page provides in its shared module table (see
// @deepseek-ai/dsh-client-ui-react). Everything else must be bundled.
const HOST_MODULES = [
  'react',
  'react/jsx-runtime',
  'react-dom',
  'react-dom/client',
  '@tanstack/react-virtual',
]

async function buildHost() {
  const outfile = resolve(ROOT, 'lib/index.js')
  await mkdir(dirname(outfile), { recursive: true })
  await build({
    entryPoints: [resolve(ROOT, 'src/host/index.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: ['node20'],
    // yaml and nunjucks are runtime dependencies (installed with the plugin's
    // package.json). Keep them external: bundling their CJS code into the host
    // ESM breaks on dynamic Node builtin requires (e.g. nunjucks -> events).
    external: ['yaml', 'nunjucks'],
    outfile,
    sourcemap: false,
    logLevel: 'info',
  })
}

async function buildClient() {
  const outfile = resolve(ROOT, 'lib/client.js')
  await mkdir(dirname(outfile), { recursive: true })
  await build({
    entryPoints: [resolve(ROOT, 'src/client/index.tsx')],
    bundle: true,
    format: 'cjs',
    platform: 'browser',
    target: ['es2020'],
    jsx: 'automatic',
    external: HOST_MODULES,
    // Every imported .css becomes a JS string; the plugin injects it inside
    // apply() through ctx.effect and removes it on disposal.
    loader: { '.css': 'text' },
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    minify: true,
    sourcemap: false,
    logLevel: 'info',
    outfile,
    banner: {
      js:
        'var module = { exports: {} }; var exports = module.exports;' +
        'Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });\n' +
        `window.__ModuleLoader__.load({ id: ${JSON.stringify(BUNDLE_ID)}, factory: (require) => {`,
    },
    footer: { js: 'return module.exports; } });' },
  })
}

await buildHost()
await buildClient()
console.log('[dsh-workflow-canvas] build complete: lib/index.js + lib/client.js')
