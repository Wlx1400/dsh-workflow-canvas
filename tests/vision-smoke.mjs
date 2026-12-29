// LLM local-image vision smoke test (DSH adaptation of Dify Block F vision):
// local image paths -> ctx.attachments.saveImage -> DSH image content blocks on
// the last user message, plus disabled/missing/error/persistence paths.
import assert from 'node:assert/strict'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-vision-'))
const imageDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-vision-files-'))
const pngPath = join(imageDir, 'chart.png')
const jpgPath = join(imageDir, 'photo.jpg')
const bmpPath = join(imageDir, 'unsupported.bmp')
await writeFile(pngPath, Buffer.from('fake-png-bytes'))
await writeFile(jpgPath, Buffer.from('fake-jpeg-bytes'))
await writeFile(bmpPath, Buffer.from('fake-bmp-bytes'))

const disposers = []
let route = null
let lastOptions = null
let llmCalls = 0
let attachments = null
const savedImages = []

const fakeAttachments = {
  async saveImage(input) {
    savedImages.push(input)
    return {
      attachmentId: `sha256:${'a'.repeat(64)}`,
      mediaType: input.mediaType,
      bytes: input.data.byteLength,
      width: 2,
      height: 2,
      ...(input.name ? { name: input.name } : {}),
    }
  },
}

const fakeLlm = {
  listProviders() {
    return [{ id: 'p1', name: 'Provider p1' }]
  },
  async listModels() {
    return [{ id: 'm1', name: 'Model m1' }]
  },
  async *stream(options) {
    lastOptions = options
    llmCalls += 1
    yield { type: 'text-delta', index: 0, text: 'VISION-OK' }
    yield { type: 'finish', reason: { kind: 'stop' } }
  },
}

const fakeCtx = {
  get(name) {
    if (name === 'webServer') return { register: (r) => { route = r; return () => { route = null } } }
    if (name === 'llm') return fakeLlm
    if (name === 'attachments') return attachments
    if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'p1', model: 'm1' }) }
    return undefined
  },
  effect(fn) {
    const disposer = fn()
    if (typeof disposer === 'function') disposers.push(disposer)
    return () => {}
  },
  logger: { warn() {} },
}

apply(fakeCtx, { dataDir, requestTimeoutMs: 5000 })
assert.ok(route, 'route registered')

async function call(endpoint, args = {}) {
  const body = Buffer.from(JSON.stringify({ args }))
  const req = Readable.from([body])
  req.method = 'POST'
  req.url = `/workflow-canvas/${endpoint}`
  req.headers = { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' }
  const res = {
    status: 0,
    chunks: [],
    payload: undefined,
    writeHead(status) { this.status = status },
    write(text) { this.chunks.push(String(text)); return true },
    end(text) { if (text !== undefined) this.payload = JSON.parse(text) },
  }
  await route.handler(req, res)
  return res
}

function wf(name, nodes, edges) {
  return {
    version: '0.2.0',
    kind: 'app',
    app: { mode: 'workflow', name },
    workflow: { graph: { nodes, edges } },
  }
}
function node(id, type, title, extra = {}) {
  return { id, type, position: { x: 0, y: 0 }, data: { kind: type, title, ...extra } }
}
function edge(source, target) {
  return { id: `e-${source}-${target}`, source, target, sourceHandle: 'out', targetHandle: 'in' }
}
function contentOf(message) {
  return message.content
}
function imageBlocks(content) {
  return content.filter((block) => block.type === 'image')
}

// 1. Images attach to the last user message, after its text; other messages stay text-only.
attachments = fakeAttachments
savedImages.length = 0
llmCalls = 0
lastOptions = null
const visionWf = wf('vision-basic', [
  node('start_1', 'start', 'Start', { input: 'go' }),
  node('llm_1', 'llm', 'LLM', {
    promptMessages: [
      { role: 'system', text: 'system' },
      { role: 'user', text: 'first user' },
      { role: 'assistant', text: 'assistant' },
      { role: 'user', text: 'look at these' },
    ],
    vision: { enabled: true, imagePaths: [pngPath, jpgPath], detail: 'low' },
  }),
  node('end_1', 'end', 'End'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
let res = await call('run', { workflow: visionWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(llmCalls, 1)
assert.equal(savedImages.length, 2)
assert.equal(savedImages[0].mediaType, 'image/png')
assert.equal(savedImages[0].name, 'chart.png')
assert.equal(savedImages[1].mediaType, 'image/jpeg')
assert.equal(savedImages[1].name, 'photo.jpg')
assert.deepEqual(imageBlocks(contentOf(lastOptions.messages[0])), [], 'system message is text only')
assert.deepEqual(imageBlocks(contentOf(lastOptions.messages[1])), [], 'first user message is text only')
assert.deepEqual(imageBlocks(contentOf(lastOptions.messages[2])), [], 'assistant message is text only')
const lastUserContent = contentOf(lastOptions.messages[3])
assert.equal(lastUserContent[0].type, 'text')
assert.equal(lastUserContent[0].text, 'look at these')
assert.equal(imageBlocks(lastUserContent).length, 2)
assert.equal(imageBlocks(lastUserContent)[0].attachment.mediaType, 'image/png')
assert.equal(imageBlocks(lastUserContent)[1].attachment.mediaType, 'image/jpeg')
assert.equal(res.payload.value.output, 'VISION-OK')

// 2. With no user message, a user message containing only images is appended.
llmCalls = 0
lastOptions = null
const noUserWf = wf('vision-no-user', [
  node('start_1', 'start', 'Start', { input: 'go' }),
  node('llm_1', 'llm', 'LLM', {
    promptMessages: [{ role: 'system', text: 'system' }],
    vision: { enabled: true, imagePaths: [pngPath] },
  }),
  node('end_1', 'end', 'End'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: noUserWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(lastOptions.messages.length, 2)
assert.equal(lastOptions.messages[0].role, 'system')
assert.equal(lastOptions.messages[1].role, 'user')
assert.equal(lastOptions.messages[1].source.kind, 'user')
assert.equal(imageBlocks(contentOf(lastOptions.messages[1])).length, 1)

// 3. Legacy prompt/systemPrompt fields can carry images too.
llmCalls = 0
lastOptions = null
const legacyVisionWf = wf('vision-legacy', [
  node('start_1', 'start', 'Start', { input: 'go' }),
  node('llm_1', 'llm', 'LLM', {
    systemPrompt: 'system',
    prompt: 'legacy look',
    vision: { enabled: true, imagePaths: [pngPath] },
  }),
  node('end_1', 'end', 'End'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: legacyVisionWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(lastOptions.system, 'system')
assert.equal(imageBlocks(contentOf(lastOptions.messages[0])).length, 1)

// 4. Disabled vision does not read files or require the attachment service.
attachments = null
llmCalls = 0
lastOptions = null
const disabledVisionWf = wf('vision-disabled', [
  node('start_1', 'start', 'Start', { input: 'go' }),
  node('llm_1', 'llm', 'LLM', {
    promptMessages: [{ role: 'user', text: 'no images' }],
    vision: { enabled: false, imagePaths: [pngPath] },
  }),
  node('end_1', 'end', 'End'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: disabledVisionWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(imageBlocks(contentOf(lastOptions.messages[0])).length, 0)

// 5. Enabled vision without the DSH attachment service is a clear 503 before any model call.
llmCalls = 0
const unavailableWf = wf('vision-unavailable', [
  node('start_1', 'start', 'Start', { input: 'go' }),
  node('llm_1', 'llm', 'LLM', {
    promptMessages: [{ role: 'user', text: 'look' }],
    vision: { enabled: true, imagePaths: [pngPath] },
  }),
  node('end_1', 'end', 'End'),
], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
res = await call('run', { workflow: unavailableWf })
assert.equal(res.status, 503, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'LLM_VISION_UNAVAILABLE')
assert.equal(llmCalls, 0)

// 6. Missing/unsupported image files fail before any model call.
attachments = fakeAttachments
for (const [name, path, code] of [
  ['missing', join(imageDir, 'does-not-exist.png'), 'LLM_VISION_FILE_NOT_FOUND'],
  ['unsupported', bmpPath, 'LLM_VISION_UNSUPPORTED_TYPE'],
]) {
  llmCalls = 0
  const badWf = wf(`vision-${name}`, [
    node('start_1', 'start', 'Start', { input: 'go' }),
    node('llm_1', 'llm', 'LLM', {
      promptMessages: [{ role: 'user', text: 'look' }],
      vision: { enabled: true, imagePaths: [path] },
    }),
    node('end_1', 'end', 'End'),
  ], [edge('start_1', 'llm_1'), edge('llm_1', 'end_1')])
  res = await call('run', { workflow: badWf })
  assert.equal(res.status, 400, `${name}: ${JSON.stringify(res.payload)}`)
  assert.equal(res.payload.error.code, code, name)
  assert.equal(llmCalls, 0, `${name} never reaches the LLM service`)
}

// 7. Save/load preserves vision configuration and detail.
res = await call('save', { workflow: visionWf })
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
const savedLlm = res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'llm').data
assert.deepEqual(savedLlm.vision, { enabled: true, imagePaths: [pngPath, jpgPath], detail: 'low' })

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
await rm(imageDir, { recursive: true, force: true })
console.log('[vision-smoke] OK: local images -> DSH image blocks, no-user/legacy/disabled paths, error codes and persistence verified')
