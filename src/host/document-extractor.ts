import { execFile } from 'node:child_process'
import { readFile, stat } from 'node:fs/promises'
import { basename, extname } from 'node:path'
import { promisify } from 'node:util'
import { parseAllDocuments, stringify as stringifyYaml } from 'yaml'

import { resolveRuntime } from './code-node'
import { StudioError } from './errors'
import type { StudioHostConfig } from './storage'

/**
 * Document extractor for DSH Workflow Canvas.
 *
 * Dify selects a File / Array[File] variable; Studio has no file-variable
 * system, so the node source resolves to one local path or a JSON array of
 * paths. Text-like formats are decoded in-process. PDF/DOCX/XLSX/PPTX use the
 * DSH-bundled Python (pypdf, python-docx, openpyxl, python-pptx) through a
 * fixed trusted helper; no user-authored code is executed.
 */

export interface DocumentExtractorOptions {
  ctx: { get(name: string): unknown }
  config: StudioHostConfig
  /** Resolved source text: one path or a JSON array of paths. */
  source: string
  signal?: AbortSignal
}

export interface DocumentExtractorResult {
  text: string
  fields: Record<string, string>
}

const MAX_DOCUMENT_BYTES = 20 * 1024 * 1024
const PYTHON_TIMEOUT_MS = 60_000
const PYTHON_MAX_BUFFER = 24 * 1024 * 1024

const TEXT_EXTENSIONS = new Set([
  '.txt', '.md', '.markdown', '.mdx', '.html', '.htm', '.xml', '.log', '.ini', '.cfg', '.conf',
  '.toml', '.env', '.vtt', '.properties',
  '.c', '.h', '.cpp', '.hpp', '.cc', '.cxx', '.c++', '.py', '.js', '.ts', '.jsx', '.tsx',
  '.java', '.php', '.rb', '.go', '.rs', '.swift', '.kt', '.scala', '.sh', '.bash', '.bat',
  '.ps1', '.sql', '.r', '.m', '.pl', '.lua', '.vim', '.asm', '.s', '.css', '.scss', '.less',
  '.sass',
])
const JSON_EXTENSIONS = new Set(['.json'])
const YAML_EXTENSIONS = new Set(['.yaml', '.yml'])
const CSV_EXTENSIONS = new Set(['.csv', '.tsv'])
const PYTHON_EXTENSIONS = new Set(['.pdf', '.docx', '.xlsx', '.pptx'])

const execFileAsync = promisify(execFile)

const PYTHON_DOCUMENT_SCRIPT = [
  'import json, sys',
  '',
  'def esc(value):',
  '    if value is None:',
  '        return ""',
  '    text = str(value).replace("\\r", "").replace("\\n", "<br>").replace("|", chr(92) + "|").strip()',
  '    return text',
  '',
  'def md_table(rows):',
  '    if not rows:',
  '        return ""',
  '    width = max(len(row) for row in rows)',
  '    lines = []',
  '    for index, row in enumerate(rows):',
  '        cells = [esc(cell) for cell in row] + [""] * (width - len(row))',
  '        lines.append("| " + " | ".join(cells) + " |")',
  '        if index == 0:',
  '            lines.append("| " + " | ".join(["---"] * width) + " |")',
  '    return "\\n".join(lines)',
  '',
  'def extract_pdf(path):',
  '    from pypdf import PdfReader',
  '    reader = PdfReader(path)',
  '    parts = []',
  '    for page in reader.pages:',
  '        try:',
  '            parts.append(page.extract_text() or "")',
  '        except Exception:',
  '            parts.append("")',
  '    return "\\n".join(parts)',
  '',
  'def extract_docx(path):',
  '    from docx import Document',
  '    from docx.table import Table',
  '    from docx.text.paragraph import Paragraph',
  '    document = Document(path)',
  '    parts = []',
  '    for block in document.iter_inner_content():',
  '        if isinstance(block, Paragraph):',
  '            parts.append(block.text)',
  '        elif isinstance(block, Table):',
  '            rows = [[cell.text for cell in row.cells] for row in block.rows]',
  '            if rows:',
  '                parts.append(md_table(rows))',
  '    return "\\n".join(parts)',
  '',
  'def cell_text(value):',
  '    if value is None:',
  '        return ""',
  '    if isinstance(value, bool):',
  '        return "TRUE" if value else "FALSE"',
  '    return str(value)',
  '',
  'def extract_xlsx(path):',
  '    from openpyxl import load_workbook',
  '    workbook = load_workbook(path, read_only=True, data_only=True)',
  '    parts = []',
  '    try:',
  '        for sheet in workbook.worksheets:',
  '            rows = []',
  '            for row in sheet.iter_rows(values_only=True):',
  '                values = [cell_text(cell) for cell in row]',
  '                if any(value != "" for value in values):',
  '                    rows.append(values)',
  '            if rows:',
  '                parts.append("## " + sheet.title + "\\n\\n" + md_table(rows))',
  '    finally:',
  '        workbook.close()',
  '    return "\\n\\n".join(parts)',
  '',
  'def extract_pptx(path):',
  '    from pptx import Presentation',
  '    prs = Presentation(path)',
  '    parts = []',
  '    for index, slide in enumerate(prs.slides, 1):',
  '        blocks = []',
  '        for shape in slide.shapes:',
  '            if getattr(shape, "has_text_frame", False):',
  '                text = shape.text_frame.text',
  '                if text.strip():',
  '                    blocks.append(text)',
  '            if getattr(shape, "has_table", False):',
  '                rows = [[cell.text for cell in row.cells] for row in shape.table.rows]',
  '                if rows:',
  '                    blocks.append(md_table(rows))',
  '        if blocks:',
  '            parts.append("## Slide " + str(index) + "\\n\\n" + "\\n\\n".join(blocks))',
  '    return "\\n\\n".join(parts)',
  '',
  'def extract(path, extension):',
  '    if extension == ".pdf":',
  '        return extract_pdf(path)',
  '    if extension == ".docx":',
  '        return extract_docx(path)',
  '    if extension == ".xlsx":',
  '        return extract_xlsx(path)',
  '    if extension == ".pptx":',
  '        return extract_pptx(path)',
  '    raise ValueError("Unsupported Python document type: " + extension)',
  '',
  'if __name__ == "__main__":',
  '    path = sys.argv[1]',
  '    extension = sys.argv[2].lower()',
  '    try:',
  '        text = extract(path, extension)',
  '        sys.stdout.write(json.dumps({"text": text}, ensure_ascii=False))',
  '    except Exception as exc:',
  '        sys.stderr.write(type(exc).__name__ + ": " + str(exc))',
  '        sys.exit(1)',
].join('\n')

interface ParsedSource {
  paths: string[]
  isArray: boolean
}

function parseSource(source: string): ParsedSource {
  const trimmed = source.trim()
  if (trimmed === '') return { paths: [], isArray: false }
  if (trimmed.startsWith('[')) {
    let parsed: unknown
    try {
      parsed = JSON.parse(trimmed)
    } catch {
      throw new StudioError('文档提取器输入不是合法的 JSON 路径数组', 'DOCUMENT_INVALID_SOURCE', 400)
    }
    if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === 'string')) {
      throw new StudioError('文档提取器输入必须是文件路径字符串，或 JSON 字符串数组', 'DOCUMENT_INVALID_SOURCE', 400)
    }
    return {
      paths: parsed.map((item) => item.trim()).filter((item) => item !== ''),
      isArray: true,
    }
  }
  return { paths: [trimmed], isArray: false }
}

function decodeText(bytes: Buffer): string {
  if (bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    return new TextDecoder('utf-8', { fatal: false }).decode(bytes.subarray(3))
  }
  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
    return new TextDecoder('utf-16le', { fatal: false }).decode(bytes.subarray(2))
  }
  if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
    return new TextDecoder('utf-16be', { fatal: false }).decode(bytes.subarray(2))
  }
  for (const encoding of ['utf-8', 'gb18030', 'windows-1252']) {
    try {
      return new TextDecoder(encoding, { fatal: true }).decode(bytes)
    } catch {
      // Try the next encoding.
    }
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes)
}

function markdownTable(rows: string[][]): string {
  if (rows.length === 0) return ''
  const width = Math.max(...rows.map((row) => row.length))
  const escapeCell = (cell: string): string => cell
    .replace(/\r/g, '')
    .replace(/\n/g, '<br>')
    .replace(/\|/g, '\\|')
    .trim()
  const lines: string[] = []
  for (const [index, row] of rows.entries()) {
    const cells = [...row.map(escapeCell), ...Array.from({ length: width - row.length }, () => '')]
    lines.push(`| ${cells.join(' | ')} |`)
    if (index === 0) lines.push(`| ${Array.from({ length: width }, () => '---').join(' | ')} |`)
  }
  return lines.join('\n')
}

function parseDelimited(text: string, delimiter: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let inQuotes = false
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index]
    if (inQuotes) {
      if (char === '"') {
        if (text[index + 1] === '"') {
          field += '"'
          index += 1
        } else {
          inQuotes = false
        }
      } else {
        field += char
      }
      continue
    }
    if (char === '"' && field === '') {
      inQuotes = true
    } else if (char === delimiter) {
      row.push(field)
      field = ''
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && text[index + 1] === '\n') index += 1
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else {
      field += char
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field)
    rows.push(row)
  }
  return rows.filter((item) => item.some((cell) => cell.trim() !== ''))
}

function extractJson(text: string, path: string): string {
  try {
    return JSON.stringify(JSON.parse(text), null, 2)
  } catch (error) {
    throw new StudioError(
      `文档提取失败（${basename(path)}）：JSON 解析失败：${error instanceof Error ? error.message : String(error)}`,
      'DOCUMENT_EXTRACTION_FAILED',
      400,
    )
  }
}

function extractYaml(text: string): string {
  const documents = parseAllDocuments(text)
  const errors = documents.flatMap((document) => document.errors)
  if (errors.length > 0) throw errors[0]
  return documents.map((document) => {
    const value = document.toJS() as unknown
    return value === undefined || value === null ? '' : stringifyYaml(value)
  }).join('---\n')
}

function extractProperties(text: string): string {
  return text.split(/\r?\n/).map((line) => {
    if (line.trim() === '' || line.trimStart().startsWith('#') || line.trimStart().startsWith('!')) {
      return line
    }
    const match = line.match(/^(\s*[^=:\s][^=:]*?)\s*[=:]\s*(.*)$/)
    return match ? `${match[1]}: ${match[2]}` : line
  }).join('\n')
}

function extractTextLike(extension: string, bytes: Buffer, path: string): string {
  const text = decodeText(bytes)
  if (JSON_EXTENSIONS.has(extension)) return extractJson(text, path)
  if (YAML_EXTENSIONS.has(extension)) {
    try {
      return extractYaml(text)
    } catch (error) {
      throw new StudioError(
        `文档提取失败（${basename(path)}）：YAML 解析失败：${error instanceof Error ? error.message : String(error)}`,
        'DOCUMENT_EXTRACTION_FAILED',
        400,
      )
    }
  }
  if (CSV_EXTENSIONS.has(extension)) {
    const rows = parseDelimited(text, extension === '.tsv' ? '\t' : ',')
    return markdownTable(rows)
  }
  if (extension === '.properties') return extractProperties(text)
  return text
}

async function extractWithPython(
  options: DocumentExtractorOptions,
  path: string,
  extension: string,
): Promise<string> {
  let runtime: { executable: string; env: Record<string, string> }
  try {
    runtime = await resolveRuntime(options.ctx, 'python', options.config)
  } catch (error) {
    throw new StudioError(
      `PDF/Office 文档提取需要 DSH 本地 Python 运行时：${error instanceof Error ? error.message : String(error)}`,
      'DOCUMENT_RUNTIME_UNAVAILABLE',
      503,
    )
  }
  try {
    const { stdout } = await execFileAsync(runtime.executable, ['-c', PYTHON_DOCUMENT_SCRIPT, path, extension], {
      encoding: 'utf8',
      timeout: PYTHON_TIMEOUT_MS,
      maxBuffer: PYTHON_MAX_BUFFER,
      windowsHide: true,
      env: {
        ...process.env,
        ...runtime.env,
        PYTHONIOENCODING: 'utf-8',
        PYTHONUTF8: '1',
        PYTHONDONTWRITEBYTECODE: '1',
      },
      ...(options.signal ? { signal: options.signal } : {}),
    })
    const parsed: unknown = JSON.parse(stdout)
    if (parsed === null || typeof parsed !== 'object' || typeof (parsed as { text?: unknown }).text !== 'string') {
      throw new Error('辅助脚本没有返回文本')
    }
    return (parsed as { text: string }).text
  } catch (error) {
    if (options.signal?.aborted) {
      throw new StudioError('文档提取已取消', 'DOCUMENT_EXTRACTION_CANCELLED', 499)
    }
    if (error instanceof StudioError) throw error
    const failure = error as { code?: unknown; killed?: unknown; stderr?: unknown; message?: unknown }
    if (failure.code === 'ABORT_ERR') {
      throw new StudioError('文档提取已取消', 'DOCUMENT_EXTRACTION_CANCELLED', 499)
    }
    if (failure.killed === true) {
      throw new StudioError(`文档提取超时（${basename(path)}）`, 'DOCUMENT_EXTRACTION_TIMEOUT', 504)
    }
    const stderr = typeof failure.stderr === 'string' ? failure.stderr.trim() : ''
    const detail = stderr !== '' ? stderr.split(/\r?\n/).slice(-1)[0] : (typeof failure.message === 'string' ? failure.message : String(error))
    throw new StudioError(
      `文档提取失败（${basename(path)}）：${detail || '无法解析该 ${extension} 文件'}`,
      'DOCUMENT_EXTRACTION_FAILED',
      400,
    )
  }
}

function unsupportedType(extension: string): StudioError {
  const hints: Record<string, string> = {
    '.doc': '请先另存为 .docx',
    '.xls': '请先另存为 .xlsx',
    '.ppt': '请先另存为 .pptx',
    '.odt': '请先另存为 .docx 或 .txt',
    '.epub': '请先转换为 .txt 或 .pdf',
    '.eml': '请先转换为 .txt',
    '.msg': '请先转换为 .txt',
  }
  const hint = hints[extension] ?? '请先转换为 .txt/.md/.docx/.pdf 等受支持格式'
  return new StudioError(
    `不支持的文档类型：${extension || '（无扩展名）'}；${hint}`,
    'DOCUMENT_UNSUPPORTED_TYPE',
    400,
  )
}

export async function executeDocumentExtractor(options: DocumentExtractorOptions): Promise<DocumentExtractorResult> {
  const parsed = parseSource(options.source)
  if (parsed.paths.length === 0) {
    return { text: '', fields: { count: '0', filenames: '[]', extractor: '[]' } }
  }
  const filenames: string[] = []
  const extractors: string[] = []
  const texts: string[] = []
  for (const filePath of parsed.paths) {
    let info
    try {
      info = await stat(filePath)
    } catch (error) {
      const code = (error as { code?: unknown } | null)?.code
      if (code === 'ENOENT') {
        throw new StudioError(`文档文件不存在：${filePath}`, 'DOCUMENT_FILE_NOT_FOUND', 400)
      }
      throw new StudioError(
        `无法读取文档文件：${filePath}（${error instanceof Error ? error.message : String(error)}）`,
        'DOCUMENT_READ_FAILED',
        400,
      )
    }
    if (!info.isFile()) {
      throw new StudioError(`文档路径不是普通文件：${filePath}`, 'DOCUMENT_NOT_A_FILE', 400)
    }
    if (info.size > MAX_DOCUMENT_BYTES) {
      throw new StudioError(
        `文档过大（${Math.round(info.size / 1024 / 1024)} MB，上限 ${MAX_DOCUMENT_BYTES / 1024 / 1024} MB）：${filePath}`,
        'DOCUMENT_TOO_LARGE',
        400,
      )
    }
    const extension = extname(filePath).toLowerCase()
    filenames.push(basename(filePath))
    extractors.push(extension.startsWith('.') ? extension.slice(1) : extension || 'unknown')
    if (TEXT_EXTENSIONS.has(extension) || JSON_EXTENSIONS.has(extension) || YAML_EXTENSIONS.has(extension) || CSV_EXTENSIONS.has(extension)) {
      let bytes: Buffer
      try {
        bytes = await readFile(filePath)
      } catch (error) {
        throw new StudioError(
          `无法读取文档文件：${filePath}（${error instanceof Error ? error.message : String(error)}）`,
          'DOCUMENT_READ_FAILED',
          400,
        )
      }
      texts.push(extractTextLike(extension, bytes, filePath))
    } else if (PYTHON_EXTENSIONS.has(extension)) {
      texts.push(await extractWithPython(options, filePath, extension))
    } else {
      throw unsupportedType(extension)
    }
  }
  return {
    text: parsed.isArray ? JSON.stringify(texts) : (texts[0] ?? ''),
    fields: {
      count: String(parsed.paths.length),
      filenames: JSON.stringify(filenames),
      extractor: JSON.stringify(extractors),
    },
  }
}
