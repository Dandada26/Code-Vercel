"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Clock, User, Calendar, TrendingUp, Wrench, AlertTriangle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function BlogPage() {
  const [visiblePosts, setVisiblePosts] = useState(6)
  const [isLoading, setIsLoading] = useState(false)

  const featuredPost = {
    title: "Diagnóstico Avanzado de Fallas en Sistemas ThermoKing: Guía Completa 2024",
    excerpt:
      "Aprende las técnicas más efectivas para diagnosticar y solucionar las fallas más comunes en equipos ThermoKing. Incluye códigos de error, procedimientos paso a paso y consejos de expertos.",
    author: "Ing. Carlos Mendoza",
    date: "2024-01-15",
    readTime: "15 min",
    category: "Diagnóstico",
    image: "/placeholder.svg?height=400&width=800&text=ThermoKing+Diagnostic+Guide",
    tags: ["ThermoKing", "Diagnóstico", "Códigos de Error", "Reparación"],
  }

  const blogPosts = [
    {
      title: "Mantenimiento Preventivo en Contenedores Daikin: Checklist Completo",
      excerpt:
        "Lista detallada de verificaciones y procedimientos para mantener equipos Daikin en óptimas condiciones...",
      author: "Téc. María González",
      date: "2024-01-12",
      readTime: "12 min",
      category: "Mantenimiento",
      image: "/placeholder.svg?height=200&width=400&text=Daikin+Maintenance",
      tags: ["Daikin", "Mantenimiento", "Preventivo"],
    },
    {
      title: "Nuevas Tecnologías en Refrigeración Carrier: Lo Que Debes Saber",
      excerpt: "Descubre las últimas innovaciones tecnológicas de Carrier y cómo impactan en las reparaciones...",
      author: "Ing. Roberto Silva",
      date: "2024-01-10",
      readTime: "8 min",
      category: "Tecnología",
      image: "/placeholder.svg?height=200&width=400&text=Carrier+Technology",
      tags: ["Carrier", "Tecnología", "Innovación"],
    },
    {
      title: "Solución de Problemas Comunes en StarCool: Top 10 Fallas",
      excerpt: "Las 10 fallas más frecuentes en equipos StarCool y sus soluciones paso a paso...",
      author: "Téc. Ana Rodríguez",
      date: "2024-01-08",
      readTime: "10 min",
      category: "Reparación",
      image: "/placeholder.svg?height=200&width=400&text=StarCool+Problems",
      tags: ["StarCool", "Reparación", "Troubleshooting"],
    },
    {
      title: "Herramientas Esenciales para Técnicos de Refrigeración 2024",
      excerpt: "Guía completa de las herramientas más importantes que todo técnico debe tener...",
      author: "Ing. Luis Martínez",
      date: "2024-01-05",
      readTime: "6 min",
      category: "Herramientas",
      image: "/placeholder.svg?height=200&width=400&text=Essential+Tools",
      tags: ["Herramientas", "Equipamiento", "Técnicos"],
    },
    {
      title: "Interpretación de Diagramas Eléctricos en Contenedores Refrigerados",
      excerpt: "Aprende a leer e interpretar correctamente los diagramas eléctricos más complejos...",
      author: "Ing. Patricia Vega",
      date: "2024-01-03",
      readTime: "14 min",
      category: "Diagnóstico",
      image: "/placeholder.svg?height=200&width=400&text=Electrical+Diagrams",
      tags: ["Diagramas", "Eléctrico", "Diagnóstico"],
    },
    {
      title: "Seguridad en el Trabajo: Protocolos para Técnicos de Refrigeración",
      excerpt: "Protocolos de seguridad esenciales que todo técnico debe seguir durante las reparaciones...",
      author: "Ing. Miguel Torres",
      date: "2024-01-01",
      readTime: "9 min",
      category: "Seguridad",
      image: "/placeholder.svg?height=200&width=400&text=Safety+Protocols",
      tags: ["Seguridad", "Protocolos", "Prevención"],
    },
    {
      title: "Códigos de Error Más Comunes en Equipos Daikin",
      excerpt: "Guía completa de los códigos de error más frecuentes y sus soluciones...",
      author: "Ing. Pedro Ramírez",
      date: "2023-12-28",
      readTime: "7 min",
      category: "Diagnóstico",
      image: "/placeholder.svg?height=200&width=400&text=Daikin+Error+Codes",
      tags: ["Daikin", "Códigos", "Diagnóstico"],
    },
    {
      title: "Optimización de Rendimiento en Sistemas StarCool",
      excerpt: "Técnicas avanzadas para mejorar la eficiencia energética de equipos StarCool...",
      author: "Téc. Laura Jiménez",
      date: "2023-12-25",
      readTime: "11 min",
      category: "Optimización",
      image: "/placeholder.svg?height=200&width=400&text=StarCool+Optimization",
      tags: ["StarCool", "Eficiencia", "Optimización"],
    },
  ]

  const categories = [
    { name: "Diagnóstico", count: 24, icon: AlertTriangle },
    { name: "Mantenimiento", count: 18, icon: Wrench },
    { name: "Reparación", count: 32, icon: TrendingUp },
    { name: "Tecnología", count: 15, icon: TrendingUp },
    { name: "Herramientas", count: 12, icon: Wrench },
    { name: "Seguridad", count: 8, icon: AlertTriangle },
  ]

  const loadMoreArticles = async () => {
    setIsLoading(true)

    // Simular carga de datos
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setVisiblePosts((prev) => prev + 6)
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Post */}
            <Card className="mb-8 overflow-hidden">
              <div className="relative">
                <Image
                  src={featuredPost.image || "/placeholder.svg"}
                  alt={featuredPost.title}
                  width={800}
                  height={400}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-blue-600">Artículo Destacado</Badge>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    {featuredPost.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {featuredPost.date}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {featuredPost.readTime}
                  </div>
                </div>
                <CardTitle className="text-2xl leading-tight hover:text-blue-600 cursor-pointer">
                  {featuredPost.title}
                </CardTitle>
                <CardDescription className="text-base">{featuredPost.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {featuredPost.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button>Leer Artículo</Button>
                </div>
              </CardContent>
            </Card>

            {/* Blog Posts Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {blogPosts.slice(0, visiblePosts).map((post, index) => (
                <Link href={`/blog/${post.title.toLowerCase().replace(/\s+/g, "-")}`} key={index}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="relative">
                      <Image
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        width={400}
                        height={200}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-2 left-2">
                        <Badge variant="secondary">{post.category}</Badge>
                      </div>
                    </div>
                    <CardHeader>
                      <div className="flex items-center space-x-3 text-xs text-gray-600 mb-2">
                        <div className="flex items-center">
                          <User className="w-3 h-3 mr-1" />
                          {post.author}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {post.date}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {post.readTime}
                        </div>
                      </div>
                      <CardTitle className="text-lg leading-tight hover:text-blue-600">{post.title}</CardTitle>
                      <CardDescription className="text-sm">{post.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {post.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        Leer Más
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-8">
              {visiblePosts < blogPosts.length ? (
                <Button variant="outline" size="lg" onClick={loadMoreArticles} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                      Cargando...
                    </>
                  ) : (
                    `Cargar Más Artículos (${blogPosts.length - visiblePosts} restantes)`
                  )}
                </Button>
              ) : (
                <div className="text-gray-500">
                  <p>Has visto todos los artículos disponibles</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2 bg-transparent"
                    onClick={() => setVisiblePosts(6)}
                  >
                    Mostrar Solo los Primeros
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Categories */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Categorías</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {categories.map((category) => {
                    const IconComponent = category.icon
                    return (
                      <Link
                        key={category.name}
                        href={`/blog/categoria/${category.name.toLowerCase()}`}
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center">
                          <IconComponent className="w-4 h-4 mr-2 text-gray-600" />
                          <span className="text-sm font-medium">{category.name}</span>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {category.count}
                        </Badge>
                      </Link>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg text-blue-900">Newsletter Técnico</CardTitle>
                <CardDescription className="text-blue-700">
                  Recibe los mejores artículos técnicos directamente en tu email
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Input placeholder="Tu email profesional" />
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Suscribirse</Button>
                  <p className="text-xs text-blue-600">Sin spam. Solo contenido técnico de calidad.</p>
                </div>
              </CardContent>
            </Card>

            {/* Popular Tags */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tags Populares</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Daikin",
                    "ThermoKing",
                    "Carrier",
                    "StarCool",
                    "Diagnóstico",
                    "Reparación",
                    "Mantenimiento",
                    "Códigos de Error",
                    "Herramientas",
                    "Seguridad",
                  ].map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs cursor-pointer hover:bg-gray-100">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
