"use client"

import { CardDescription } from "@/components/ui/card"
import { useState, useEffect } from "react"
import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { SearchResult } from "@/components/search-result"
import { SearchResultSkeleton } from "@/components/search-result-skeleton"
import { searchManuals } from "./actions"
import { SubmitButton } from "@/components/ui/submit-button"
import {
  Search,
  Download,
  Star,
  Lock,
  FileText,
  Eye,
  Filter,
  ChevronDown,
  ChevronUp,
  Calendar,
  BookOpen,
  FileQuestion,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import Image from "next/image"

export default function ManualesPage() {
  const searchParams = useSearchParams()
  const initialSearch = searchParams.get("search") || ""

  const [searchTerm, setSearchTerm] = useState(initialSearch)
  const [selectedBrand, setSelectedBrand] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedYear, setSelectedYear] = useState("all")
  const [selectedLanguage, setSelectedLanguage] = useState("all")
  const [minPages, setMinPages] = useState([0])
  const [maxPages, setMaxPages] = useState([500])
  const [minRating, setMinRating] = useState([0])
  const [showPremiumOnly, setShowPremiumOnly] = useState(false)
  const [showFreeOnly, setShowFreeOnly] = useState(false)
  const [sortBy, setSortBy] = useState("relevance")
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [state, formAction, isPending] = useActionState(searchManuals, null)

  useEffect(() => {
    if (initialSearch) {
      setShowResults(true)
    }
  }, [initialSearch])

  const brands = [
    {
      name: "Daikin",
      logo: "/placeholder.svg?height=60&width=120&text=Daikin",
      color: "bg-blue-600 hover:bg-blue-700",
      textColor: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      name: "ThermoKing",
      logo: "/placeholder.svg?height=60&width=120&text=ThermoKing",
      color: "bg-red-600 hover:bg-red-700",
      textColor: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
    },
    {
      name: "StarCool",
      logo: "/placeholder.svg?height=60&width=120&text=StarCool",
      color: "bg-green-600 hover:bg-green-700",
      textColor: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      name: "Carrier",
      logo: "/placeholder.svg?height=60&width=120&text=Carrier",
      color: "bg-orange-600 hover:bg-orange-700",
      textColor: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
    },
  ]

  const manuals = [
    {
      id: 1,
      title: "Daikin ZEAS Series - Manual de Servicio Completo",
      brand: "Daikin",
      model: "ZEAS-400",
      code: "DK-ZEAS-400-SM",
      type: "Manual de Servicio",
      year: "2023",
      language: "Español",
      pages: 156,
      downloads: 1250,
      rating: 4.8,
      premium: false,
      description:
        "Manual completo de servicio para equipos Daikin ZEAS Series, incluyendo diagramas eléctricos y procedimientos de diagnóstico.",
      pdfUrl: "/placeholder.svg?height=800&width=600&text=Daikin+ZEAS+Manual+PDF",
      content:
        "Este manual técnico proporciona información detallada sobre instalación, mantenimiento y reparación de equipos Daikin ZEAS Series...",
    },
    {
      id: 2,
      title: "ThermoKing SLXi - Diagnóstico Avanzado",
      brand: "ThermoKing",
      model: "SLXi-300",
      code: "TK-SLXI-300-DG",
      type: "Guía de Diagnóstico",
      year: "2023",
      language: "Inglés",
      pages: 89,
      downloads: 890,
      rating: 4.9,
      premium: true,
      description:
        "Guía especializada en diagnóstico avanzado para equipos ThermoKing SLXi con códigos de error y soluciones.",
      pdfUrl: "/placeholder.svg?height=800&width=600&text=ThermoKing+SLXi+Manual+PDF",
      content:
        "Guía completa de diagnóstico para equipos ThermoKing SLXi, incluyendo códigos de error y procedimientos...",
    },
    {
      id: 3,
      title: "Carrier Vector 1950 - Reparación Completa",
      brand: "Carrier",
      model: "Vector 1950",
      code: "CR-V1950-RM",
      type: "Manual de Reparación",
      year: "2024",
      language: "Español",
      pages: 203,
      downloads: 2100,
      rating: 4.7,
      premium: false,
      description: "Manual detallado de reparación para Carrier Vector 1950, incluyendo procedimientos paso a paso.",
      pdfUrl: "/placeholder.svg?height=800&width=600&text=Carrier+Vector+Manual+PDF",
      content: "Manual completo de reparación para equipos Carrier Vector 1950 con diagramas detallados...",
    },
    {
      id: 4,
      title: "StarCool SCR-500 - Instalación y Configuración",
      brand: "StarCool",
      model: "SCR-500",
      code: "SC-SCR500-IG",
      type: "Manual de Instalación",
      year: "2022",
      language: "Español",
      pages: 67,
      downloads: 445,
      rating: 4.6,
      premium: true,
      description: "Guía completa de instalación y configuración inicial para equipos StarCool SCR-500.",
      pdfUrl: "/placeholder.svg?height=800&width=600&text=StarCool+SCR+Manual+PDF",
      content: "Procedimientos detallados de instalación para equipos StarCool SCR-500...",
    },
    {
      id: 5,
      title: "Daikin Reefer Container - Mantenimiento Preventivo",
      brand: "Daikin",
      model: "RC-Series",
      code: "DK-RC-MAINT",
      type: "Guía de Mantenimiento",
      year: "2024",
      language: "Español",
      pages: 124,
      downloads: 1680,
      rating: 4.8,
      premium: false,
      description: "Procedimientos de mantenimiento preventivo para contenedores refrigerados Daikin RC-Series.",
      pdfUrl: "/placeholder.svg?height=800&width=600&text=Daikin+RC+Maintenance+PDF",
      content: "Guía completa de mantenimiento preventivo para contenedores Daikin RC-Series...",
    },
    {
      id: 6,
      title: "ThermoKing Precedent - Códigos de Error",
      brand: "ThermoKing",
      model: "Precedent",
      code: "TK-PREC-EC",
      type: "Guía de Diagnóstico",
      year: "2021",
      language: "Inglés",
      pages: 45,
      downloads: 756,
      rating: 4.5,
      premium: true,
      description: "Lista completa de códigos de error y procedimientos de solución para ThermoKing Precedent.",
      pdfUrl: "/placeholder.svg?height=800&width=600&text=ThermoKing+Precedent+Codes+PDF",
      content: "Códigos de error completos y procedimientos de diagnóstico para ThermoKing Precedent...",
    },
    {
      id: 7,
      title: "StarCool Advanced Series - Manual Técnico",
      brand: "StarCool",
      model: "AS-800",
      code: "SC-AS800-TM",
      type: "Manual de Servicio",
      year: "2024",
      language: "Español",
      pages: 178,
      downloads: 623,
      rating: 4.7,
      premium: false,
      description: "Manual técnico completo para equipos StarCool Advanced Series AS-800.",
      pdfUrl: "/placeholder.svg?height=800&width=600&text=StarCool+AS800+Manual+PDF",
      content: "Manual técnico detallado para equipos StarCool AS-800...",
    },
    {
      id: 8,
      title: "Carrier Transicold X4 - Guía de Operación",
      brand: "Carrier",
      model: "X4-7500",
      code: "CR-X4-7500-OG",
      type: "Guía de Operación",
      year: "2020",
      language: "Inglés",
      pages: 92,
      downloads: 834,
      rating: 4.6,
      premium: true,
      description: "Guía completa de operación para equipos Carrier Transicold X4-7500.",
      pdfUrl: "/placeholder.svg?height=800&width=600&text=Carrier+X4+Operation+PDF",
      content: "Guía de operación detallada para equipos Carrier X4-7500...",
    },
  ]

  const filteredManuals = manuals.filter((manual) => {
    const matchesSearch =
      searchTerm === "" ||
      manual.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      manual.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      manual.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      manual.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      manual.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesBrand = selectedBrand === "all" || manual.brand === selectedBrand
    const matchesType = selectedType === "all" || manual.type === selectedType
    const matchesYear = selectedYear === "all" || manual.year === selectedYear
    const matchesLanguage = selectedLanguage === "all" || manual.language === selectedLanguage
    const matchesPages = manual.pages >= minPages[0] && manual.pages <= maxPages[0]
    const matchesRating = manual.rating >= minRating[0]
    const matchesPremium =
      (!showPremiumOnly && !showFreeOnly) || (showPremiumOnly && manual.premium) || (showFreeOnly && !manual.premium)

    return (
      matchesSearch &&
      matchesBrand &&
      matchesType &&
      matchesYear &&
      matchesLanguage &&
      matchesPages &&
      matchesRating &&
      matchesPremium
    )
  })

  // Sorting logic
  const sortedManuals = [...filteredManuals].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return Number.parseInt(b.year) - Number.parseInt(a.year)
      case "oldest":
        return Number.parseInt(a.year) - Number.parseInt(b.year)
      case "rating":
        return b.rating - a.rating
      case "downloads":
        return b.downloads - a.downloads
      case "pages":
        return b.pages - a.pages
      case "alphabetical":
        return a.title.localeCompare(b.title)
      default:
        return 0
    }
  })

  const handleSearch = () => {
    setShowResults(true)
  }

  const handleBrandSelect = (brandName: string) => {
    setSelectedBrand(brandName)
    setShowResults(true)
    setSearchTerm("")
  }

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedBrand("all")
    setSelectedType("all")
    setSelectedYear("all")
    setSelectedLanguage("all")
    setMinPages([0])
    setMaxPages([500])
    setMinRating([0])
    setShowPremiumOnly(false)
    setShowFreeOnly(false)
    setSortBy("relevance")
    setShowResults(false)
  }

  const selectedBrandInfo = brands.find((brand) => brand.name === selectedBrand)
  const availableYears = [...new Set(manuals.map((m) => m.year))].sort().reverse()

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight">Búsqueda Inteligente de Manuales</h1>
          <p className="text-lg text-gray-600 mt-2">
            ¿Tienes una pregunta técnica? Escríbela y nuestra IA buscará la respuesta en todos los manuales.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Search className="w-6 h-6 mr-2" />
                Realizar una Consulta
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form action={formAction} className="space-y-4">
                <div>
                  <Input
                    id="query"
                    name="query"
                    type="search"
                    placeholder="Ej: ¿Cuál es la presión de aceite para un compresor Carrier 06D?"
                    className="text-base p-6"
                    required
                    minLength={5}
                  />
                </div>
                <SubmitButton className="w-full text-lg py-6">Buscar Respuesta</SubmitButton>
              </form>
            </CardContent>
          </Card>

          <div className="mt-8">
            {isPending && <SearchResultSkeleton />}
            {state?.error && (
              <Card className="bg-red-50 border-red-200 text-red-800">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="w-6 h-6 mr-2" />
                    Error en la Búsqueda
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{state.error}</p>
                </CardContent>
              </Card>
            )}
            {state?.searchResult && <SearchResult result={state.searchResult} />}
            {!isPending && !state && (
              <div className="text-center mt-12 text-gray-500">
                <FileQuestion className="w-16 h-16 mx-auto mb-4" />
                <p className="text-lg">Los resultados de tu búsqueda aparecerán aquí.</p>
              </div>
            )}
          </div>
        </div>

        <div className="container mx-auto px-4 py-8 mt-12">
          {/* Brand Selection Buttons */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-center mb-6">Selecciona una Marca</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {brands.map((brand) => (
                <Card
                  key={brand.name}
                  className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                    selectedBrand === brand.name ? `${brand.bgColor} ${brand.borderColor} border-2` : "hover:scale-105"
                  }`}
                  onClick={() => handleBrandSelect(brand.name)}
                >
                  <CardContent className="p-6 text-center">
                    <Image
                      src={brand.logo || "/placeholder.svg"}
                      alt={brand.name}
                      width={120}
                      height={60}
                      className="mx-auto mb-3"
                    />
                    <h3 className={`font-semibold ${selectedBrand === brand.name ? brand.textColor : "text-gray-900"}`}>
                      {brand.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {manuals.filter((m) => m.brand === brand.name).length} manuales
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            {selectedBrand !== "all" && selectedBrandInfo && (
              <div
                className={`${selectedBrandInfo.bgColor} ${selectedBrandInfo.borderColor} border rounded-lg p-4 mb-4`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Image
                      src={selectedBrandInfo.logo || "/placeholder.svg"}
                      alt={selectedBrandInfo.name}
                      width={60}
                      height={30}
                      className="mr-3"
                    />
                    <div>
                      <h3 className={`font-semibold ${selectedBrandInfo.textColor}`}>
                        Buscando en {selectedBrandInfo.name}
                      </h3>
                      <p className="text-sm text-gray-600">{sortedManuals.length} manuales encontrados</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Cambiar Marca
                  </Button>
                </div>
              </div>
            )}

            {/* Basic Filters */}
            <div className="grid md:grid-cols-5 gap-4 mb-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder={
                      selectedBrand !== "all"
                        ? `Buscar modelo o código en ${selectedBrand}...`
                        : "Buscar por título, modelo, código o descripción..."
                    }
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value)
                      if (e.target.value.trim()) {
                        setShowResults(true)
                      }
                    }}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        handleSearch()
                      }
                    }}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                <SelectTrigger>
                  <SelectValue placeholder="Marca" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las marcas</SelectItem>
                  <SelectItem value="Daikin">Daikin</SelectItem>
                  <SelectItem value="ThermoKing">ThermoKing</SelectItem>
                  <SelectItem value="StarCool">StarCool</SelectItem>
                  <SelectItem value="Carrier">Carrier</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los tipos</SelectItem>
                  <SelectItem value="Manual de Servicio">Manual de Servicio</SelectItem>
                  <SelectItem value="Guía de Diagnóstico">Guía de Diagnóstico</SelectItem>
                  <SelectItem value="Manual de Reparación">Manual de Reparación</SelectItem>
                  <SelectItem value="Manual de Instalación">Manual de Instalación</SelectItem>
                  <SelectItem value="Guía de Mantenimiento">Guía de Mantenimiento</SelectItem>
                  <SelectItem value="Guía de Operación">Guía de Operación</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger>
                  <SelectValue placeholder="Año" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los años</SelectItem>
                  {availableYears.map((year) => (
                    <SelectItem key={year} value={year}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Advanced Filters */}
            <Collapsible open={showAdvancedFilters} onOpenChange={setShowAdvancedFilters}>
              <CollapsibleTrigger asChild>
                <Button variant="outline" size="sm" className="mb-4 bg-transparent">
                  <Filter className="w-4 h-4 mr-2" />
                  Filtros Avanzados
                  {showAdvancedFilters ? (
                    <ChevronUp className="w-4 h-4 ml-2" />
                  ) : (
                    <ChevronDown className="w-4 h-4 ml-2" />
                  )}
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-6 p-4 bg-gray-50 rounded-lg">
                  {/* Language Filter */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Idioma</label>
                    <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                      <SelectTrigger>
                        <SelectValue placeholder="Idioma" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos los idiomas</SelectItem>
                        <SelectItem value="Español">Español</SelectItem>
                        <SelectItem value="Inglés">Inglés</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Pages Range */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Número de Páginas: {minPages[0]} - {maxPages[0]}
                    </label>
                    <div className="space-y-2">
                      <div>
                        <span className="text-xs text-gray-500">Mínimo: {minPages[0]}</span>
                        <Slider value={minPages} onValueChange={setMinPages} max={500} step={10} className="mt-1" />
                      </div>
                      <div>
                        <span className="text-xs text-gray-500">Máximo: {maxPages[0]}</span>
                        <Slider value={maxPages} onValueChange={setMaxPages} max={500} step={10} className="mt-1" />
                      </div>
                    </div>
                  </div>

                  {/* Rating Filter */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Valoración Mínima: {minRating[0].toFixed(1)} ⭐
                    </label>
                    <Slider value={minRating} onValueChange={setMinRating} max={5} step={0.1} className="mt-2" />
                  </div>
                </div>

                {/* Premium/Free Filters */}
                <div className="flex items-center space-x-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="premium-only" checked={showPremiumOnly} onCheckedChange={setShowPremiumOnly} />
                    <label htmlFor="premium-only" className="text-sm font-medium text-gray-700">
                      Solo Premium
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="free-only" checked={showFreeOnly} onCheckedChange={setShowFreeOnly} />
                    <label htmlFor="free-only" className="text-sm font-medium text-gray-700">
                      Solo Gratuitos
                    </label>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>

            {/* Results Info and Sort */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Badge variant="secondary" className="text-sm">
                  {sortedManuals.length} manuales encontrados
                </Badge>
                {searchTerm && (
                  <span className="text-sm text-gray-600">
                    Resultados para: "<strong>{searchTerm}</strong>"
                  </span>
                )}
                {selectedBrand !== "all" && !searchTerm && (
                  <span className="text-sm text-gray-600">
                    Mostrando todos los manuales de <strong>{selectedBrand}</strong>
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Ordenar por" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevancia</SelectItem>
                    <SelectItem value="newest">Más Reciente</SelectItem>
                    <SelectItem value="oldest">Más Antiguo</SelectItem>
                    <SelectItem value="rating">Mejor Valorado</SelectItem>
                    <SelectItem value="downloads">Más Descargado</SelectItem>
                    <SelectItem value="pages">Más Páginas</SelectItem>
                    <SelectItem value="alphabetical">A-Z</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm" onClick={handleSearch}>
                  <Filter className="w-4 h-4 mr-2" />
                  Buscar
                </Button>
                {(selectedBrand !== "all" ||
                  selectedType !== "all" ||
                  searchTerm ||
                  selectedYear !== "all" ||
                  selectedLanguage !== "all" ||
                  minPages[0] > 0 ||
                  maxPages[0] < 500 ||
                  minRating[0] > 0 ||
                  showPremiumOnly ||
                  showFreeOnly) && (
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Limpiar Filtros
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Results or All Manuals */}
          {showResults || searchTerm || selectedBrand !== "all" ? (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">
                  {selectedBrand !== "all"
                    ? `Manuales de ${selectedBrand}`
                    : searchTerm
                      ? `Resultados de búsqueda`
                      : "Todos los Manuales"}
                </h2>
              </div>

              {/* Search Results List */}
              <div className="space-y-4">
                {sortedManuals.map((manual) => {
                  const brandInfo = brands.find((b) => b.name === manual.brand)
                  return (
                    <Card key={manual.id} className="hover:shadow-lg transition-shadow">
                      <div className="grid md:grid-cols-4 gap-6 p-6">
                        {/* Document Preview */}
                        <div className="md:col-span-1">
                          <div className="bg-gray-100 rounded-lg p-4 text-center">
                            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                            <div className="text-sm font-medium text-gray-700">{manual.type}</div>
                            <div className="text-xs text-gray-500">{manual.pages} páginas</div>
                            <div className="text-xs text-gray-500 mt-1">Código: {manual.code}</div>
                            <div className="flex items-center justify-center mt-2 text-xs text-gray-500">
                              <Calendar className="w-3 h-3 mr-1" />
                              {manual.year}
                            </div>
                            <div className="flex items-center justify-center mt-1 text-xs text-gray-500">
                              <BookOpen className="w-3 h-3 mr-1" />
                              {manual.language}
                            </div>
                          </div>
                        </div>

                        {/* Document Info */}
                        <div className="md:col-span-2">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <Badge
                                variant="secondary"
                                className={brandInfo ? `${brandInfo.bgColor} ${brandInfo.textColor}` : ""}
                              >
                                {manual.brand}
                              </Badge>
                              {manual.premium && (
                                <Badge className="bg-yellow-500">
                                  <Lock className="w-3 h-3 mr-1" />
                                  Premium
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                              {manual.rating}
                            </div>
                          </div>

                          <Link href={`/manual/${manual.id}`}>
                            <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 cursor-pointer mb-2">
                              {manual.title}
                            </h3>
                          </Link>

                          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{manual.description}</p>

                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span>Modelo: {manual.model}</span>
                            <span>Código: {manual.code}</span>
                            <span>Año: {manual.year}</span>
                            <span>Idioma: {manual.language}</span>
                            <div className="flex items-center">
                              <Download className="w-3 h-3 mr-1" />
                              {manual.downloads.toLocaleString()}
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="md:col-span-1 flex flex-col justify-center space-y-2">
                          <Link href={`/manual/${manual.id}`}>
                            <Button variant="outline" size="sm" className="w-full bg-transparent">
                              <Eye className="w-4 h-4 mr-2" />
                              Ver Manual
                            </Button>
                          </Link>
                          <Button
                            size="sm"
                            variant={manual.premium ? "default" : "outline"}
                            className={`w-full ${manual.premium ? "bg-yellow-500 hover:bg-yellow-600" : ""}`}
                            onClick={() => {
                              if (manual.premium) {
                                window.location.href = "/suscripcion"
                              } else {
                                // Simular descarga
                                const link = document.createElement("a")
                                link.href = `/manuales/download/${manual.id}`
                                link.download = `${manual.title}.pdf`
                                link.click()
                              }
                            }}
                          >
                            <Download className="w-4 h-4 mr-2" />
                            {manual.premium ? "Premium" : "Descargar"}
                          </Button>
                        </div>
                      </div>
                    </Card>
                  )
                })}
              </div>
            </div>
          ) : (
            /* Default Grid View */
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedManuals.map((manual) => {
                const brandInfo = brands.find((b) => b.name === manual.brand)
                return (
                  <Card key={manual.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <Link href={`/manual/${manual.id}`}>
                      <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                          <Badge
                            variant="secondary"
                            className={brandInfo ? `${brandInfo.bgColor} ${brandInfo.textColor}` : ""}
                          >
                            {manual.brand}
                          </Badge>
                          <div className="flex items-center space-x-2">
                            {manual.premium && (
                              <Badge className="bg-yellow-500">
                                <Lock className="w-3 h-3 mr-1" />
                                Premium
                              </Badge>
                            )}
                            <div className="flex items-center text-sm text-gray-600">
                              <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                              {manual.rating}
                            </div>
                          </div>
                        </div>
                        <CardTitle className="text-lg leading-tight">{manual.title}</CardTitle>
                        <CardDescription>
                          <div className="flex items-center justify-between text-sm">
                            <span>{manual.model}</span>
                            <span>{manual.year}</span>
                          </div>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 mb-4 line-clamp-3">{manual.description}</p>

                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <div className="flex items-center">
                            <FileText className="w-4 h-4 mr-1" />
                            {manual.pages} páginas
                          </div>
                          <div className="flex items-center">
                            <Download className="w-4 h-4 mr-1" />
                            {manual.downloads.toLocaleString()}
                          </div>
                        </div>

                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline" className="text-xs">
                            {manual.type}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {manual.language}
                          </Badge>
                        </div>

                        <Button
                          size="sm"
                          variant={manual.premium ? "default" : "outline"}
                          className={`w-full ${manual.premium ? "bg-yellow-500 hover:bg-yellow-600" : ""}`}
                          onClick={(e) => {
                            e.preventDefault()
                            if (manual.premium) {
                              window.location.href = "/suscripcion"
                            } else {
                              // Simular descarga
                              const link = document.createElement("a")
                              link.href = `/manuales/download/${manual.id}`
                              link.download = `${manual.title}.pdf`
                              link.click()
                            }
                          }}
                        >
                          {manual.premium ? "Acceso Premium" : "Descargar Gratis"}
                        </Button>
                      </CardContent>
                    </Link>
                  </Card>
                )
              })}
            </div>
          )}

          {/* Empty State */}
          {sortedManuals.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No se encontraron manuales</h3>
              <p className="text-gray-600 mb-4">
                No hay manuales que coincidan con los filtros seleccionados. Intenta ajustar los criterios de búsqueda.
              </p>
              <Button variant="outline" onClick={clearFilters}>
                Limpiar Todos los Filtros
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
