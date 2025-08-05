"use client"

import { useStreamableValue } from "ai/rsc"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { SearchResult as SearchResultType } from "@/lib/types"
import { Bot, FileText, User } from "lucide-react"

export function SearchResult({ result }: { result: SearchResultType }) {
  const [data, error, pending] = useStreamableValue(result.answerStream)

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="text-lg flex items-center">
          <User className="w-5 h-5 mr-2" />
          Tu Pregunta
        </CardTitle>
        <p className="text-gray-700 pt-2">{result.query}</p>
      </CardHeader>
      <CardContent>
        <div className="flex items-start">
          <Bot className="w-5 h-5 mr-2 flex-shrink-0 mt-1" />
          <div className="prose prose-sm max-w-full">
            {pending && <p>Buscando en los manuales...</p>}
            {error && <p className="text-red-500">Error: {error.message}</p>}
            {data}
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        <h4 className="text-sm font-semibold mr-2 flex items-center">
          <FileText className="w-4 h-4 mr-1" />
          Fuentes:
        </h4>
        {result.sources.map((source, index) => (
          <Badge key={index} variant="secondary">
            {source}
          </Badge>
        ))}
      </CardFooter>
    </Card>
  )
}
