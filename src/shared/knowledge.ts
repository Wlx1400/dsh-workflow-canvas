/** Shared knowledge-base contracts (P2 local knowledge base, lexical retrieval v1). */

export interface KnowledgeBaseSummary {
  id: string
  name: string
  description: string
  createdAt: string
  updatedAt: string
  documentCount: number
  chunkCount: number
}

export interface KnowledgeDocumentSummary {
  id: string
  title: string
  chars: number
  chunks: number
  createdAt: string
}

export interface KnowledgeBaseDetail extends KnowledgeBaseSummary {
  documents: KnowledgeDocumentSummary[]
}

export interface KnowledgeHit {
  documentId: string
  title: string
  /** 0-based chunk index within the document. */
  chunkIndex: number
  text: string
  score: number
}

export interface KnowledgeQueryResult {
  kbId: string
  kbName: string
  query: string
  topK: number
  totalChunks: number
  hits: KnowledgeHit[]
  tookMs: number
}
