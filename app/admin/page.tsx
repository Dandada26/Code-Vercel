"use client"

import { useActionState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { uploadManual } from "./actions"
import { SubmitButton } from "@/components/ui/submit-button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Terminal } from "lucide-react"

export default function AdminPage() {
  const [state, formAction] = useActionState(uploadManual, {
    success: false,
    message: "",
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Panel de Administración</h1>
      <p className="text-gray-600 mb-8">Gestiona el contenido y la configuración del sitio.</p>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Subir Nuevo Manual Técnico</CardTitle>
            <CardDescription>
              Sube un archivo PDF. El sistema lo procesará y lo hará disponible para la búsqueda por IA.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Título del Manual</Label>
                <Input id="title" name="title" placeholder="Ej: Daikin ZEAS Series - Manual de Servicio" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="brand">Marca</Label>
                  <Select name="brand" required>
                    <SelectTrigger id="brand">
                      <SelectValue placeholder="Selecciona una marca" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Daikin">Daikin</SelectItem>
                      <SelectItem value="ThermoKing">ThermoKing</SelectItem>
                      <SelectItem value="StarCool">StarCool</SelectItem>
                      <SelectItem value="Carrier">Carrier</SelectItem>
                      <SelectItem value="Other">Otra</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="model">Modelo</Label>
                  <Input id="model" name="model" placeholder="Ej: ZEAS-400" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="file">Archivo PDF</Label>
                <Input id="file" name="file" type="file" accept=".pdf" required />
              </div>

              <SubmitButton className="w-full">Subir y Procesar Manual</SubmitButton>
            </form>

            {state?.message && (
              <Alert
                className={`mt-6 ${state.success ? "border-green-500 text-green-700" : "border-red-500 text-red-700"}`}
              >
                <Terminal className="h-4 w-4" />
                <AlertTitle>{state.success ? "Éxito" : "Error"}</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gestión de Manuales</CardTitle>
            <CardDescription>Próximamente: Aquí podrás ver, editar y eliminar los manuales existentes.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
              <p className="text-gray-500">Funcionalidad en desarrollo.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
