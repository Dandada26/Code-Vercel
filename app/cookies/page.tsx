import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Política de Cookies</h1>
          <p className="text-gray-600 mb-8">Última actualización: 22 de enero de 2024</p>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>¿Qué son las Cookies?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Las cookies son pequeños archivos de texto que se almacenan en su dispositivo cuando visita nuestro
                  sitio web. Nos ayudan a mejorar su experiencia, recordar sus preferencias y proporcionar contenido
                  personalizado.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tipos de Cookies que Utilizamos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">1. Cookies Esenciales</h4>
                  <p className="text-gray-700 mb-2">Necesarias para el funcionamiento básico del sitio.</p>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>Gestión de sesiones de usuario</li>
                    <li>Seguridad y autenticación</li>
                    <li>Funcionalidad del carrito de compras</li>
                    <li>Preferencias de idioma</li>
                  </ul>
                  <p className="text-sm text-gray-600 mt-2">
                    <strong>Duración:</strong> Sesión o hasta 1 año
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">2. Cookies de Análisis</h4>
                  <p className="text-gray-700 mb-2">
                    Nos ayudan a entender cómo los usuarios interactúan con nuestro sitio.
                  </p>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>
                      <strong>Google Analytics:</strong> Estadísticas de uso y rendimiento
                    </li>
                    <li>Páginas más visitadas</li>
                    <li>Tiempo de permanencia</li>
                    <li>Rutas de navegación</li>
                  </ul>
                  <p className="text-sm text-gray-600 mt-2">
                    <strong>Duración:</strong> Hasta 2 años
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">3. Cookies de Publicidad</h4>
                  <p className="text-gray-700 mb-2">Utilizadas para mostrar anuncios relevantes.</p>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>
                      <strong>Google AdSense:</strong> Anuncios personalizados
                    </li>
                    <li>Seguimiento de conversiones</li>
                    <li>Remarketing</li>
                    <li>Medición de efectividad publicitaria</li>
                  </ul>
                  <p className="text-sm text-gray-600 mt-2">
                    <strong>Duración:</strong> Hasta 2 años
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">4. Cookies de Funcionalidad</h4>
                  <p className="text-gray-700 mb-2">Mejoran la funcionalidad y personalización.</p>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>Recordar preferencias de usuario</li>
                    <li>Configuración de tema (claro/oscuro)</li>
                    <li>Filtros de búsqueda guardados</li>
                    <li>Historial de descargas</li>
                  </ul>
                  <p className="text-sm text-gray-600 mt-2">
                    <strong>Duración:</strong> Hasta 1 año
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cookies de Terceros</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Google Analytics</h4>
                    <p className="text-gray-700 text-sm">
                      Utilizamos Google Analytics para analizar el uso de nuestro sitio web.
                      <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline ml-1"
                      >
                        Ver política de privacidad de Google
                      </a>
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Google AdSense</h4>
                    <p className="text-gray-700 text-sm">
                      Mostramos anuncios relevantes a través de Google AdSense.
                      <a
                        href="https://policies.google.com/technologies/ads"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline ml-1"
                      >
                        Ver cómo Google usa las cookies en publicidad
                      </a>
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Stripe</h4>
                    <p className="text-gray-700 text-sm">
                      Para procesamiento seguro de pagos.
                      <a
                        href="https://stripe.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline ml-1"
                      >
                        Ver política de privacidad de Stripe
                      </a>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Gestión de Cookies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700">Puede controlar y gestionar las cookies de varias maneras:</p>

                <div>
                  <h4 className="font-semibold mb-2">Configuración del Navegador</h4>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700 text-sm">
                    <li>
                      <strong>Chrome:</strong> Configuración → Privacidad y seguridad → Cookies
                    </li>
                    <li>
                      <strong>Firefox:</strong> Opciones → Privacidad y seguridad → Cookies
                    </li>
                    <li>
                      <strong>Safari:</strong> Preferencias → Privacidad → Cookies
                    </li>
                    <li>
                      <strong>Edge:</strong> Configuración → Privacidad → Cookies
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Herramientas de Exclusión</h4>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700 text-sm">
                    <li>
                      <a
                        href="https://tools.google.com/dlpage/gaoptout"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        Complemento de exclusión de Google Analytics
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.google.com/settings/ads"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        Configuración de anuncios de Google
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 text-blue-900">Panel de Preferencias de Cookies</h4>
                  <p className="text-blue-800 text-sm mb-3">
                    Gestione sus preferencias de cookies directamente desde aquí:
                  </p>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="mr-2 bg-transparent">
                      Configurar Cookies
                    </Button>
                    <Button variant="outline" size="sm" className="mr-2 bg-transparent">
                      Aceptar Solo Esenciales
                    </Button>
                    <Button size="sm">Aceptar Todas</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Impacto de Deshabilitar Cookies</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  Si deshabilita las cookies, algunas funcionalidades pueden verse afectadas:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>No podrá mantener su sesión iniciada</li>
                  <li>Sus preferencias no se guardarán</li>
                  <li>La funcionalidad de búsqueda puede verse limitada</li>
                  <li>Los anuncios pueden ser menos relevantes</li>
                  <li>No podremos mejorar el sitio basándonos en su uso</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contacto</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">Si tiene preguntas sobre nuestra política de cookies:</p>
                <div className="text-gray-700">
                  <p className="mb-2">
                    Email:{" "}
                    <a href="mailto:cookies@refritechmanuals.com" className="text-blue-600 hover:underline">
                      cookies@refritechmanuals.com
                    </a>
                  </p>
                  <p className="mb-2">Teléfono: +34 91 123 45 67</p>
                  <p>RefriTech Manuals S.L., Calle Técnica 123, 28001 Madrid, España</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
