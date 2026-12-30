// Document extractor smoke test: text/JSON/YAML/CSV decoding, local paths,
// multi-file JSON arrays, PDF/DOCX/XLSX/PPTX extraction and validation.
import assert from 'node:assert/strict'
import { execFile, spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, rm, truncate, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { promisify } from 'node:util'

const pluginPath = fileURLToPath(new URL('../lib/index.js', import.meta.url))
const { apply } = await import(pathToFileURL(pluginPath).href)

const execFileAsync = promisify(execFile)
const dataDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-doc-'))
const filesDir = await mkdtemp(join(tmpdir(), 'workflow-canvas-doc-files-'))
const disposers = []
let route = null

function findPython() {
  const candidates = [
    process.env.WORKFLOW_CANVAS_PYTHON,
    resolve(dirname(process.execPath), '..', '..', 'python', 'python.exe'),
    resolve(dirname(process.execPath), '..', '..', 'python', 'bin', 'python3'),
    'python.exe',
    'python3',
    'python',
  ].filter((item) => typeof item === 'string' && item !== '')
  for (const candidate of candidates) {
    if (candidate.includes('\\') || candidate.includes('/')) {
      if (!existsSync(candidate)) continue
    }
    const probe = spawnSync(candidate, ['-c', 'import pypdf, docx, openpyxl, pptx'], { encoding: 'utf8', windowsHide: true })
    if (probe.status === 0) return candidate
  }
  return null
}
const pythonExe = findPython()

const fakeCtx = {
  get(name) {
    if (name === 'webServer') return { register: (r) => { route = r; return () => { route = null } } }
    return undefined
  },
  effect(fn) {
    const disposer = fn()
    if (typeof disposer === 'function') disposers.push(disposer)
    return () => {}
  },
  logger: { warn() {} },
}

apply(fakeCtx, {
  dataDir,
  requestTimeoutMs: 5000,
  ...(pythonExe ? { pythonPath: pythonExe } : {}),
})
assert.ok(route, 'route registered')

async function call(endpoint, args = {}) {
  const body = Buffer.from(JSON.stringify({ args }))
  const req = Readable.from([body])
  req.method = 'POST'
  req.url = `/workflow-canvas/${endpoint}`
  req.headers = { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' }
  const res = {
    status: 0,
    payload: undefined,
    chunks: [],
    writeHead(status) { this.status = status },
    write(text) { this.chunks.push(String(text)); return true },
    end(text) {
      if (text !== undefined) this.payload = JSON.parse(text)
    },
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
function docWf(name, source, startInput = 'unused') {
  return wf(name, [
    node('start_1', 'start', '开始', { input: startInput }),
    node('doc_1', 'document-extractor', '文档提取', { documentSource: source }),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'doc_1'), edge('doc_1', 'end_1')])
}
async function runDoc(name, source, startInput) {
  return call('run', { workflow: docWf(name, source, startInput) })
}

const helloPath = join(filesDir, 'hello.txt')
const bomPath = join(filesDir, 'bom.txt')
const gbkPath = join(filesDir, 'gbk.txt')
const jsonPath = join(filesDir, 'data.json')
const yamlPath = join(filesDir, 'config.yaml')
const csvPath = join(filesDir, 'table.csv')
const tsvPath = join(filesDir, 'table.tsv')
const propertiesPath = join(filesDir, 'app.properties')
const bigPath = join(filesDir, 'big.txt')
const pngPath = join(filesDir, 'image.png')
const docPath = join(filesDir, 'legacy.doc')
await writeFile(helloPath, 'Hello 文档\n第二行', 'utf8')
await writeFile(bomPath, Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.from('BOM 文本', 'utf8')]))
await writeFile(jsonPath, '{"a":1,"b":[2,3],"zh":"中文"}', 'utf8')
await writeFile(yamlPath, 'name: demo\nitems:\n  - one\n  - two\n', 'utf8')
await writeFile(csvPath, 'name,note\nAlice,"Hello, world"\nBob,"line1\nline2"\n', 'utf8')
await writeFile(tsvPath, 'a\tb\n1\t2\n', 'utf8')
await writeFile(propertiesPath, 'a=1\n# comment\nb:two\n', 'utf8')
await writeFile(pngPath, 'not an image', 'utf8')
await writeFile(docPath, 'legacy', 'utf8')
await writeFile(bigPath, '')
await truncate(bigPath, 21 * 1024 * 1024)

let res

// 1. Single text file via a template source; fields expose count/names/extractor.
res = await runDoc('doc-txt', '{{input}}', helloPath)
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'Hello 文档\n第二行')
let step = res.payload.value.steps.find((item) => item.nodeType === 'document-extractor')
assert.equal(step.fields.count, '1')
assert.deepEqual(JSON.parse(step.fields.filenames), ['hello.txt'])
assert.deepEqual(JSON.parse(step.fields.extractor), ['txt'])

// 2. JSON array source: paths may be supplied as an upstream JSON string; output
//    is a JSON array, preserving array shape even for one item.
res = await runDoc('doc-array', '{{input}}', JSON.stringify([helloPath, jsonPath]))
assert.equal(res.status, 200, JSON.stringify(res.payload))
const arrayTexts = JSON.parse(res.payload.value.output)
assert.equal(arrayTexts.length, 2)
assert.equal(arrayTexts[0], 'Hello 文档\n第二行')
assert.deepEqual(JSON.parse(arrayTexts[1]), { a: 1, b: [2, 3], zh: '中文' })
step = res.payload.value.steps.find((item) => item.nodeType === 'document-extractor')
assert.equal(step.fields.count, '2')
assert.deepEqual(JSON.parse(step.fields.filenames), ['hello.txt', 'data.json'])

res = await runDoc('doc-array-one', '{{input}}', JSON.stringify([helloPath]))
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.deepEqual(JSON.parse(res.payload.value.output), ['Hello 文档\n第二行'])

// 3. Text decoding handles UTF-8 BOM, UTF-16LE, and GB18030.
res = await runDoc('doc-bom', '{{input}}', bomPath)
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'BOM 文本')
const utf16Path = join(filesDir, 'utf16.txt')
await writeFile(utf16Path, Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from('UTF16 文本', 'utf16le')]))
res = await runDoc('doc-utf16', '{{input}}', utf16Path)
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'UTF16 文本')

// 4. JSON is pretty-printed and YAML is round-tripped through the YAML parser.
res = await runDoc('doc-json', '{{input}}', jsonPath)
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.match(res.payload.value.output, /\n  "a": 1/)
assert.deepEqual(JSON.parse(res.payload.value.output), { a: 1, b: [2, 3], zh: '中文' })
res = await runDoc('doc-yaml', '{{input}}', yamlPath)
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.match(res.payload.value.output, /name: demo/)
assert.match(res.payload.value.output, /items:/)
assert.match(res.payload.value.output, /- one/)
assert.match(res.payload.value.output, /- two/)

// 5. CSV/TSV become markdown tables; properties separators are normalized.
res = await runDoc('doc-csv', '{{input}}', csvPath)
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, [
  '| name | note |',
  '| --- | --- |',
  '| Alice | Hello, world |',
  '| Bob | line1<br>line2 |',
].join('\n'))
res = await runDoc('doc-tsv', '{{input}}', tsvPath)
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, '| a | b |\n| --- | --- |\n| 1 | 2 |')
res = await runDoc('doc-props', '{{input}}', propertiesPath)
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(res.payload.value.output, 'a: 1\n# comment\nb: two\n')

// 6. Empty source / empty array succeeds with empty text and zero files.
for (const [name, source, input] of [
  ['doc-empty', '', 'unused'],
  ['doc-empty-array', '{{input}}', '[]'],
  ['doc-empty-input', '{{input}}', '   '],
]) {
  res = await runDoc(name, source, input)
  assert.equal(res.status, 200, `${name}: ${JSON.stringify(res.payload)}`)
  assert.equal(res.payload.value.output, '', name)
  const docStep = res.payload.value.steps.find((item) => item.nodeType === 'document-extractor')
  assert.equal(docStep.fields.count, '0', name)
}

// 7. Invalid path arrays, missing files, directories, size limits and unsupported
//    extensions produce focused error codes.
res = await runDoc('doc-bad-array', '{{input}}', '["a", 1]')
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'DOCUMENT_INVALID_SOURCE')
res = await runDoc('doc-bad-json', '{{input}}', '[not-json')
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'DOCUMENT_INVALID_SOURCE')
res = await runDoc('doc-missing', '{{input}}', join(filesDir, 'missing.txt'))
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'DOCUMENT_FILE_NOT_FOUND')
res = await runDoc('doc-directory', '{{input}}', filesDir)
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'DOCUMENT_NOT_A_FILE')
res = await runDoc('doc-large', '{{input}}', bigPath)
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'DOCUMENT_TOO_LARGE')
res = await runDoc('doc-png', '{{input}}', pngPath)
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'DOCUMENT_UNSUPPORTED_TYPE')
assert.match(res.payload.error.message, /\.png/)
res = await runDoc('doc-legacy', '{{input}}', docPath)
assert.equal(res.status, 400, JSON.stringify(res.payload))
assert.equal(res.payload.error.code, 'DOCUMENT_UNSUPPORTED_TYPE')
assert.match(res.payload.error.message, /\.docx/)

// 8. PDF/DOCX/XLSX/PPTX extraction through the DSH Python runtime (skipped when
//    the bundled interpreter/libraries are unavailable).
if (pythonExe) {
  const generator = String.raw`
import os, sys
from docx import Document
from openpyxl import Workbook
from pptx import Presentation
base = sys.argv[1]
doc = Document()
doc.add_heading('Test Document', level=1)
doc.add_paragraph('Hello DOCX 文档')
table = doc.add_table(rows=2, cols=2)
table.cell(0,0).text = 'Name'
table.cell(0,1).text = 'Value'
table.cell(1,0).text = 'A'
table.cell(1,1).text = 'B'
doc.save(os.path.join(base, 'sample.docx'))
wb = Workbook()
ws = wb.active
ws.title = 'Data'
ws.append(['name', 'age'])
ws.append(['Alice', 30])
ws2 = wb.create_sheet('Other')
ws2.append(['x'])
ws2.append(['中文'])
wb.save(os.path.join(base, 'sample.xlsx'))
prs = Presentation()
slide = prs.slides.add_slide(prs.slide_layouts[1])
slide.shapes.title.text = 'Slide Title'
slide.placeholders[1].text = 'Bullet one'
prs.save(os.path.join(base, 'sample.pptx'))
content = b'BT /F1 18 Tf 20 100 Td (Hello PDF Document) Tj ET'
objects = [
    b'<< /Type /Catalog /Pages 2 0 R >>',
    b'<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    b'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 144] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>',
    b'<< /Length ' + str(len(content)).encode() + b' >>\nstream\n' + content + b'\nendstream',
    b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
]
data = b'%PDF-1.4\n'
offsets = []
for i, obj in enumerate(objects, 1):
    offsets.append(len(data))
    data += f'{i} 0 obj\n'.encode() + obj + b'\nendobj\n'
xref_pos = len(data)
data += f'xref\n0 {len(objects)+1}\n'.encode()
data += b'0000000000 65535 f \n'
for off in offsets:
    data += f'{off:010d} 00000 n \n'.encode()
data += f'trailer\n<< /Size {len(objects)+1} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n'.encode()
open(os.path.join(base, 'sample.pdf'), 'wb').write(data)
open(os.path.join(base, 'gbk.txt'), 'wb').write('中文编码测试'.encode('gb18030'))
`
  let generated = true
  try {
    await execFileAsync(pythonExe, ['-c', generator, filesDir], { encoding: 'utf8', windowsHide: true })
  } catch (error) {
    generated = false
    console.log(`[document-extractor-smoke] Python fixture generation failed; advanced cases skipped: ${error instanceof Error ? error.message : String(error)}`)
  }
  if (generated) {
    res = await runDoc('doc-pdf', '{{input}}', join(filesDir, 'sample.pdf'))
    assert.equal(res.status, 200, JSON.stringify(res.payload))
    assert.match(res.payload.value.output, /Hello PDF Document/)
    res = await runDoc('doc-docx', '{{input}}', join(filesDir, 'sample.docx'))
    assert.equal(res.status, 200, JSON.stringify(res.payload))
    assert.match(res.payload.value.output, /Test Document/)
    assert.match(res.payload.value.output, /Hello DOCX 文档/)
    assert.match(res.payload.value.output, /\| Name \| Value \|/)
    assert.match(res.payload.value.output, /\| A \| B \|/)
    res = await runDoc('doc-xlsx', '{{input}}', join(filesDir, 'sample.xlsx'))
    assert.equal(res.status, 200, JSON.stringify(res.payload))
    assert.match(res.payload.value.output, /## Data/)
    assert.match(res.payload.value.output, /\| name \| age \|/)
    assert.match(res.payload.value.output, /\| Alice \| 30 \|/)
    assert.match(res.payload.value.output, /## Other/)
    assert.match(res.payload.value.output, /中文/)
    res = await runDoc('doc-pptx', '{{input}}', join(filesDir, 'sample.pptx'))
    assert.equal(res.status, 200, JSON.stringify(res.payload))
    assert.match(res.payload.value.output, /## Slide 1/)
    assert.match(res.payload.value.output, /Slide Title/)
    assert.match(res.payload.value.output, /Bullet one/)
    res = await runDoc('doc-gbk', '{{input}}', join(filesDir, 'gbk.txt'))
    assert.equal(res.status, 200, JSON.stringify(res.payload))
    assert.equal(res.payload.value.output, '中文编码测试')
  }
} else {
  console.log('[document-extractor-smoke] Python runtime not found; PDF/Office cases skipped')
}

// 9. The source template is saved verbatim; missing source defaults to {{input}}.
res = await call('save', {
  workflow: wf('doc-persist', [
    node('start_1', 'start', '开始', { input: helloPath }),
    node('doc_1', 'document-extractor', '文档提取', { documentSource: '{{#nodes.start_1.input#}}' }),
    node('end_1', 'end', '输出'),
  ], [edge('start_1', 'doc_1'), edge('doc_1', 'end_1')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(res.status, 200, JSON.stringify(res.payload))
assert.equal(
  res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'document-extractor').data.documentSource,
  '{{#nodes.start_1.input#}}',
)
res = await call('save', {
  workflow: wf('doc-default-source', [
    node('s', 'start', '开始', { input: 'x' }),
    node('d', 'document-extractor', '文档提取'),
    node('e', 'end', '输出'),
  ], [edge('s', 'd'), edge('d', 'e')]),
})
assert.equal(res.status, 200, JSON.stringify(res.payload))
res = await call('bootstrap')
assert.equal(
  res.payload.value.workflow.workflow.graph.nodes.find((item) => item.type === 'document-extractor').data.documentSource,
  '{{input}}',
)

for (const dispose of disposers) dispose()
assert.equal(route, null)
await rm(dataDir, { recursive: true, force: true })
await rm(filesDir, { recursive: true, force: true })
console.log('[document-extractor-smoke] OK: text/JSON/YAML/CSV decoding, path arrays, empty/error paths, Office/PDF extraction and persistence verified')
