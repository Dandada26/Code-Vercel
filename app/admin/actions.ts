"use server"

import { put } from "@vercel/blob"
import { revalidatePath } from "next/cache"
import { openai } from "@ai-sdk/openai"
import { generateEmbeddings } from "ai"
import pdf from "pdf-parse"
import { vectorDb } from "@/lib/vector-db"
import type { ManualChunk } from "@/lib/types"

// Helper function to chunk text
const chunkText = (text: string, chunkSize = 1000, overlap = 200): string[] => {
  const chunks: string[] = []
  for (let i = 0; i < text.length; i += chunkSize - overlap) {
    chunks.push(text.substring(i, i + chunkSize))
  }
  return chunks
}

export async function uploadManual(prevState: any, formData: FormData) {
  const file = formData.get("file") as File
  const title = formData.get("title") as string
  const brand = formData.get("brand") as string
  const model = formData.get("model") as string

  if (!file || file.size === 0) {
    return { success: false, message: "❌ Por favor, seleccione un archivo." }
  }
  if (!title || !brand || !model) {
    return { success: false, message: "❌ Por favor, complete todos los campos." }
  }

  try {
    // 1. Upload PDF to Vercel Blob
    console.log("Subiendo archivo a Vercel Blob...")
    const blob = await put(file.name, file, {
      access: "public",
    })
    console.log("Archivo subido:", blob.url)

    // 2. Parse the PDF content
    console.log("Procesando contenido del PDF...")
    const buffer = await file.arrayBuffer()
    const data = await pdf(Buffer.from(buffer))
    const documentText = data.text
    console.log(`PDF procesado. ${data.numpages} páginas, ${documentText.length} caracteres.`)

    // 3. Chunk the text
    const textChunks = chunkText(documentText)
    console.log(`Texto dividido en ${textChunks.length} chunks.`)

    // 4. Generate embeddings for each chunk
    console.log("Generando embeddings con OpenAI...")
    const { embeddings } = await generateEmbeddings({
      model: openai.embedding("text-embedding-3-small"),
      values: textChunks,
    })
    console.log(`${embeddings.length} embeddings generados.`)

    // 5. Prepare data for Upstash Vector DB
    const manualId = blob.pathname // Use blob pathname as a unique ID
    const vectors: ManualChunk[] = textChunks.map((chunk, index) => ({
      manual_id: manualId,
      brand: brand,
      model: model,
      chunk_index: index,
      page_content: chunk,
      embedding: embeddings[index],
    }))

    // 6. Upsert vectors into Upstash
    console.log("Guardando vectores en Upstash...")
    // Upstash recommends upserting in batches
    const batchSize = 100
    for (let i = 0; i < vectors.length; i += batchSize) {
      const batch = vectors.slice(i, i + batchSize)
      await vectorDb.upsert(
        batch.map((v) => ({
          id: `${v.manual_id}-${v.chunk_index}`,
          data: v.page_content,
          vector: v.embedding!,
          metadata: {
            manual_id: v.manual_id,
            brand: v.brand,
            model: v.model,
            chunk_index: v.chunk_index,
          },
        })),
      )
    }
    console.log("Vectores guardados exitosamente.")

    // Here you would also save the manual metadata (title, brand, blob.url, etc.) to a traditional database like Postgres.
    // For now, we'll just revalidate the path.
    revalidatePath("/admin")

    return {
      success: true,
      message: `✅ Manual "${title}" subido y procesado exitosamente.`,
    }
  } catch (error) {
    console.error("Error en el proceso de subida:", error)
    return {
      success: false,
      message: `❌ Error al subir el archivo: ${error instanceof Error ? error.message : "Error desconocido"}`,
    }
  }
}
