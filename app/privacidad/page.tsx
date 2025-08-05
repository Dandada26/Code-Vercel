import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Header } from "@/components/header"

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Política de Privacidad</h1>
          <p className="text-gray-600 mb-8">Última actualización: 22 de enero de 2024</p>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>1. Información que Recopilamos</CardTitle>
              </CardHeader>
              <CardContent className="prose max-w-none">
                <p className="text-gray-700 mb-4">En RefriTech Manuals recopilamos la siguiente información:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>
                    <strong>Información de registro:</strong> Nombre, email, empresa, cargo profesional
                  </li>
                  <li>
                    <strong>Información de uso:</strong> Páginas visitadas, manuales descargados, tiempo de navegación
                  </li>
                  <li>
                    <strong>Información técnica:</strong> Dirección IP, tipo de navegador, sistema operativo
                  </li>
                  <li>
                    <strong>Información de pago:</strong> Datos de facturación para suscripciones premium (procesados
                    por Stripe)
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>2. Cómo Utilizamos su Información</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Proporcionar acceso a manuales técnicos y contenido especializado</li>
                  <li>Gestionar su cuenta y suscripción</li>
                  <li>Enviar newsletters y actualizaciones técnicas</li>
                  <li>Mejorar nuestros servicios y experiencia de usuario</li>
                  <li>Cumplir con obligaciones legales y fiscales</li>
                  <li>Mostrar publicidad relevante a través de Google AdSense</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>3. Cookies y Tecnologías Similares</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">Utilizamos cookies para mejorar su experiencia. Esto incluye:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>
                    <strong>Cookies esenciales:</strong> Para el funcionamiento básico del sitio
                  </li>
                  <li>
                    <strong>Cookies de análisis:</strong> Google Analytics para entender el uso del sitio
                  </li>
                  <li>
                    <strong>Cookies de publicidad:</strong> Google AdSense para mostrar anuncios relevantes
                  </li>
                  <li>
                    <strong>Cookies de preferencias:</strong> Para recordar sus configuraciones
                  </li>
                </ul>
                <p className="text-gray-700 mt-4">
                  Puede gestionar sus preferencias de cookies en la configuración de su navegador o a través de nuestro
                  <Link href="/cookies" className="text-blue-600 hover:underline ml-1">
                    panel de cookies
                  </Link>
                  .
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>4. Compartir Información con Terceros</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">Compartimos información limitada con:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>
                    <strong>Google AdSense:</strong> Para mostrar publicidad personalizada
                  </li>
                  <li>
                    <strong>Google Analytics:</strong> Para análisis de uso del sitio
                  </li>
                  <li>
                    <strong>Stripe:</strong> Para procesamiento de pagos
                  </li>
                  <li>
                    <strong>Proveedores de email:</strong> Para envío de newsletters
                  </li>
                </ul>
                <p className="text-gray-700 mt-4">Nunca vendemos su información personal a terceros.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>5. Sus Derechos (RGPD)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  Bajo el Reglamento General de Protección de Datos, usted tiene derecho a:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Acceder a sus datos personales</li>
                  <li>Rectificar datos incorrectos</li>
                  <li>Solicitar la eliminación de sus datos</li>
                  <li>Limitar el procesamiento de sus datos</li>
                  <li>Portabilidad de datos</li>
                  <li>Oponerse al procesamiento</li>
                </ul>
                <p className="text-gray-700 mt-4">
                  Para ejercer estos derechos, contáctenos en:
                  <a href="mailto:privacidad@refritechmanuals.com" className="text-blue-600 hover:underline ml-1">
                    privacidad@refritechmanuals.com
                  </a>
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>6. Seguridad de Datos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger sus datos
                  personales contra acceso no autorizado, alteración, divulgación o destrucción.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>7. Contacto</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-gray-700">
                  <p className="mb-2">
                    <strong>RefriTech Manuals S.L.</strong>
                  </p>
                  <p className="mb-2">
                    Email:{" "}
                    <a href="mailto:privacidad@refritechmanuals.com" className="text-blue-600 hover:underline">
                      privacidad@refritechmanuals.com
                    </a>
                  </p>
                  <p className="mb-2">Teléfono: +34 91 123 45 67</p>
                  <p>Dirección: Calle Técnica 123, 28001 Madrid, España</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
