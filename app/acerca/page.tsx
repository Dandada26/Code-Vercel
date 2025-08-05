import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Target, Award, TrendingUp, FileText, Globe, Shield, Zap } from "lucide-react"
import Image from "next/image"

export default function AcercaPage() {
  const stats = [
    { number: "164+", label: "Manuales Técnicos", icon: FileText },
    { number: "2,500+", label: "Técnicos Registrados", icon: Users },
    { number: "15K+", label: "Descargas Mensuales", icon: TrendingUp },
    { number: "4", label: "Marcas Principales", icon: Award },
  ]

  const values = [
    {
      icon: Target,
      title: "Precisión Técnica",
      description: "Información técnica precisa y actualizada para profesionales del sector.",
    },
    {
      icon: Globe,
      title: "Accesibilidad Global",
      description: "Plataforma disponible 24/7 desde cualquier lugar del mundo.",
    },
    {
      icon: Shield,
      title: "Confiabilidad",
      description: "Contenido verificado y respaldado por fabricantes oficiales.",
    },
    {
      icon: Zap,
      title: "Innovación Continua",
      description: "Constantemente mejorando para ofrecer la mejor experiencia.",
    },
  ]

  const team = [
    {
      name: "Carlos Mendoza",
      role: "Director Técnico",
      experience: "15+ años en refrigeración industrial",
      image: "/placeholder.svg?height=200&width=200&text=Carlos+Mendoza",
    },
    {
      name: "María González",
      role: "Jefa de Contenidos",
      experience: "Especialista en documentación técnica",
      image: "/placeholder.svg?height=200&width=200&text=María+González",
    },
    {
      name: "Roberto Silva",
      role: "Ingeniero de Sistemas",
      experience: "Experto en plataformas digitales",
      image: "/placeholder.svg?height=200&width=200&text=Roberto+Silva",
    },
  ]

  const timeline = [
    {
      year: "2020",
      title: "Fundación",
      description: "Inicio del proyecto con los primeros 50 manuales de Daikin y ThermoKing.",
    },
    {
      year: "2021",
      title: "Expansión",
      description: "Incorporación de manuales StarCool y Carrier. Lanzamiento del blog técnico.",
    },
    {
      year: "2022",
      title: "Crecimiento",
      description: "Alcanzamos 1,000 usuarios registrados y lanzamos la suscripción premium.",
    },
    {
      year: "2023",
      title: "Consolidación",
      description: "Más de 150 manuales disponibles y 2,000 técnicos en la comunidad.",
    },
    {
      year: "2024",
      title: "Innovación",
      description: "Lanzamiento de cursos online y panel de administración avanzado.",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Acerca de ReeferTec</h1>
            <p className="text-xl mb-8 opacity-90">
              Somos la plataforma líder en manuales técnicos para contenedores refrigerados, dedicada a empoderar a
              técnicos profesionales con información precisa y actualizada.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Fundada en 2020
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Madrid, España
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Equipo Internacional
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Nuestra Misión</h2>
              <p className="text-xl text-gray-600">
                Democratizar el acceso a información técnica especializada para profesionales de la refrigeración
                industrial en todo el mundo.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">¿Por qué ReeferTec?</h3>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Nacimos de la necesidad real de técnicos especializados que perdían horas valiosas buscando manuales
                    actualizados y confiables para equipos de refrigeración.
                  </p>
                  <p>
                    Nuestra plataforma centraliza toda la información técnica esencial, desde manuales de servicio hasta
                    guías de diagnóstico, en un solo lugar accesible y organizado.
                  </p>
                  <p>
                    Trabajamos directamente con fabricantes como Daikin, ThermoKing, StarCool y Carrier para garantizar
                    que nuestro contenido esté siempre actualizado.
                  </p>
                </div>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Nuestro Compromiso</h4>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">Contenido técnico verificado y actualizado</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">Plataforma intuitiva y fácil de usar</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">Soporte técnico especializado</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">Comunidad activa de profesionales</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nuestros Valores</h2>
            <p className="text-xl text-gray-600">
              Los principios que guían nuestro trabajo y definen nuestra cultura empresarial.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-blue-600" />
                    </div>
                    <CardTitle className="text-lg">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nuestro Equipo</h2>
            <p className="text-xl text-gray-600">
              Profesionales apasionados por la tecnología y la refrigeración industrial.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={200}
                    height={200}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-blue-600 font-medium">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">{member.experience}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nuestra Historia</h2>
            <p className="text-xl text-gray-600">
              El camino que nos ha llevado a ser líderes en manuales técnicos especializados.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200"></div>

              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-center mb-8 ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="text-blue-600 border-blue-600">
                            {item.year}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 text-sm">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para Unirte a Nuestra Comunidad?</h2>
          <p className="text-xl mb-8 opacity-90">
            Únete a más de 2,500 técnicos profesionales que ya confían en ReeferTec.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
              Comenzar Gratis
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
            >
              Contactar Equipo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
