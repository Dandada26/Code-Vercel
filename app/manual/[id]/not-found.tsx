import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { FileText, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-md mx-auto">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Manual No Encontrado</h1>
          <p className="text-gray-600 mb-8">El manual que buscas no existe o ha sido movido.</p>
          <div className="space-y-3">
            <Link href="/manuales">
              <Button className="w-full">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver a Manuales
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" className="w-full bg-transparent">
                Ir al Inicio
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
