import { Index } from "@upstash/vector"
import type { ManualMetadata } from "./types"

if (!process.env.UPSTASH_VECTOR_REST_URL || !process.env.UPSTASH_VECTOR_REST_TOKEN) {
  throw new Error("Upstash environment variables are not set.")
}

export const vectorDb = new Index<ManualMetadata>({
  url: process.env.UPSTASH_VECTOR_REST_URL,
  token: process.env.UPSTASH_VECTOR_REST_TOKEN,
})
