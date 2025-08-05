import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"

export default function AvisoLegalPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Aviso Legal</h1>
          <p className="text-gray-600 mb-8">Última actualización: 22 de enero de 2024</p>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Datos Identificativos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Denominación Social:</strong> RefriTech Manuals S.L.
                  </p>
                  <p>
                    <strong>CIF:</strong> B-12345678
                  </p>
                  <p>
                    <strong>Domicilio Social:</strong> Calle Técnica 123, 28001 Madrid, España
                  </p>
                  <p>
                    <strong>Teléfono:</strong> +34 91 123 45 67
                  </p>
                  <p>
                    <strong>Email:</strong> info@refritechmanuals.com
                  </p>
                  <p>
                    <strong>Registro Mercantil:</strong> Madrid, Tomo 1234, Folio 567, Sección 8, Hoja M-123456
                  </p>
                  <p>
                    <strong>Actividad:</strong> Servicios de información técnica especializada
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Objeto y Ámbito de Aplicación</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  El presente aviso legal regula el uso del sitio web refritechmanuals.com, propiedad de RefriTech
                  Manuals S.L. La utilización del sitio web implica la aceptación plena y sin reservas de las
                  disposiciones incluidas en este aviso legal en la versión publicada en el momento en que el usuario
                  acceda al mismo.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Condiciones de Uso</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-gray-700">
                  <p>El acceso y uso de este sitio web se rige por las siguientes condiciones:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>El uso del sitio web es gratuito, salvo en lo relativo al coste de la conexión a internet</li>
                    <li>El usuario se compromete a hacer un uso adecuado de los contenidos y servicios</li>
                    <li>
                      Queda prohibido utilizar el sitio web para actividades ilícitas o que lesionen derechos de
                      terceros
                    </li>
                    <li>El usuario debe respetar los derechos de propiedad intelectual e industrial</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Propiedad Intelectual e Industrial</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-gray-700">
                  <p>
                    RefriTech Manuals S.L. es titular de todos los derechos de propiedad intelectual e industrial del
                    sitio web, así como de los elementos contenidos en el mismo, incluyendo:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Diseño gráfico, código fuente, logos, textos, gráficos, ilustraciones, fotografías</li>
                    <li>Marcas, nombres comerciales y signos distintivos</li>
                    <li>Cualquier otro elemento susceptible de protección por derechos de propiedad intelectual</li>
                  </ul>
                  <p className="mt-4">
                    Los manuales técnicos son propiedad de sus respectivos fabricantes y se distribuyen bajo licencia.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Responsabilidad</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-gray-700">
                  <p>RefriTech Manuals S.L. no se hace responsable de:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>La continuidad y disponibilidad de los servicios</li>
                    <li>La ausencia de errores en el sitio web o la corrección de defectos</li>
                    <li>La ausencia de virus u otros elementos lesivos</li>
                    <li>Los daños o perjuicios causados por terceros mediante intromisiones ilegítimas</li>
                    <li>El uso inadecuado de los manuales técnicos por parte de los usuarios</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Modificaciones</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  RefriTech Manuals S.L. se reserva el derecho de efectuar sin previo aviso las modificaciones que
                  considere oportunas en su sitio web, pudiendo cambiar, suprimir o añadir tanto los contenidos y
                  servicios que se presten a través de la misma como la forma en la que éstos aparezcan presentados o
                  localizados.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Enlaces</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-gray-700">
                  <p>
                    En el caso de que en el sitio web se dispusiesen enlaces hacia otros sitios web de terceros,
                    RefriTech Manuals S.L. no ejercerá ningún tipo de control sobre dichos sitios y contenidos.
                  </p>
                  <p>
                    En ningún caso RefriTech Manuals S.L. asumirá responsabilidad alguna por los contenidos de algún
                    enlace perteneciente a un sitio web ajeno.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Protección de Datos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Para conocer cómo tratamos sus datos personales, consulte nuestra
                  <a href="/privacidad" className="text-blue-600 hover:underline ml-1">
                    Política de Privacidad
                  </a>
                  .
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Legislación Aplicable y Jurisdicción</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  La relación entre RefriTech Manuals S.L. y el usuario se regirá por la normativa española vigente y
                  cualquier controversia se someterá a los Juzgados y Tribunales de Madrid, España.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contacto</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-gray-700">
                  <p className="mb-4">Para cualquier consulta relacionada con este aviso legal:</p>
                  <p className="mb-2">
                    Email:{" "}
                    <a href="mailto:legal@refritechmanuals.com" className="text-blue-600 hover:underline">
                      legal@refritechmanuals.com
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
