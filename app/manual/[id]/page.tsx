"use client"

import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Download, Star, FileText, Eye, ZoomIn, ZoomOut, Maximize2 } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { useState } from "react"
import Image from "next/image"

// Datos simulados de manuales
const manualsData = {
  "1": {
    id: 1,
    title: "Daikin ZEAS Series - Manual de Servicio Completo",
    brand: "Daikin",
    model: "ZEAS-400",
    type: "Manual de Servicio",
    year: "2023",
    pages: 156,
    downloads: 1250,
    rating: 4.8,
    premium: false,
    description:
      "Manual completo de servicio para equipos Daikin ZEAS Series, incluyendo diagramas eléctricos y procedimientos de diagnóstico.",
    content:
      "Este manual técnico proporciona información detallada sobre instalación, mantenimiento y reparación de equipos Daikin ZEAS Series. Incluye diagramas eléctricos, especificaciones técnicas, procedimientos de diagnóstico y solución de problemas comunes.",
    downloadUrl: "/manuales/daikin-zeas-400-service-manual.pdf",
    pdfPages: [
      "/placeholder.svg?height=800&width=600&text=Página+1+-+Portada+Daikin+ZEAS",
      "/placeholder.svg?height=800&width=600&text=Página+2+-+Índice+General",
      "/placeholder.svg?height=800&width=600&text=Página+3+-+Especificaciones+Técnicas",
      "/placeholder.svg?height=800&width=600&text=Página+4+-+Diagramas+Eléctricos",
      "/placeholder.svg?height=800&width=600&text=Página+5+-+Procedimientos+Mantenimiento",
    ],
    tableOfContents: [
      { page: 1, title: "Introducción y Seguridad" },
      { page: 15, title: "Especificaciones Técnicas" },
      { page: 28, title: "Instalación" },
      { page: 45, title: "Operación" },
      { page: 67, title: "Mantenimiento" },
      { page: 89, title: "Diagnóstico y Solución de Problemas" },
      { page: 120, title: "Diagramas Eléctricos" },
      { page: 145, title: "Lista de Repuestos" },
    ],
  },
  "2": {
    id: 2,
    title: "ThermoKing SLXi - Diagnóstico Avanzado",
    brand: "ThermoKing",
    model: "SLXi-300",
    type: "Guía de Diagnóstico",
    year: "2023",
    pages: 89,
    downloads: 890,
    rating: 4.9,
    premium: true,
    description:
      "Guía especializada en diagnóstico avanzado para equipos ThermoKing SLXi con códigos de error y soluciones.",
    content:
      "Guía completa de diagnóstico para equipos ThermoKing SLXi, incluyendo códigos de error, procedimientos de solución y herramientas de diagnóstico avanzado.",
    downloadUrl: "/manuales/thermoking-slxi-diagnostic-guide.pdf",
    pdfPages: [
      "/placeholder.svg?height=800&width=600&text=Página+1+-+ThermoKing+SLXi+Diagnóstico",
      "/placeholder.svg?height=800&width=600&text=Página+2+-+Códigos+de+Error",
      "/placeholder.svg?height=800&width=600&text=Página+3+-+Procedimientos+Diagnóstico",
      "/placeholder.svg?height=800&width=600&text=Página+4+-+Herramientas+Especiales",
    ],
    tableOfContents: [
      { page: 1, title: "Introducción al Diagnóstico" },
      { page: 12, title: "Códigos de Error" },
      { page: 35, title: "Procedimientos de Diagnóstico" },
      { page: 58, title: "Herramientas Especiales" },
      { page: 75, title: "Casos de Estudio" },
    ],
  },
}

export default function ManualPage({ params }: { params: { id: string } }) {
  const manual = manualsData[params.id as keyof typeof manualsData]
  const [currentPage, setCurrentPage] = useState(0)
  const [zoom, setZoom] = useState(100)
  const [isFullscreen, setIsFullscreen] = useState(false)

  if (!manual) {
    notFound()
  }

  const handleDownload = () => {
    if (manual.premium) {
      window.location.href = "/suscripcion"
    } else {
      // Simular descarga
      const link = document.createElement("a")
      link.href = manual.downloadUrl
      link.download = `${manual.title}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  const nextPage = () => {
    if (currentPage < manual.pdfPages.length - 1) {
      setCurrentPage(currentPage + 1)
    }
  }

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1)
    }
  }

  const zoomIn = () => {
    if (zoom < 200) {
      setZoom(zoom + 25)
    }
  }

  const zoomOut = () => {
    if (zoom > 50) {
      setZoom(zoom - 25)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-blue-600">
            Inicio
          </Link>
          <span>/</span>
          <Link href="/manuales" className="hover:text-blue-600">
            Manuales
          </Link>
          <span>/</span>
          <span className="text-gray-900">{manual.title}</span>
        </div>

        {/* Back Button */}
        <Link href="/manuales" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a Manuales
        </Link>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content - Document Viewer */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Badge variant="secondary">{manual.brand}</Badge>
                    {manual.premium && <Badge className="bg-yellow-500">Premium</Badge>}
                    <div className="flex items-center text-sm text-gray-600">
                      <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                      {manual.rating}
                    </div>
                  </div>
                </div>

                <CardTitle className="text-2xl leading-tight mb-2">{manual.title}</CardTitle>
                <CardDescription className="text-base">{manual.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <Tabs defaultValue="viewer" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="viewer">Visor de Documento</TabsTrigger>
                    <TabsTrigger value="details">Detalles</TabsTrigger>
                    <TabsTrigger value="contents">Índice</TabsTrigger>
                  </TabsList>

                  <TabsContent value="viewer" className="space-y-4">
                    {manual.premium ? (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
                        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <FileText className="w-8 h-8 text-yellow-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-yellow-800 mb-2">Contenido Premium</h3>
                        <p className="text-yellow-700 mb-4">
                          Este manual requiere una suscripción premium para ver el contenido completo.
                        </p>
                        <Button onClick={handleDownload} className="bg-yellow-500 hover:bg-yellow-600">
                          Obtener Acceso Premium
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* PDF Viewer Controls */}
                        <div className="flex items-center justify-between bg-gray-100 p-3 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm" onClick={prevPage} disabled={currentPage === 0}>
                              ← Anterior
                            </Button>
                            <span className="text-sm text-gray-600">
                              Página {currentPage + 1} de {manual.pdfPages.length}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={nextPage}
                              disabled={currentPage === manual.pdfPages.length - 1}
                            >
                              Siguiente →
                            </Button>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm" onClick={zoomOut} disabled={zoom <= 50}>
                              <ZoomOut className="w-4 h-4" />
                            </Button>
                            <span className="text-sm text-gray-600 min-w-[60px] text-center">{zoom}%</span>
                            <Button variant="outline" size="sm" onClick={zoomIn} disabled={zoom >= 200}>
                              <ZoomIn className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => setIsFullscreen(!isFullscreen)}>
                              <Maximize2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        {/* PDF Page Display */}
                        <div className="border rounded-lg overflow-hidden bg-white">
                          <div className="flex justify-center p-4" style={{ backgroundColor: "#f5f5f5" }}>
                            <div
                              className="shadow-lg"
                              style={{
                                transform: `scale(${zoom / 100})`,
                                transformOrigin: "top center",
                              }}
                            >
                              <Image
                                src={manual.pdfPages[currentPage] || "/placeholder.svg"}
                                alt={`Página ${currentPage + 1} del manual ${manual.title}`}
                                width={600}
                                height={800}
                                className="border border-gray-300"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Page Navigation */}
                        <div className="flex justify-center space-x-2">
                          {manual.pdfPages.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setCurrentPage(index)}
                              className={`w-8 h-8 text-xs rounded ${
                                currentPage === index
                                  ? "bg-blue-600 text-white"
                                  : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                              }`}
                            >
                              {index + 1}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="details" className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-3">Detalles Técnicos</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Marca:</span>
                            <span className="font-medium">{manual.brand}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Modelo:</span>
                            <span className="font-medium">{manual.model}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Tipo:</span>
                            <span className="font-medium">{manual.type}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Año:</span>
                            <span className="font-medium">{manual.year}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Páginas:</span>
                            <span className="font-medium">{manual.pages}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-900 mb-3">Estadísticas</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Download className="w-4 h-4 mr-2 text-gray-600" />
                              <span className="text-gray-600">Descargas:</span>
                            </div>
                            <span className="font-medium">{manual.downloads.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 mr-2 text-gray-600" />
                              <span className="text-gray-600">Valoración:</span>
                            </div>
                            <span className="font-medium">{manual.rating}/5</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Eye className="w-4 h-4 mr-2 text-gray-600" />
                              <span className="text-gray-600">Vistas:</span>
                            </div>
                            <span className="font-medium">{(manual.downloads * 3).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-6">
                      <h3 className="font-semibold text-gray-900 mb-3">Descripción Detallada</h3>
                      <p className="text-gray-700 leading-relaxed">{manual.content}</p>
                    </div>
                  </TabsContent>

                  <TabsContent value="contents" className="space-y-4">
                    <h3 className="font-semibold text-gray-900 mb-4">Índice de Contenidos</h3>
                    <div className="space-y-2">
                      {manual.tableOfContents.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                          onClick={() => {
                            // Simular navegación a página específica
                            const pageIndex = Math.floor((item.page - 1) / (manual.pages / manual.pdfPages.length))
                            setCurrentPage(Math.min(pageIndex, manual.pdfPages.length - 1))
                          }}
                        >
                          <span className="font-medium text-gray-900">{item.title}</span>
                          <span className="text-sm text-gray-500">Página {item.page}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Download Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Descargar Manual
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">{manual.premium ? "Premium" : "Gratis"}</div>
                    <p className="text-sm text-gray-600">
                      {manual.premium ? "Requiere suscripción" : "Descarga inmediata"}
                    </p>
                  </div>

                  <Button
                    onClick={handleDownload}
                    className="w-full"
                    size="lg"
                    variant={manual.premium ? "default" : "outline"}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {manual.premium ? "Obtener Premium" : "Descargar PDF"}
                  </Button>

                  {manual.premium && (
                    <p className="text-xs text-gray-500 text-center">Incluye acceso a todos los manuales premium</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Related Manuals */}
            <Card>
              <CardHeader>
                <CardTitle>Manuales Relacionados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Link href="/manual/1" className="block p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="font-medium text-sm">Daikin ZEAS - Instalación</div>
                    <div className="text-xs text-gray-600">Manual de Instalación</div>
                  </Link>
                  <Link href="/manual/2" className="block p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="font-medium text-sm">Daikin ZEAS - Mantenimiento</div>
                    <div className="text-xs text-gray-600">Guía de Mantenimiento</div>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Support */}
            <Card>
              <CardHeader>
                <CardTitle>¿Necesitas Ayuda?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Si tienes problemas con la visualización o necesitas soporte técnico.
                </p>
                <Link href="/contacto">
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Contactar Soporte
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
