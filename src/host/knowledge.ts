/**
 * Local knowledge base (P2): JSON-file storage + deterministic chunking +
 * BM25 lexical retrieval. No embeddings, no external dependencies.
 *
 * Layout (under `<dataDir>/knowledge/`):
 *   - index.json: `{ version: 1, bases: KnowledgeBaseSummary[] }`
 *   - <kbId>.json: one file per knowledge base holding every document with
 *     its pre-computed chunks.
 *
 * All writes are atomic (temp file + rename). Fault tolerance:
 *   - missing/corrupt index.json  -> quarantined best-effort, list returns [];
 *   - missing/corrupt <kbId>.json -> quarantined best-effort, entry dropped
 *     from the index, reported as KB_NOT_FOUND / KB_CORRUPT (404).
 * Workflow/runs storage is never touched.
 *
 * Retrieval (v1, lexical): BM25 with k1=1.5, b=0.75,
 * idf = ln(1 + (N - df + 0.5)/(df + 0.5)). Tokens: latin/digit words
 * (lowercased, length >= 2) plus CJK character bigrams (single-char CJK runs
 * yield single-char tokens). Query tokens are deduplicated. Only chunks with
 * score > 0 are returned; hits are sorted by score desc with a stable
 * (document order, chunk index) tie-break. See docs/KNOWLEDGE.md.
 */
import { promises as fs } from 'node:fs'
import path from 'node:path'

import { StudioError } from './errors'
import type {
  KnowledgeBaseDetail,
  KnowledgeBaseSummary,
  KnowledgeDocumentSummary,
  KnowledgeHit,
  KnowledgeQueryResult,
} from '../shared/knowledge'

/** IDs (knowledge base and document) must match this shape. */
const ID_RE = /^[A-Za-z0-9_-]{1,80}$/
const KB_NAME_MAX = 120
const KB_DESC_MAX = 500
const DOC_TITLE_MAX = 200
const DOC_TEXT_MAX = 300_000
const DEFAULT_DOC_TITLE = '未命名文档'
const TITLE_FROM_FIRST_LINE = 60

/** Chunking: target ~450 chars per chunk with ~80 chars of overlap. */
export const CHUNK_TARGET = 450
export const CHUNK_OVERLAP = 80

/** BM25 parameters. */
export const BM25_K1 = 1.5
export const BM25_B = 0.75

/** Query defaults: topK default 3 clamped to 1..10; score threshold default 0. */
export const DEFAULT_TOPK = 3
export const TOPK_MIN = 1
export const TOPK_MAX = 10

/** Hit text is truncated to 1200 chars (with a trailing '…'). */
export const HIT_TEXT_MAX = 1200

interface StoredChunk {
  index: number
  text: string
}

interface StoredDocument {
  id: string
  title: string
  text: string
  chars: number
  chunks: StoredChunk[]
  createdAt: string
}

interface StoredBase {
  version: 1
  id: string
  name: string
  description: string
  createdAt: string
  updatedAt: string
  documents: StoredDocument[]
}

interface KnowledgeIndex {
  version: 1
  bases: KnowledgeBaseSummary[]
}

export interface KnowledgeStore {
  listBases(): Promise<KnowledgeBaseSummary[]>
  createBase(input: { name: unknown; description?: unknown }): Promise<{ base: KnowledgeBaseSummary; bases: KnowledgeBaseSummary[] }>
  getBase(id: string): Promise<KnowledgeBaseDetail>
  deleteBase(id: string): Promise<{ bases: KnowledgeBaseSummary[] }>
  addDocument(input: { kbId: string; title?: unknown; text: unknown }): Promise<{ base: KnowledgeBaseDetail }>
  deleteDocument(input: { kbId: string; docId: string }): Promise<{ base: KnowledgeBaseDetail }>
  query(input: { kbId: string; query: unknown; topK?: unknown; scoreThreshold?: unknown }): Promise<KnowledgeQueryResult>
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function nowIso(): string {
  return new Date().toISOString()
}

function randSuffix(length: number): string {
  let out = ''
  while (out.length < length) out += Math.random().toString(36).slice(2)
  return out.slice(0, length)
}

async function writeAtomic(file: string, text: string): Promise<void> {
  await fs.mkdir(path.dirname(file), { recursive: true })
  const tmp = `${file}.${process.pid}.${Date.now()}.${randSuffix(6)}.tmp`
  await fs.writeFile(tmp, text, 'utf8')
  await fs.rename(tmp, file)
}

function requireId(value: unknown, label: string): string {
  if (typeof value !== 'string' || !ID_RE.test(value)) {
    throw new StudioError(`${label}不合法（须匹配 ^[A-Za-z0-9_-]{1,80}$）`, 'INVALID_REQUEST', 400)
  }
  return value
}

function cleanSummary(value: unknown): KnowledgeBaseSummary | null {
  if (!isRecord(value) || !ID_RE.test(String(value.id ?? ''))) return null
  if (typeof value.name !== 'string') return null
  const documentCount = typeof value.documentCount === 'number' && Number.isFinite(value.documentCount) ? value.documentCount : 0
  const chunkCount = typeof value.chunkCount === 'number' && Number.isFinite(value.chunkCount) ? value.chunkCount : 0
  return {
    id: String(value.id),
    name: value.name,
    description: typeof value.description === 'string' ? value.description : '',
    createdAt: typeof value.createdAt === 'string' ? value.createdAt : '',
    updatedAt: typeof value.updatedAt === 'string' ? value.updatedAt : '',
    documentCount,
    chunkCount,
  }
}

/** Deterministic ordering: updatedAt desc, then name asc, then id asc. */
function sortSummaries(bases: KnowledgeBaseSummary[]): KnowledgeBaseSummary[] {
  return [...bases].sort((a, b) =>
    (a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : 0)
    || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)
    || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
}

/**
 * Split text into chunks of ~CHUNK_TARGET chars with ~CHUNK_OVERLAP chars of
 * overlap. Deterministic: the window end is `start + CHUNK_TARGET` (or the
 * text end); the chunk then ends at the LAST boundary inside the window —
 * a newline or sentence-ending punctuation (。！？!?…；;.) — searching
 * backwards from the window end; without any boundary the window is cut
 * hard. The next chunk starts CHUNK_OVERLAP chars before the split (never
 * at or before the previous start, so the loop always progresses). Chunks
 * are trimmed; empty-after-trim chunks are dropped and remaining indices
 * are renumbered so chunkIndex stays contiguous from 0.
 */
export function chunkText(text: string): StoredChunk[] {
  const SENTENCE_ENDS = new Set(['。', '！', '？', '!', '?', '…', '；', ';', '.'])
  const chunks: StoredChunk[] = []
  const len = text.length
  let start = 0
  while (start < len) {
    const end = Math.min(start + CHUNK_TARGET, len) // exclusive window end
    let split = end - 1
    if (end < len) {
      for (let i = end - 1; i > start; i--) {
        const ch = text[i]
        if (ch === '\n' || SENTENCE_ENDS.has(ch)) { split = i; break }
      }
    }
    const trimmed = text.slice(start, split + 1).trim()
    if (trimmed !== '') chunks.push({ index: chunks.length, text: trimmed })
    // This window already reached the end of the document: stop here. Without
    // this, the overlap would move `start` backwards into the final chunk and
    // emit a series of shrinking tail chunks.
    if (end >= len) break
    let next = split + 1 - CHUNK_OVERLAP
    if (next <= start) next = start + 1
    start = next
  }
  return chunks
}

const LATIN_WORD_RE = /[a-z0-9]{2,}/g
const CJK_RUN_RE = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+/g

/**
 * Tokenize for BM25: latin/digit words (lowercased, length >= 2) plus CJK
 * runs split into character bigrams; a single-char CJK run yields that char
 * as a token. Mixed latin+CJK text produces both kinds.
 */
export function tokenize(text: string): string[] {
  const lower = text.toLowerCase()
  const tokens: string[] = []
  for (const match of lower.matchAll(LATIN_WORD_RE)) tokens.push(match[0])
  for (const match of lower.matchAll(CJK_RUN_RE)) {
    const run = match[0]
    if (run.length === 1) { tokens.push(run); continue }
    for (let i = 0; i + 1 < run.length; i++) tokens.push(run.slice(i, i + 2))
  }
  return tokens
}

function clampTopK(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return DEFAULT_TOPK
  return Math.min(TOPK_MAX, Math.max(TOPK_MIN, Math.floor(value)))
}

function validateThreshold(value: unknown): number {
  if (value === undefined || value === null) return 0
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new StudioError('scoreThreshold 必须是 >= 0 的数字', 'INVALID_REQUEST', 400)
  }
  return value
}

function truncateHitText(text: string): string {
  return text.length > HIT_TEXT_MAX ? `${text.slice(0, HIT_TEXT_MAX)}…` : text
}

/** BM25 over one knowledge base's chunks; returns hits sorted deterministically. */
function bm25Search(
  documents: { id: string; title: string }[],
  chunksByDoc: StoredChunk[][],
  queryTokens: string[],
  topK: number,
  threshold: number,
): KnowledgeHit[] {
  const corpus: { order: number; docOrder: number; docId: string; title: string; chunkIndex: number; text: string; tf: Map<string, number>; length: number }[] = []
  documents.forEach((doc, docOrder) => {
    for (const chunk of chunksByDoc[docOrder] ?? []) {
      const tokens = tokenize(chunk.text)
      const tf = new Map<string, number>()
      for (const token of tokens) tf.set(token, (tf.get(token) ?? 0) + 1)
      corpus.push({ order: corpus.length, docOrder, docId: doc.id, title: doc.title, chunkIndex: chunk.index, text: chunk.text, tf, length: tokens.length })
    }
  })
  const total = corpus.length
  if (total === 0 || queryTokens.length === 0) return []
  // Document length for BM25 is the token count of the chunk.
  const totalTokens = corpus.reduce((sum, entry) => sum + entry.length, 0)
  const avgdl = totalTokens > 0 ? totalTokens / total : 1
  const df = new Map<string, number>()
  for (const token of queryTokens) df.set(token, 0)
  for (const entry of corpus) {
    for (const token of queryTokens) {
      if (entry.tf.has(token)) df.set(token, (df.get(token) ?? 0) + 1)
    }
  }
  const scored: { hit: KnowledgeHit; order: number }[] = []
  for (const entry of corpus) {
    let score = 0
    for (const token of queryTokens) {
      const tf = entry.tf.get(token)
      if (tf === undefined) continue
      const docFreq = df.get(token) ?? 0
      const idf = Math.log(1 + (total - docFreq + 0.5) / (docFreq + 0.5))
      const denominator = tf + BM25_K1 * (1 - BM25_B + BM25_B * (entry.length / avgdl))
      score += idf * (tf * (BM25_K1 + 1)) / denominator
    }
    if (score <= 0 || score < threshold) continue
    scored.push({
      order: entry.order,
      hit: { documentId: entry.docId, title: entry.title, chunkIndex: entry.chunkIndex, text: truncateHitText(entry.text), score },
    })
  }
  // Score desc; ties broken by corpus position (document order, then chunk
  // order) so repeated identical queries always return identical results.
  scored.sort((a, b) => (b.hit.score - a.hit.score) || (a.order - b.order))
  return scored.slice(0, topK).map((entry) => entry.hit)
}

/**
 * Character-level fallback for CJK queries that produce no BM25 hits — most
 * notably single-character queries, which cannot match the bigram index.
 * Scores are the total occurrences of the query's CJK characters per chunk.
 * Only called when BM25 returned zero hits, so normal bigram ranking is
 * untouched.
 */
function cjkFallbackSearch(
  documents: { id: string; title: string }[],
  chunksByDoc: StoredChunk[][],
  query: string,
  topK: number,
  threshold: number,
): KnowledgeHit[] {
  // Only a single CJK character query uses the fallback. Multi-character
  // queries keep pure BM25 semantics (so unrelated phrases still return no
  // hits even if one character happens to occur in a chunk).
  const queryChars = Array.from(query.trim())
  if (queryChars.length !== 1 || !/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/.test(queryChars[0])) return []
  const chars = queryChars
  const scored: { hit: KnowledgeHit; order: number }[] = []
  let order = 0
  documents.forEach((doc, docOrder) => {
    for (const chunk of chunksByDoc[docOrder] ?? []) {
      let score = 0
      for (const ch of chars) {
        score += chunk.text.split(ch).length - 1
      }
      if (score > 0 && score >= threshold) {
        scored.push({
          order,
          hit: { documentId: doc.id, title: doc.title, chunkIndex: chunk.index, text: truncateHitText(chunk.text), score },
        })
      }
      order += 1
    }
  })
  scored.sort((a, b) => (b.hit.score - a.hit.score) || (a.order - b.order))
  return scored.slice(0, topK).map((entry) => entry.hit)
}

/**
 * Create the knowledge store for one data directory. Each call reads/writes
 * `<dataDir>/knowledge/` independently; no workflow/runs data is touched.
 */
export function createKnowledgeStore(dataDir: string): KnowledgeStore {
  const knowledgeDir = path.join(dataDir, 'knowledge')
  const indexPath = path.join(knowledgeDir, 'index.json')
  const kbPath = (id: string): string => path.join(knowledgeDir, `${id}.json`)

  async function quarantine(file: string): Promise<void> {
    try {
      const stamp = nowIso().replace(/[:.]/g, '-')
      const ext = path.extname(file)
      const base = file.slice(0, file.length - ext.length)
      await fs.rename(file, `${base}.invalid-${stamp}${ext}`)
    } catch { /* best effort */ }
  }

  /** Read the index; missing -> []; corrupt/invalid -> quarantined, []. */
  async function readIndex(): Promise<KnowledgeBaseSummary[]> {
    let text: string
    try {
      text = (await fs.readFile(indexPath, 'utf8')).replace(/^\uFEFF/, '')
    } catch {
      return []
    }
    try {
      const parsed: unknown = JSON.parse(text)
      if (!isRecord(parsed) || parsed.version !== 1 || !Array.isArray(parsed.bases)) throw new Error('bad index shape')
      return parsed.bases.map(cleanSummary).filter((entry): entry is KnowledgeBaseSummary => entry !== null)
    } catch {
      await quarantine(indexPath)
      return []
    }
  }

  async function writeIndex(bases: KnowledgeBaseSummary[]): Promise<void> {
    const index: KnowledgeIndex = { version: 1, bases }
    await writeAtomic(indexPath, JSON.stringify(index, null, 2))
  }

  function isStoredDocument(value: unknown): value is StoredDocument {
    if (!isRecord(value)) return false
    if (typeof value.id !== 'string' || value.id === '') return false
    if (typeof value.title !== 'string' || typeof value.text !== 'string') return false
    if (typeof value.chars !== 'number' || !Number.isFinite(value.chars)) return false
    if (!Array.isArray(value.chunks)) return false
    return value.chunks.every((chunk) => isRecord(chunk) && typeof chunk.index === 'number' && typeof chunk.text === 'string')
  }

  /**
   * Read one knowledge base file. Missing -> KB_NOT_FOUND (404).
   * Corrupt/invalid -> quarantined best-effort, entry dropped from the
   * index, reported as KB_CORRUPT (404).
   */
  async function loadBase(id: string): Promise<StoredBase> {
    let text: string
    try {
      text = (await fs.readFile(kbPath(id), 'utf8')).replace(/^\uFEFF/, '')
    } catch (error) {
      if ((error as NodeJS.ErrnoException | undefined)?.code === 'ENOENT') {
        throw new StudioError(`知识库不存在：${id}`, 'KB_NOT_FOUND', 404)
      }
      throw error
    }
    let parsed: StoredBase
    try {
      const candidate: unknown = JSON.parse(text)
      if (!isRecord(candidate) || candidate.version !== 1 || typeof candidate.id !== 'string'
        || typeof candidate.name !== 'string' || !Array.isArray(candidate.documents)
        || !candidate.documents.every(isStoredDocument)) {
        throw new Error('bad knowledge base shape')
      }
      parsed = candidate as unknown as StoredBase
    } catch (error) {
      await quarantine(kbPath(id))
      await dropFromIndex(id)
      const reason = error instanceof Error ? error.message : String(error)
      throw new StudioError(`知识库文件损坏，已隔离：${reason}`, 'KB_CORRUPT', 404)
    }
    return parsed
  }

  async function dropFromIndex(id: string): Promise<void> {
    try {
      const bases = await readIndex()
      const remaining = bases.filter((entry) => entry.id !== id)
      if (remaining.length !== bases.length) await writeIndex(remaining)
    } catch { /* best effort */ }
  }

  function summarize(base: StoredBase): KnowledgeBaseSummary {
    return {
      id: base.id,
      name: base.name,
      description: base.description,
      createdAt: base.createdAt,
      updatedAt: base.updatedAt,
      documentCount: base.documents.length,
      chunkCount: base.documents.reduce((sum, doc) => sum + doc.chunks.length, 0),
    }
  }

  function toDetail(base: StoredBase): KnowledgeBaseDetail {
    return {
      ...summarize(base),
      documents: base.documents.map((doc): KnowledgeDocumentSummary => ({
        id: doc.id,
        title: doc.title,
        chars: doc.chars,
        chunks: doc.chunks.length,
        createdAt: doc.createdAt,
      })),
    }
  }

  /** Write the base file and refresh its index summary (both atomic). */
  async function persistBase(base: StoredBase): Promise<void> {
    await writeAtomic(kbPath(base.id), JSON.stringify(base, null, 2))
    const bases = await readIndex()
    const summary = summarize(base)
    const existing = bases.findIndex((entry) => entry.id === base.id)
    if (existing === -1) bases.push(summary)
    else bases[existing] = summary
    await writeIndex(bases)
  }

  async function uniqueId(prefix: string, taken: Set<string>): Promise<string> {
    for (;;) {
      const id = `${prefix}-${Date.now().toString(36)}-${randSuffix(4)}`
      if (taken.has(id)) continue
      try {
        await fs.access(kbPath(id))
        taken.add(id)
        continue
      } catch {
        return id
      }
    }
  }

  return {
    async listBases() {
      return sortSummaries(await readIndex())
    },

    async createBase({ name, description }) {
      if (typeof name !== 'string' || name.trim() === '') {
        throw new StudioError('知识库名称不能为空', 'INVALID_REQUEST', 400)
      }
      const cleanDescription = description === undefined || description === null
        ? ''
        : typeof description === 'string' ? description.trim() : (() => { throw new StudioError('description 必须是字符串', 'INVALID_REQUEST', 400) })()
      const bases = await readIndex()
      const taken = new Set(bases.map((entry) => entry.id))
      const id = await uniqueId('kb', taken)
      const createdAt = nowIso()
      const base: StoredBase = {
        version: 1,
        id,
        name: name.trim().slice(0, KB_NAME_MAX),
        description: cleanDescription.slice(0, KB_DESC_MAX),
        createdAt,
        updatedAt: createdAt,
        documents: [],
      }
      await writeAtomic(kbPath(id), JSON.stringify(base, null, 2))
      const next = [...bases, summarize(base)]
      await writeIndex(next)
      return { base: summarize(base), bases: sortSummaries(next) }
    },

    async getBase(id) {
      requireId(id, '知识库 id')
      return toDetail(await loadBase(id))
    },

    async deleteBase(id) {
      requireId(id, '知识库 id')
      const bases = await readIndex()
      const known = bases.some((entry) => entry.id === id)
      let fileExists = true
      try {
        await fs.access(kbPath(id))
      } catch {
        fileExists = false
      }
      if (!known && !fileExists) throw new StudioError(`知识库不存在：${id}`, 'KB_NOT_FOUND', 404)
      try {
        await fs.unlink(kbPath(id))
      } catch (error) {
        if ((error as NodeJS.ErrnoException | undefined)?.code !== 'ENOENT') throw error
      }
      const remaining = bases.filter((entry) => entry.id !== id)
      await writeIndex(remaining)
      return { bases: sortSummaries(remaining) }
    },

    async addDocument({ kbId, title, text }) {
      requireId(kbId, '知识库 id')
      if (typeof text !== 'string') throw new StudioError('缺少 args.text', 'INVALID_REQUEST', 400)
      if (text.length > DOC_TEXT_MAX) {
        throw new StudioError(`文档正文超出上限（最多 ${DOC_TEXT_MAX} 字符，当前 ${text.length}）`, 'KNOWLEDGE_TEXT_TOO_LARGE', 400)
      }
      const body = text.trim()
      if (body === '') throw new StudioError('文档正文不能为空', 'INVALID_REQUEST', 400)
      const base = await loadBase(kbId)
      let cleanTitle: string
      if (typeof title === 'string' && title.trim() !== '') {
        cleanTitle = title.trim().slice(0, DOC_TITLE_MAX)
      } else {
        if (title !== undefined && title !== null && typeof title !== 'string') {
          throw new StudioError('title 必须是字符串', 'INVALID_REQUEST', 400)
        }
        const firstLine = (body.split('\n')[0] ?? '').trim()
        cleanTitle = (firstLine === '' ? DEFAULT_DOC_TITLE : firstLine.slice(0, TITLE_FROM_FIRST_LINE)).slice(0, DOC_TITLE_MAX)
      }
      const taken = new Set(base.documents.map((doc) => doc.id))
      const docId = await uniqueId('doc', taken)
      const document: StoredDocument = {
        id: docId,
        title: cleanTitle,
        text: body,
        chars: body.length,
        chunks: chunkText(body),
        createdAt: nowIso(),
      }
      base.documents.push(document)
      base.updatedAt = nowIso()
      await persistBase(base)
      return { base: toDetail(base) }
    },

    async deleteDocument({ kbId, docId }) {
      requireId(kbId, '知识库 id')
      requireId(docId, '文档 id')
      const base = await loadBase(kbId)
      const index = base.documents.findIndex((doc) => doc.id === docId)
      if (index === -1) throw new StudioError(`文档不存在：${docId}`, 'KNOWLEDGE_DOC_NOT_FOUND', 404)
      base.documents.splice(index, 1)
      base.updatedAt = nowIso()
      await persistBase(base)
      return { base: toDetail(base) }
    },

    async query({ kbId, query, topK, scoreThreshold }) {
      requireId(kbId, '知识库 id')
      if (typeof query !== 'string') throw new StudioError('缺少 args.query', 'INVALID_REQUEST', 400)
      const cleanQuery = query.trim()
      if (cleanQuery === '') throw new StudioError('查询不能为空', 'INVALID_REQUEST', 400)
      const effectiveTopK = clampTopK(topK)
      const threshold = validateThreshold(scoreThreshold)
      const startedAt = Date.now()
      const base = await loadBase(kbId)
      const queryTokens = [...new Set(tokenize(cleanQuery))]
      let hits = bm25Search(
        base.documents.map((doc) => ({ id: doc.id, title: doc.title })),
        base.documents.map((doc) => doc.chunks),
        queryTokens,
        effectiveTopK,
        threshold,
      )
      if (hits.length === 0) {
        hits = cjkFallbackSearch(
          base.documents.map((doc) => ({ id: doc.id, title: doc.title })),
          base.documents.map((doc) => doc.chunks),
          cleanQuery,
          effectiveTopK,
          threshold,
        )
      }
      return {
        kbId: base.id,
        kbName: base.name,
        query: cleanQuery,
        topK: effectiveTopK,
        totalChunks: base.documents.reduce((sum, doc) => sum + doc.chunks.length, 0),
        hits,
        tookMs: Date.now() - startedAt,
      }
    },
  }
}
