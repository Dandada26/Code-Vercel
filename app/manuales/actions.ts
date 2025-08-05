"use server"

import { openai } from "@ai-sdk/openai"
import { streamText } from "ai"
import { createStreamableValue } from "ai/rsc" // Corrected import path
import { vectorDb } from "@/lib/vector-db"
import type { SearchResult as SearchResultType } from "@/lib/types"

// Define a more structured state for the action
interface SearchActionState {
  searchResult?: SearchResultType
  error?: string
}

export async function searchManuals(
  prevState: SearchActionState | null,
  formData: FormData,
): Promise<SearchActionState> {
  const query = formData.get("query") as string
  if (!query || query.trim().length < 5) {
    return { error: "Por favor, introduce una pregunta más detallada." }
  }

  try {
    // 1. Get embedding for the user's query
    const { embedding } = await openai.embedding("text-embedding-3-small").embed(query)

    // 2. Query Upstash Vector DB for similar chunks
    const similarChunks = await vectorDb.query({
      vector: embedding,
      topK: 5, // Retrieve top 5 most relevant chunks
      includeMetadata: true,
    })

    // 3. Format the context for the AI model
    const context = similarChunks
      .map((chunk) => {
        const metadata = chunk.metadata as { manual_id: string; brand: string; model: string }
        return `De: ${metadata.brand} ${metadata.model} (Manual: ${metadata.manual_id})\nContenido: ${chunk.data}`
      })
      .join("\n\n---\n\n")

    // 4. Generate a response using the context
    const systemPrompt = `
      Eres un asistente experto en refrigeración de contenedores llamado "ReeferTec AI".
      Tu tarea es responder a las preguntas del usuario basándote ÚNICAMENTE en el contexto proporcionado de los manuales técnicos.
      - Responde en español.
      - Si la respuesta se encuentra en el contexto, proporciona una respuesta clara y concisa.
      - Cita la marca y el modelo del manual de donde obtuviste la información.
      - Si la respuesta no se encuentra en el contexto, di "Lo siento, no pude encontrar información sobre eso en los manuales disponibles."
      - No inventes información.
    `

    const fullPrompt = `Contexto:\n${context}\n\nPregunta del usuario: ${query}`

    const stream = createStreamableValue<string>()
    ;(async () => {
      const { textStream } = await streamText({
        model: openai("gpt-4o"),
        system: systemPrompt,
        prompt: fullPrompt,
      })

      for await (const delta of textStream) {
        stream.update(delta)
      }

      stream.done()
    })()

    return {
      searchResult: {
        query: query,
        answerStream: stream.value,
        sources: similarChunks.map((chunk) => {
          const metadata = chunk.metadata as { manual_id: string; brand: string; model: string }
          return `${metadata.brand} ${metadata.model}`
        }),
      },
    }
  } catch (error) {
    console.error("Error during search:", error)
    // Return a structured error message for the client to display
    return {
      error:
        "Hubo un error al procesar tu búsqueda. Verifica que las API keys estén configuradas correctamente y vuelve a intentarlo.",
    }
  }
}
