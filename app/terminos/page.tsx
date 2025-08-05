import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"

export default function TerminosPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Términos y Condiciones</h1>
          <p className="text-gray-600 mb-8">Última actualización: 22 de enero de 2024</p>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>1. Aceptación de los Términos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Al acceder y utilizar RefriTech Manuals, usted acepta estar sujeto a estos términos y condiciones. Si
                  no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestro servicio.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>2. Descripción del Servicio</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">RefriTech Manuals es una plataforma digital que proporciona:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Acceso a manuales técnicos de contenedores refrigerados</li>
                  <li>Contenido educativo y artículos especializados</li>
                  <li>Cursos de capacitación online</li>
                  <li>Newsletter técnico especializado</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>3. Registro y Cuentas de Usuario</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Debe proporcionar información precisa y actualizada durante el registro</li>
                  <li>Es responsable de mantener la confidencialidad de su cuenta</li>
                  <li>Debe notificar inmediatamente cualquier uso no autorizado</li>
                  <li>Solo puede crear una cuenta por persona</li>
                  <li>Debe ser mayor de 18 años o tener autorización parental</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>4. Suscripciones y Pagos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-gray-700">
                  <div>
                    <h4 className="font-semibold mb-2">Planes de Suscripción:</h4>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>
                        <strong>Básico:</strong> Acceso gratuito con limitaciones
                      </li>
                      <li>
                        <strong>Profesional:</strong> €29/mes - Acceso completo
                      </li>
                      <li>
                        <strong>Empresarial:</strong> €99/mes - Múltiples usuarios
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Condiciones de Pago:</h4>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Los pagos se procesan mensualmente por adelantado</li>
                      <li>Aceptamos tarjetas de crédito/débito principales</li>
                      <li>Los precios incluyen IVA cuando corresponda</li>
                      <li>Puede cancelar en cualquier momento</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>5. Uso Aceptable</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-gray-700">
                  <div>
                    <h4 className="font-semibold mb-2">Está permitido:</h4>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Descargar manuales para uso profesional personal</li>
                      <li>Compartir conocimientos en foros de discusión</li>
                      <li>Utilizar el contenido para capacitación interna</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Está prohibido:</h4>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Redistribuir o revender manuales</li>
                      <li>Compartir credenciales de acceso</li>
                      <li>Realizar ingeniería inversa del sitio</li>
                      <li>Utilizar bots o scripts automatizados</li>
                      <li>Subir contenido malicioso o spam</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>6. Propiedad Intelectual</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Los manuales y contenido están protegidos por derechos de autor. Los manuales pertenecen a sus
                  respectivos fabricantes (Daikin, ThermoKing, StarCool, Carrier). El contenido original del blog y
                  cursos pertenece a RefriTech Manuals S.L.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>7. Limitación de Responsabilidad</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  RefriTech Manuals no se hace responsable de daños directos, indirectos, incidentales o consecuenciales
                  derivados del uso de nuestros servicios. La información se proporciona "tal como está" sin garantías
                  de ningún tipo.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>8. Modificaciones</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios serán
                  notificados por email y publicados en esta página. El uso continuado del servicio constituye
                  aceptación de los términos modificados.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>9. Ley Aplicable</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Estos términos se rigen por las leyes de España. Cualquier disputa será resuelta en los tribunales de
                  Madrid, España.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>10. Contacto</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-gray-700">
                  <p className="mb-2">Para consultas sobre estos términos:</p>
                  <p className="mb-2">
                    Email:{" "}
                    <a href="mailto:legal@refritechmanuals.com" className="text-blue-600 hover:underline">
                      legal@refritechmanuals.com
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
