import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap, Crown, FileText } from "lucide-react"
import { Header } from "@/components/header"

export default function SuscripcionPage() {
  const plans = [
    {
      name: "Básico",
      price: "Gratis",
      period: "siempre",
      description: "Perfecto para técnicos que están empezando",
      icon: FileText,
      features: [
        "Acceso a 50+ manuales básicos",
        "Búsqueda por marca y modelo",
        "Artículos del blog",
        "Newsletter semanal",
        "Soporte por email",
      ],
      limitations: [
        "Sin acceso a manuales premium",
        "Descargas limitadas (5 por mes)",
        "Sin acceso a cursos",
        "Sin soporte prioritario",
      ],
      buttonText: "Comenzar Gratis",
      buttonVariant: "outline" as const,
      popular: false,
    },
    {
      name: "Profesional",
      price: "$29",
      period: "mes",
      description: "Para técnicos profesionales que necesitan acceso completo",
      icon: Zap,
      features: [
        "Acceso completo a 164+ manuales",
        "Manuales premium exclusivos",
        "Descargas ilimitadas",
        "Búsqueda avanzada con filtros",
        "Acceso a cursos online",
        "Soporte prioritario",
        "Actualizaciones en tiempo real",
        "Acceso móvil sin restricciones",
      ],
      limitations: [],
      buttonText: "Comenzar Prueba Gratis",
      buttonVariant: "default" as const,
      popular: true,
    },
    {
      name: "Empresarial",
      price: "$99",
      period: "mes",
      description: "Para talleres y empresas con múltiples técnicos",
      icon: Crown,
      features: [
        "Todo lo del plan Profesional",
        "Hasta 10 usuarios incluidos",
        "Panel de administración",
        "Reportes de uso y estadísticas",
        "Integración con sistemas internos",
        "Soporte telefónico dedicado",
        "Capacitación personalizada",
        "Descuentos en cursos grupales",
      ],
      limitations: [],
      buttonText: "Contactar Ventas",
      buttonVariant: "outline" as const,
      popular: false,
    },
  ]

  const testimonials = [
    {
      name: "Carlos Mendoza",
      role: "Técnico Senior - RefriLogistics",
      content:
        "La plataforma me ha ahorrado horas de búsqueda. Los manuales están siempre actualizados y la calidad es excelente.",
      rating: 5,
    },
    {
      name: "María González",
      role: "Supervisora Técnica - ColdChain Solutions",
      content:
        "Desde que tenemos la suscripción empresarial, nuestro equipo es mucho más eficiente. Los reportes nos ayudan a identificar áreas de mejora.",
      rating: 5,
    },
    {
      name: "Roberto Silva",
      role: "Técnico Independiente",
      content:
        "Los cursos online son fantásticos. He aprendido técnicas que no conocía y eso se refleja en la calidad de mi trabajo.",
      rating: 5,
    },
  ]

  const faqs = [
    {
      question: "¿Puedo cancelar mi suscripción en cualquier momento?",
      answer:
        "Sí, puedes cancelar tu suscripción en cualquier momento desde tu panel de usuario. No hay penalizaciones ni cargos adicionales.",
    },
    {
      question: "¿Los manuales se actualizan regularmente?",
      answer:
        "Sí, trabajamos constantemente con los fabricantes para mantener todos los manuales actualizados con las últimas versiones y modelos.",
    },
    {
      question: "¿Hay descuentos para suscripciones anuales?",
      answer:
        "Sí, ofrecemos un 20% de descuento en todas las suscripciones anuales. El descuento se aplica automáticamente al seleccionar el plan anual.",
    },
    {
      question: "¿Qué incluye el soporte prioritario?",
      answer:
        "El soporte prioritario incluye respuesta en menos de 4 horas, acceso a chat en vivo y soporte telefónico durante horario laboral.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Header />
      {/* Header */}
      <section className="py-20 px-4 text-center">
        <div className="container mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Elige el Plan Perfecto
            <span className="text-blue-600"> Para Ti</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Accede a la biblioteca más completa de manuales técnicos para contenedores refrigerados. Planes diseñados
            para técnicos individuales, profesionales y empresas.
          </p>

          {/* Pricing Toggle */}
          <div className="flex items-center justify-center mb-12">
            <div className="bg-white rounded-lg p-1 border">
              <Button variant="default" size="sm" className="mr-1">
                Mensual
              </Button>
              <Button variant="ghost" size="sm">
                Anual (20% descuento)
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => {
              const IconComponent = plan.icon
              return (
                <Card
                  key={index}
                  className={`relative ${plan.popular ? "border-blue-500 border-2 shadow-xl scale-105" : "border-gray-200"}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-blue-600 text-white px-4 py-1">
                        <Star className="w-4 h-4 mr-1" />
                        Más Popular
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center pb-8">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-blue-600" />
                    </div>
                    <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                    <CardDescription className="text-gray-600 mt-2">{plan.description}</CardDescription>
                    <div className="mt-6">
                      <div className="text-4xl font-bold text-gray-900">
                        {plan.price}
                        {plan.price !== "Gratis" && (
                          <span className="text-lg font-normal text-gray-600">/{plan.period}</span>
                        )}
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-green-700 mb-3 flex items-center">
                        <Check className="w-4 h-4 mr-2" />
                        Incluye:
                      </h4>
                      <ul className="space-y-2">
                        {plan.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start text-sm">
                            <Check className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {plan.limitations.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-500 mb-3">Limitaciones:</h4>
                        <ul className="space-y-2">
                          {plan.limitations.map((limitation, limitationIndex) => (
                            <li key={limitationIndex} className="flex items-start text-sm text-gray-500">
                              <span className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0">•</span>
                              <span>{limitation}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <Button className="w-full mt-8" variant={plan.buttonVariant} size="lg">
                      {plan.buttonText}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Comparación Detallada</h2>
          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-4 px-6 font-semibold">Características</th>
                  <th className="text-center py-4 px-6 font-semibold">Básico</th>
                  <th className="text-center py-4 px-6 font-semibold bg-blue-50">Profesional</th>
                  <th className="text-center py-4 px-6 font-semibold">Empresarial</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-4 px-6">Manuales disponibles</td>
                  <td className="text-center py-4 px-6">50+</td>
                  <td className="text-center py-4 px-6 bg-blue-50">164+</td>
                  <td className="text-center py-4 px-6">164+</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 px-6">Descargas mensuales</td>
                  <td className="text-center py-4 px-6">5</td>
                  <td className="text-center py-4 px-6 bg-blue-50">Ilimitadas</td>
                  <td className="text-center py-4 px-6">Ilimitadas</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 px-6">Acceso a cursos</td>
                  <td className="text-center py-4 px-6">❌</td>
                  <td className="text-center py-4 px-6 bg-blue-50">✅</td>
                  <td className="text-center py-4 px-6">✅</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 px-6">Soporte prioritario</td>
                  <td className="text-center py-4 px-6">❌</td>
                  <td className="text-center py-4 px-6 bg-blue-50">✅</td>
                  <td className="text-center py-4 px-6">✅</td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 px-6">Usuarios incluidos</td>
                  <td className="text-center py-4 px-6">1</td>
                  <td className="text-center py-4 px-6 bg-blue-50">1</td>
                  <td className="text-center py-4 px-6">10</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Lo Que Dicen Nuestros Usuarios</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Preguntas Frecuentes</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para Comenzar?</h2>
          <p className="text-xl mb-8 opacity-90">Únete a más de 2,500 técnicos que ya confían en nuestra plataforma</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
              Comenzar Prueba Gratis
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
            >
              Contactar Ventas
            </Button>
          </div>
          <p className="text-sm opacity-75 mt-4">Prueba gratis por 14 días. Sin tarjeta de crédito requerida.</p>
        </div>
      </section>
    </div>
  )
}
