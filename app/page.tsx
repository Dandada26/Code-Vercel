"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Download, Star, Users, FileText, Wrench, Thermometer, Gauge, Zap, Table } from "lucide-react"

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")

  const brands = [
    { name: "Daikin", count: 245, logo: "/placeholder.svg?height=60&width=120" },
    { name: "ThermoKing", count: 189, logo: "/placeholder.svg?height=60&width=120" },
    { name: "StarCool", count: 156, logo: "/placeholder.svg?height=60&width=120" },
    { name: "Carrier", count: 134, logo: "/placeholder.svg?height=60&width=120" },
    { name: "Mitsubishi", count: 98, logo: "/placeholder.svg?height=60&width=120" },
    { name: "Sabroe", count: 87, logo: "/placeholder.svg?height=60&width=120" },
    { name: "Bitzer", count: 76, logo: "/placeholder.svg?height=60&width=120" },
    { name: "Copeland", count: 65, logo: "/placeholder.svg?height=60&width=120" },
  ]

  const tools = [
    {
      title: "Conversión de Amperaje",
      description: "Convierte entre diferentes unidades de corriente eléctrica",
      icon: Zap,
      href: "/herramientas#amperage",
    },
    {
      title: "Conversión de Presión",
      description: "Convierte entre PSI, Bar, kPa y otras unidades de presión",
      icon: Gauge,
      href: "/herramientas#pressure",
    },
    {
      title: "Conversión de Temperatura",
      description: "Convierte entre Celsius, Fahrenheit y Kelvin",
      icon: Thermometer,
      href: "/herramientas#temperature",
    },
    {
      title: "Tabla P-T Refrigerantes",
      description: "Tabla presión-temperatura para refrigerantes",
      icon: Table,
      href: "/herramientas#pt-table",
    },
  ]

  const featuredManuals = [
    {
      id: 1,
      title: "Manual de Servicio Daikin ZEAS",
      brand: "Daikin",
      model: "ZEAS 150-300",
      rating: 4.8,
      downloads: 1234,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 2,
      title: "ThermoKing SLXi Troubleshooting",
      brand: "ThermoKing",
      model: "SLXi 200/300/400",
      rating: 4.9,
      downloads: 987,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 3,
      title: "Carrier Transicold X4 Series",
      brand: "Carrier",
      model: "X4 7300/7500",
      rating: 4.7,
      downloads: 756,
      image: "/placeholder.svg?height=200&width=300",
    },
  ]

  const stats = [
    { label: "Manuales", value: "1,200+", icon: FileText },
    { label: "Técnicos", value: "15,000+", icon: Users },
    { label: "Descargas", value: "50,000+", icon: Download },
    { label: "Herramientas", value: "25+", icon: Wrench },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">Manuales Técnicos de Refrigeración</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Encuentra manuales técnicos, diagramas y especificaciones para contenedores refrigerados y equipos de
            refrigeración industrial
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Buscar por marca, modelo o código..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 text-lg"
                />
              </div>
              <Button size="lg" className="h-12 px-8">
                Buscar Manuales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <stat.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Marcas Principales</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {brands.map((brand) => (
              <Card key={brand.name} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <img
                    src={brand.logo || "/placeholder.svg"}
                    alt={brand.name}
                    className="h-12 mx-auto mb-4 object-contain"
                  />
                  <h3 className="font-semibold mb-2">{brand.name}</h3>
                  <Badge variant="secondary">{brand.count} manuales</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Herramientas Técnicas</h2>
            <p className="text-xl text-gray-600">Calculadoras y conversores especializados para técnicos</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {tools.map((tool, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <tool.icon className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle className="text-lg">{tool.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{tool.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Button asChild size="lg">
              <Link href="/herramientas">Explorar Todas las Herramientas</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Manuals */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Manuales Destacados</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredManuals.map((manual) => (
              <Card key={manual.id} className="hover:shadow-lg transition-shadow">
                <div className="aspect-video relative overflow-hidden rounded-t-lg">
                  <img
                    src={manual.image || "/placeholder.svg"}
                    alt={manual.title}
                    className="object-cover w-full h-full"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{manual.brand}</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{manual.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{manual.title}</CardTitle>
                  <CardDescription>{manual.model}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Download className="h-4 w-4" />
                      {manual.downloads} descargas
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Ver Manual
                      </Button>
                      <Button size="sm">Descargar PDF</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
