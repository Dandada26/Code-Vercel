import type { StreamableValue } from "ai/rsc"

export interface SearchResult {
  query: string
  answerStream: StreamableValue<string>
  sources: string[]
}

export interface ManualMetadata {
  manual_id: string
  brand: string
  model: string
  file_name: string
  blob_url: string
}
