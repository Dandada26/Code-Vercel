import Link from "next/link"
import { Snowflake } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-800">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Snowflake className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-blue-600">ReeferTec</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Tu fuente de manuales técnicos para refrigeración.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Navegación</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:underline">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/manuales" className="text-sm hover:underline">
                  Manuales
                </Link>
              </li>
              <li>
                <Link href="/herramientas" className="text-sm hover:underline">
                  Herramientas
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm hover:underline">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/terminos" className="text-sm hover:underline">
                  Términos de Servicio
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="text-sm hover:underline">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-sm hover:underline">
                  Política de Cookies
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Contacto</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/acerca" className="text-sm hover:underline">
                  Acerca de Nosotros
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-sm hover:underline">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} ReeferTec. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
