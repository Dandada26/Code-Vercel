"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, Clock, MessageSquare, HelpCircle, CreditCard } from "lucide-react"

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    type: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica para enviar el formulario
    console.log("Formulario enviado:", formData)
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: "Dirección",
      content: ["Calle Técnica 123", "28001 Madrid, España"],
    },
    {
      icon: Phone,
      title: "Teléfono",
      content: ["+34 91 123 45 67", "Lun-Vie: 9:00-18:00 CET"],
    },
    {
      icon: Mail,
      title: "Email",
      content: ["info@refritechmanuals.com", "Respuesta en 24h"],
    },
    {
      icon: Clock,
      title: "Horario de Atención",
      content: ["Lunes a Viernes", "9:00 - 18:00 CET"],
    },
  ]

  const supportTypes = [
    {
      icon: MessageSquare,
      title: "Soporte General",
      description: "Preguntas sobre el uso de la plataforma",
      email: "soporte@refritechmanuals.com",
    },
    {
      icon: HelpCircle,
      title: "Soporte Técnico",
      description: "Problemas técnicos y acceso a manuales",
      email: "tecnico@refritechmanuals.com",
    },
    {
      icon: CreditCard,
      title: "Facturación",
      description: "Consultas sobre suscripciones y pagos",
      email: "facturacion@refritechmanuals.com",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Envíanos un Mensaje</CardTitle>
                <CardDescription>
                  Completa el formulario y nos pondremos en contacto contigo lo antes posible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Nombre Completo *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Tu nombre completo"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="tu@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="company">Empresa</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Nombre de tu empresa"
                    />
                  </div>

                  <div>
                    <Label htmlFor="type">Tipo de Consulta *</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona el tipo de consulta" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">Consulta General</SelectItem>
                        <SelectItem value="technical">Soporte Técnico</SelectItem>
                        <SelectItem value="billing">Facturación</SelectItem>
                        <SelectItem value="partnership">Colaboración</SelectItem>
                        <SelectItem value="feedback">Sugerencias</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="subject">Asunto *</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Breve descripción del tema"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Mensaje *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe tu consulta en detalle..."
                      rows={6}
                      required
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="privacy" className="rounded" required />
                    <Label htmlFor="privacy" className="text-sm">
                      Acepto la{" "}
                      <a href="/privacidad" className="text-blue-600 hover:underline">
                        Política de Privacidad
                      </a>{" "}
                      y el tratamiento de mis datos personales *
                    </Label>
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Enviar Mensaje
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Contact Details */}
            <Card>
              <CardHeader>
                <CardTitle>Información de Contacto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon
                  return (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{info.title}</h3>
                        {info.content.map((line, lineIndex) => (
                          <p key={lineIndex} className="text-gray-600 text-sm">
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Support Types */}
            <Card>
              <CardHeader>
                <CardTitle>Tipos de Soporte</CardTitle>
                <CardDescription>Contacta directamente con el departamento adecuado</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {supportTypes.map((support, index) => {
                  const IconComponent = support.icon
                  return (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-start space-x-3">
                        <IconComponent className="w-5 h-5 text-blue-600 mt-1" />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{support.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{support.description}</p>
                          <a href={`mailto:${support.email}`} className="text-sm text-blue-600 hover:underline">
                            {support.email}
                          </a>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* FAQ Link */}
            <Card>
              <CardHeader>
                <CardTitle>¿Necesitas Ayuda Rápida?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Consulta nuestras preguntas frecuentes para obtener respuestas inmediatas.
                </p>
                <Button variant="outline" className="w-full bg-transparent">
                  Ver Preguntas Frecuentes
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Nuestra Ubicación</CardTitle>
              <CardDescription>Visítanos en nuestras oficinas en Madrid</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <MapPin className="w-12 h-12 mx-auto mb-2" />
                  <p className="font-semibold">Calle Técnica 123</p>
                  <p>28001 Madrid, España</p>
                  <p className="text-sm mt-2">Mapa interactivo próximamente</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
