"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calculator,
  Thermometer,
  Gauge,
  Zap,
  Activity,
  ArrowRightLeft,
  Copy,
  RotateCcw,
  Lightbulb,
  TrendingUp,
} from "lucide-react"

export default function HerramientasPage() {
  // Estados para conversiones existentes
  const [amperageValue, setAmperageValue] = useState("")
  const [amperageFromUnit, setAmperageFromUnit] = useState("A")
  const [amperageToUnit, setAmperageToUnit] = useState("mA")
  const [amperageResult, setAmperageResult] = useState("")

  const [pressureValue, setPressureValue] = useState("")
  const [pressureFromUnit, setPressureFromUnit] = useState("psi")
  const [pressureToUnit, setPressureToUnit] = useState("bar")
  const [pressureResult, setPressureResult] = useState("")

  const [temperatureValue, setTemperatureValue] = useState("")
  const [temperatureFromUnit, setTemperatureFromUnit] = useState("C")
  const [temperatureToUnit, setTemperatureToUnit] = useState("F")
  const [temperatureResult, setTemperatureResult] = useState("")

  const [resistanceValue, setResistanceValue] = useState("")
  const [resistanceFromUnit, setResistanceFromUnit] = useState("Ω")
  const [resistanceToUnit, setResistanceToUnit] = useState("kΩ")
  const [resistanceResult, setResistanceResult] = useState("")

  const [selectedRefrigerant, setSelectedRefrigerant] = useState("R134a")
  const [ptTableMode, setPtTableMode] = useState("pressure-to-temp")
  const [ptInputValue, setPtInputValue] = useState("")
  const [ptResult, setPtResult] = useState("")
  const [ptUnit, setPtUnit] = useState("psi")
  const [tempUnit, setTempUnit] = useState("C")

  // Estados para Ley de Ohm
  const [ohmMode, setOhmMode] = useState("find-voltage") // find-voltage, find-current, find-resistance
  const [voltage, setVoltage] = useState("")
  const [current, setCurrent] = useState("")
  const [resistance, setResistance] = useState("")
  const [ohmResult, setOhmResult] = useState("")

  // Estados para Conversor de Potencia
  const [powerValue, setPowerValue] = useState("")
  const [powerFromUnit, setPowerFromUnit] = useState("W")
  const [powerToUnit, setPowerToUnit] = useState("HP")
  const [powerResult, setPowerResult] = useState("")

  // Estados para Calculadora BTU
  const [containerLength, setContainerLength] = useState("")
  const [containerWidth, setContainerWidth] = useState("")
  const [containerHeight, setContainerHeight] = useState("")
  const [ambientTemp, setAmbientTemp] = useState("")
  const [targetTemp, setTargetTemp] = useState("")
  const [insulation, setInsulation] = useState("standard")
  const [btuResult, setBtuResult] = useState("")

  // Funciones de conversión existentes
  const convertAmperage = () => {
    const value = Number.parseFloat(amperageValue)
    if (isNaN(value)) {
      setAmperageResult("Valor inválido")
      return
    }

    let amperios = value
    switch (amperageFromUnit) {
      case "mA":
        amperios = value / 1000
        break
      case "μA":
        amperios = value / 1000000
        break
      case "kA":
        amperios = value * 1000
        break
    }

    let result = amperios
    switch (amperageToUnit) {
      case "mA":
        result = amperios * 1000
        break
      case "μA":
        result = amperios * 1000000
        break
      case "kA":
        result = amperios / 1000
        break
    }

    setAmperageResult(result.toFixed(6))
  }

  const convertPressure = () => {
    const value = Number.parseFloat(pressureValue)
    if (isNaN(value)) {
      setPressureResult("Valor inválido")
      return
    }

    let pascales = value
    switch (pressureFromUnit) {
      case "psi":
        pascales = value * 6894.76
        break
      case "bar":
        pascales = value * 100000
        break
      case "atm":
        pascales = value * 101325
        break
      case "kPa":
        pascales = value * 1000
        break
      case "MPa":
        pascales = value * 1000000
        break
      case "mmHg":
        pascales = value * 133.322
        break
      case "inHg":
        pascales = value * 3386.39
        break
    }

    let result = pascales
    switch (pressureToUnit) {
      case "Pa":
        result = pascales
        break
      case "psi":
        result = pascales / 6894.76
        break
      case "bar":
        result = pascales / 100000
        break
      case "atm":
        result = pascales / 101325
        break
      case "kPa":
        result = pascales / 1000
        break
      case "MPa":
        result = pascales / 1000000
        break
      case "mmHg":
        result = pascales / 133.322
        break
      case "inHg":
        result = pascales / 3386.39
        break
    }

    setPressureResult(result.toFixed(6))
  }

  const convertTemperature = () => {
    const value = Number.parseFloat(temperatureValue)
    if (isNaN(value)) {
      setTemperatureResult("Valor inválido")
      return
    }

    let result = value

    if (temperatureFromUnit === "C" && temperatureToUnit === "F") {
      result = (value * 9) / 5 + 32
    } else if (temperatureFromUnit === "C" && temperatureToUnit === "K") {
      result = value + 273.15
    } else if (temperatureFromUnit === "C" && temperatureToUnit === "R") {
      result = ((value + 273.15) * 9) / 5
    } else if (temperatureFromUnit === "F" && temperatureToUnit === "C") {
      result = ((value - 32) * 5) / 9
    } else if (temperatureFromUnit === "F" && temperatureToUnit === "K") {
      result = ((value - 32) * 5) / 9 + 273.15
    } else if (temperatureFromUnit === "F" && temperatureToUnit === "R") {
      result = value + 459.67
    } else if (temperatureFromUnit === "K" && temperatureToUnit === "C") {
      result = value - 273.15
    } else if (temperatureFromUnit === "K" && temperatureToUnit === "F") {
      result = ((value - 273.15) * 9) / 5 + 32
    } else if (temperatureFromUnit === "K" && temperatureToUnit === "R") {
      result = (value * 9) / 5
    } else if (temperatureFromUnit === "R" && temperatureToUnit === "C") {
      result = (value * 5) / 9 - 273.15
    } else if (temperatureFromUnit === "R" && temperatureToUnit === "F") {
      result = value - 459.67
    } else if (temperatureFromUnit === "R" && temperatureToUnit === "K") {
      result = (value * 5) / 9
    }

    setTemperatureResult(result.toFixed(4))
  }

  const convertResistance = () => {
    const value = Number.parseFloat(resistanceValue)
    if (isNaN(value)) {
      setResistanceResult("Valor inválido")
      return
    }

    let ohmios = value
    switch (resistanceFromUnit) {
      case "mΩ":
        ohmios = value / 1000
        break
      case "kΩ":
        ohmios = value * 1000
        break
      case "MΩ":
        ohmios = value * 1000000
        break
      case "GΩ":
        ohmios = value * 1000000000
        break
    }

    let result = ohmios
    switch (resistanceToUnit) {
      case "mΩ":
        result = ohmios * 1000
        break
      case "kΩ":
        result = ohmios / 1000
        break
      case "MΩ":
        result = ohmios / 1000000
        break
      case "GΩ":
        result = ohmios / 1000000000
        break
    }

    setResistanceResult(result.toFixed(6))
  }

  // Nuevas funciones para herramientas adicionales
  const calculateOhm = () => {
    const v = Number.parseFloat(voltage)
    const i = Number.parseFloat(current)
    const r = Number.parseFloat(resistance)

    switch (ohmMode) {
      case "find-voltage":
        if (!isNaN(i) && !isNaN(r)) {
          setOhmResult(`${(i * r).toFixed(4)} V`)
        } else {
          setOhmResult("Ingresa corriente y resistencia")
        }
        break
      case "find-current":
        if (!isNaN(v) && !isNaN(r) && r !== 0) {
          setOhmResult(`${(v / r).toFixed(4)} A`)
        } else {
          setOhmResult("Ingresa voltaje y resistencia (≠0)")
        }
        break
      case "find-resistance":
        if (!isNaN(v) && !isNaN(i) && i !== 0) {
          setOhmResult(`${(v / i).toFixed(4)} Ω`)
        } else {
          setOhmResult("Ingresa voltaje y corriente (≠0)")
        }
        break
    }
  }

  const convertPower = () => {
    const value = Number.parseFloat(powerValue)
    if (isNaN(value)) {
      setPowerResult("Valor inválido")
      return
    }

    // Convertir todo a watts primero
    let watts = value
    switch (powerFromUnit) {
      case "kW":
        watts = value * 1000
        break
      case "HP":
        watts = value * 745.7
        break
      case "BTU/h":
        watts = value * 0.293071
        break
      case "kcal/h":
        watts = value * 1.163
        break
      case "TR":
        watts = value * 3516.85
        break // Tonelada de refrigeración
    }

    // Convertir de watts a la unidad destino
    let result = watts
    switch (powerToUnit) {
      case "kW":
        result = watts / 1000
        break
      case "HP":
        result = watts / 745.7
        break
      case "BTU/h":
        result = watts / 0.293071
        break
      case "kcal/h":
        result = watts / 1.163
        break
      case "TR":
        result = watts / 3516.85
        break
    }

    setPowerResult(result.toFixed(6))
  }

  const calculateBTU = () => {
    const length = Number.parseFloat(containerLength)
    const width = Number.parseFloat(containerWidth)
    const height = Number.parseFloat(containerHeight)
    const ambient = Number.parseFloat(ambientTemp)
    const target = Number.parseFloat(targetTemp)

    if (isNaN(length) || isNaN(width) || isNaN(height) || isNaN(ambient) || isNaN(target)) {
      setBtuResult("Completa todos los campos")
      return
    }

    // Cálculo simplificado de BTU
    const volume = length * width * height // m³
    const tempDiff = Math.abs(ambient - target) // °C

    // Factor de aislamiento
    let insulationFactor = 1
    switch (insulation) {
      case "poor":
        insulationFactor = 1.5
        break
      case "good":
        insulationFactor = 0.8
        break
      case "excellent":
        insulationFactor = 0.6
        break
    }

    // Cálculo base: ~35 BTU/h por m³ por °C de diferencia
    const baseBTU = volume * tempDiff * 35 * insulationFactor

    // Factor de seguridad del 20%
    const totalBTU = baseBTU * 1.2

    // Convertir a toneladas de refrigeración
    const tons = totalBTU / 12000

    setBtuResult(`${Math.round(totalBTU).toLocaleString()} BTU/h (${tons.toFixed(2)} TR)`)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const clearAll = (type: string) => {
    switch (type) {
      case "amperage":
        setAmperageValue("")
        setAmperageResult("")
        break
      case "pressure":
        setPressureValue("")
        setPressureResult("")
        break
      case "temperature":
        setTemperatureValue("")
        setTemperatureResult("")
        break
      case "resistance":
        setResistanceValue("")
        setResistanceResult("")
        break
      case "ohm":
        setVoltage("")
        setCurrent("")
        setResistance("")
        setOhmResult("")
        break
      case "power":
        setPowerValue("")
        setPowerResult("")
        break
      case "btu":
        setContainerLength("")
        setContainerWidth("")
        setContainerHeight("")
        setAmbientTemp("")
        setTargetTemp("")
        setBtuResult("")
        break
    }
  }

  // Datos de refrigerantes
  const refrigerantData = {
    R134a: [
      { temp: -40, psi: -14.7, bar: -1.01, description: "Muy baja temperatura" },
      { temp: -30, psi: -8.9, bar: -0.61, description: "Baja temperatura" },
      { temp: -20, psi: -1.8, bar: -0.12, description: "Congelación" },
      { temp: -18, psi: 0.6, bar: 0.04, description: "Temp. congelador típica" },
      { temp: -10, psi: 7.4, bar: 0.51, description: "Baja presión" },
      { temp: 0, psi: 18.7, bar: 1.29, description: "Punto de congelación agua" },
      { temp: 4, psi: 24.9, bar: 1.72, description: "Temp. refrigerador típica" },
      { temp: 10, psi: 33.1, bar: 2.28, description: "Presión baja normal" },
      { temp: 20, psi: 50.1, bar: 3.45, description: "Temperatura ambiente baja" },
      { temp: 25, psi: 59.9, bar: 4.13, description: "Temperatura ambiente" },
      { temp: 30, psi: 71.1, bar: 4.9, description: "Temperatura ambiente alta" },
      { temp: 40, psi: 96.7, bar: 6.67, description: "Presión media" },
      { temp: 50, psi: 129.8, bar: 8.95, description: "Presión alta normal" },
      { temp: 60, psi: 170.9, bar: 11.78, description: "Presión alta" },
      { temp: 70, psi: 221.6, bar: 15.28, description: "Presión muy alta" },
      { temp: 80, psi: 283.7, bar: 19.56, description: "Límite operativo" },
    ],
    R404A: [
      { temp: -40, psi: -11.2, bar: -0.77, description: "Muy baja temperatura" },
      { temp: -30, psi: -3.8, bar: -0.26, description: "Baja temperatura" },
      { temp: -20, psi: 6.2, bar: 0.43, description: "Congelación" },
      { temp: -18, psi: 9.1, bar: 0.63, description: "Temp. congelador típica" },
      { temp: -10, psi: 18.3, bar: 1.26, description: "Baja presión" },
      { temp: 0, psi: 33.6, bar: 2.32, description: "Punto de congelación agua" },
      { temp: 4, psi: 41.8, bar: 2.88, description: "Temp. refrigerador típica" },
      { temp: 10, psi: 52.8, bar: 3.64, description: "Presión baja normal" },
      { temp: 20, psi: 78.2, bar: 5.39, description: "Temperatura ambiente baja" },
      { temp: 25, psi: 92.1, bar: 6.35, description: "Temperatura ambiente" },
      { temp: 30, psi: 107.4, bar: 7.41, description: "Temperatura ambiente alta" },
      { temp: 40, psi: 141.2, bar: 9.74, description: "Presión media" },
      { temp: 50, psi: 182.1, bar: 12.56, description: "Presión alta normal" },
      { temp: 60, psi: 231.8, bar: 15.98, description: "Presión alta" },
      { temp: 70, psi: 291.2, bar: 20.08, description: "Presión muy alta" },
      { temp: 80, psi: 361.4, bar: 24.92, description: "Límite operativo" },
    ],
    R22: [
      { temp: -40, psi: -9.8, bar: -0.68, description: "Muy baja temperatura" },
      { temp: -30, psi: -1.2, bar: -0.08, description: "Baja temperatura" },
      { temp: -20, psi: 9.6, bar: 0.66, description: "Congelación" },
      { temp: -18, psi: 12.8, bar: 0.88, description: "Temp. congelador típica" },
      { temp: -10, psi: 23.2, bar: 1.6, description: "Baja presión" },
      { temp: 0, psi: 40.6, bar: 2.8, description: "Punto de congelación agua" },
      { temp: 4, psi: 49.7, bar: 3.43, description: "Temp. refrigerador típica" },
      { temp: 10, psi: 62.4, bar: 4.3, description: "Presión baja normal" },
      { temp: 20, psi: 93.3, bar: 6.44, description: "Temperatura ambiente baja" },
      { temp: 25, psi: 109.3, bar: 7.54, description: "Temperatura ambiente" },
      { temp: 30, psi: 126.9, bar: 8.75, description: "Temperatura ambiente alta" },
      { temp: 40, psi: 166.8, bar: 11.5, description: "Presión media" },
      { temp: 50, psi: 214.3, bar: 14.78, description: "Presión alta normal" },
      { temp: 60, psi: 270.8, bar: 18.67, description: "Presión alta" },
      { temp: 70, psi: 337.1, bar: 23.25, description: "Presión muy alta" },
      { temp: 80, psi: 414.2, bar: 28.56, description: "Límite operativo" },
    ],
    R410A: [
      { temp: -40, psi: -7.2, bar: -0.5, description: "Muy baja temperatura" },
      { temp: -30, psi: 4.1, bar: 0.28, description: "Baja temperatura" },
      { temp: -20, psi: 18.3, bar: 1.26, description: "Congelación" },
      { temp: -18, psi: 22.1, bar: 1.52, description: "Temp. congelador típica" },
      { temp: -10, psi: 36.2, bar: 2.5, description: "Baja presión" },
      { temp: 0, psi: 58.8, bar: 4.05, description: "Punto de congelación agua" },
      { temp: 4, psi: 69.8, bar: 4.81, description: "Temp. refrigerador típica" },
      { temp: 10, psi: 86.1, bar: 5.94, description: "Presión baja normal" },
      { temp: 20, psi: 125.4, bar: 8.65, description: "Temperatura ambiente baja" },
      { temp: 25, psi: 146.3, bar: 10.09, description: "Temperatura ambiente" },
      { temp: 30, psi: 169.1, bar: 11.66, description: "Temperatura ambiente alta" },
      { temp: 40, psi: 220.4, bar: 15.2, description: "Presión media" },
      { temp: 50, psi: 280.1, bar: 19.32, description: "Presión alta normal" },
      { temp: 60, psi: 349.8, bar: 24.12, description: "Presión alta" },
      { temp: 70, psi: 430.2, bar: 29.67, description: "Presión muy alta" },
      { temp: 80, psi: 522.1, bar: 36.01, description: "Límite operativo" },
    ],
  }

  const findPressureTemperature = () => {
    const value = Number.parseFloat(ptInputValue)
    if (isNaN(value)) {
      setPtResult("Valor inválido")
      return
    }

    const data = refrigerantData[selectedRefrigerant]

    if (ptTableMode === "pressure-to-temp") {
      let inputPressure = value
      if (ptUnit === "bar") {
        inputPressure = value * 14.504
      }

      for (let i = 0; i < data.length - 1; i++) {
        if (inputPressure >= data[i].psi && inputPressure <= data[i + 1].psi) {
          const ratio = (inputPressure - data[i].psi) / (data[i + 1].psi - data[i].psi)
          const temp = data[i].temp + ratio * (data[i + 1].temp - data[i].temp)

          if (tempUnit === "F") {
            setPtResult(((temp * 9) / 5 + 32).toFixed(2))
          } else {
            setPtResult(temp.toFixed(2))
          }
          return
        }
      }
      setPtResult("Fuera de rango")
    } else {
      let inputTemp = value
      if (tempUnit === "F") {
        inputTemp = ((value - 32) * 5) / 9
      }

      for (let i = 0; i < data.length - 1; i++) {
        if (inputTemp >= data[i].temp && inputTemp <= data[i + 1].temp) {
          const ratio = (inputTemp - data[i].temp) / (data[i + 1].temp - data[i].temp)
          const pressure = data[i].psi + ratio * (data[i + 1].psi - data[i].psi)

          if (ptUnit === "bar") {
            setPtResult((pressure / 14.504).toFixed(2))
          } else {
            setPtResult(pressure.toFixed(2))
          }
          return
        }
      }
      setPtResult("Fuera de rango")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Herramientas de Conversión</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Herramientas técnicas esenciales para el trabajo con contenedores refrigerados
          </p>
        </div>

        {/* Quick Access Cards - Sin sombras */}
        <div className="grid md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          <Card className="text-center border-2 border-blue-200">
            <CardContent className="p-4">
              <Zap className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 text-sm">Amperaje</h3>
              <p className="text-xs text-gray-600">A, mA, μA, kA</p>
            </CardContent>
          </Card>
          <Card className="text-center border-2 border-red-200">
            <CardContent className="p-4">
              <Gauge className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 text-sm">Presión</h3>
              <p className="text-xs text-gray-600">psi, bar, atm</p>
            </CardContent>
          </Card>
          <Card className="text-center border-2 border-orange-200">
            <CardContent className="p-4">
              <Thermometer className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 text-sm">Temperatura</h3>
              <p className="text-xs text-gray-600">°C, °F, K</p>
            </CardContent>
          </Card>
          <Card className="text-center border-2 border-green-200">
            <CardContent className="p-4">
              <Activity className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 text-sm">Resistencia</h3>
              <p className="text-xs text-gray-600">Ω, kΩ, MΩ</p>
            </CardContent>
          </Card>
          <Card className="text-center border-2 border-purple-200">
            <CardContent className="p-4">
              <Calculator className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 text-sm">Tabla P-T</h3>
              <p className="text-xs text-gray-600">Refrigerantes</p>
            </CardContent>
          </Card>
          <Card className="text-center border-2 border-yellow-200">
            <CardContent className="p-4">
              <Lightbulb className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 text-sm">Ley de Ohm</h3>
              <p className="text-xs text-gray-600">V = I × R</p>
            </CardContent>
          </Card>
          <Card className="text-center border-2 border-indigo-200">
            <CardContent className="p-4">
              <TrendingUp className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 text-sm">Potencia</h3>
              <p className="text-xs text-gray-600">W, HP, BTU</p>
            </CardContent>
          </Card>
        </div>

        {/* Conversion Tools */}
        <Tabs defaultValue="amperage" className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="amperage" className="flex items-center text-xs">
              <Zap className="w-3 h-3 mr-1" />
              Amperaje
            </TabsTrigger>
            <TabsTrigger value="pressure" className="flex items-center text-xs">
              <Gauge className="w-3 h-3 mr-1" />
              Presión
            </TabsTrigger>
            <TabsTrigger value="temperature" className="flex items-center text-xs">
              <Thermometer className="w-3 h-3 mr-1" />
              Temperatura
            </TabsTrigger>
            <TabsTrigger value="resistance" className="flex items-center text-xs">
              <Activity className="w-3 h-3 mr-1" />
              Resistencia
            </TabsTrigger>
            <TabsTrigger value="pt-table" className="flex items-center text-xs">
              <Calculator className="w-3 h-3 mr-1" />
              Tabla P-T
            </TabsTrigger>
            <TabsTrigger value="ohm-law" className="flex items-center text-xs">
              <Lightbulb className="w-3 h-3 mr-1" />
              Ley Ohm
            </TabsTrigger>
            <TabsTrigger value="power" className="flex items-center text-xs">
              <TrendingUp className="w-3 h-3 mr-1" />
              Potencia
            </TabsTrigger>
          </TabsList>

          {/* Amperage Conversion */}
          <TabsContent value="amperage">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-2 border-blue-200">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Zap className="w-5 h-5 mr-2 text-blue-600" />
                    Conversión de Amperaje
                  </CardTitle>
                  <CardDescription>Convierte entre diferentes unidades de corriente eléctrica</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="amperage-value">Valor</Label>
                      <Input
                        id="amperage-value"
                        type="number"
                        placeholder="Ingresa el valor"
                        value={amperageValue}
                        onChange={(e) => setAmperageValue(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="amperage-from">De</Label>
                      <Select value={amperageFromUnit} onValueChange={setAmperageFromUnit}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="A">Amperios (A)</SelectItem>
                          <SelectItem value="mA">Miliamperios (mA)</SelectItem>
                          <SelectItem value="μA">Microamperios (μA)</SelectItem>
                          <SelectItem value="kA">Kiloamperios (kA)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRightLeft className="w-6 h-6 text-gray-400" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="amperage-result">Resultado</Label>
                      <div className="relative">
                        <Input id="amperage-result" value={amperageResult} readOnly className="bg-gray-50" />
                        {amperageResult && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                            onClick={() => copyToClipboard(amperageResult)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="amperage-to">A</Label>
                      <Select value={amperageToUnit} onValueChange={setAmperageToUnit}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="A">Amperios (A)</SelectItem>
                          <SelectItem value="mA">Miliamperios (mA)</SelectItem>
                          <SelectItem value="μA">Microamperios (μA)</SelectItem>
                          <SelectItem value="kA">Kiloamperios (kA)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button onClick={convertAmperage} className="flex-1">
                      <Calculator className="w-4 h-4 mr-2" />
                      Convertir
                    </Button>
                    <Button variant="outline" onClick={() => clearAll("amperage")}>
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-100">
                <CardHeader>
                  <CardTitle>Valores Comunes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="font-medium text-blue-900">Consumo típico compresor</div>
                      <div className="text-sm text-blue-700">15-25 A (arranque), 8-12 A (funcionamiento)</div>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="font-medium text-blue-900">Ventiladores evaporador</div>
                      <div className="text-sm text-blue-700">2-5 A por ventilador</div>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="font-medium text-blue-900">Resistencias descongelación</div>
                      <div className="text-sm text-blue-700">8-15 A por resistencia</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Pressure Conversion */}
          <TabsContent value="pressure">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-2 border-red-200">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Gauge className="w-5 h-5 mr-2 text-red-600" />
                    Conversión de Presión
                  </CardTitle>
                  <CardDescription>Convierte entre diferentes unidades de presión</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="pressure-value">Valor</Label>
                      <Input
                        id="pressure-value"
                        type="number"
                        placeholder="Ingresa el valor"
                        value={pressureValue}
                        onChange={(e) => setPressureValue(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="pressure-from">De</Label>
                      <Select value={pressureFromUnit} onValueChange={setPressureFromUnit}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Pa">Pascales (Pa)</SelectItem>
                          <SelectItem value="psi">PSI (psi)</SelectItem>
                          <SelectItem value="bar">Bar (bar)</SelectItem>
                          <SelectItem value="atm">Atmósferas (atm)</SelectItem>
                          <SelectItem value="kPa">Kilopascales (kPa)</SelectItem>
                          <SelectItem value="MPa">Megapascales (MPa)</SelectItem>
                          <SelectItem value="mmHg">mmHg</SelectItem>
                          <SelectItem value="inHg">inHg</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRightLeft className="w-6 h-6 text-gray-400" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="pressure-result">Resultado</Label>
                      <div className="relative">
                        <Input id="pressure-result" value={pressureResult} readOnly className="bg-gray-50" />
                        {pressureResult && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                            onClick={() => copyToClipboard(pressureResult)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="pressure-to">A</Label>
                      <Select value={pressureToUnit} onValueChange={setPressureToUnit}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Pa">Pascales (Pa)</SelectItem>
                          <SelectItem value="psi">PSI (psi)</SelectItem>
                          <SelectItem value="bar">Bar (bar)</SelectItem>
                          <SelectItem value="atm">Atmósferas (atm)</SelectItem>
                          <SelectItem value="kPa">Kilopascales (kPa)</SelectItem>
                          <SelectItem value="MPa">Megapascales (MPa)</SelectItem>
                          <SelectItem value="mmHg">mmHg</SelectItem>
                          <SelectItem value="inHg">inHg</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button onClick={convertPressure} className="flex-1">
                      <Calculator className="w-4 h-4 mr-2" />
                      Convertir
                    </Button>
                    <Button variant="outline" onClick={() => clearAll("pressure")}>
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-red-100">
                <CardHeader>
                  <CardTitle>Presiones de Referencia</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                      <div className="font-medium text-red-900">Presión atmosférica estándar</div>
                      <div className="text-sm text-red-700">14.7 psi = 1 atm</div>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                      <div className="font-medium text-red-900">Presión típica R-134a (baja)</div>
                      <div className="text-sm text-red-700">30 psi = 2.07 bar</div>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                      <div className="font-medium text-red-900">Presión típica R-134a (alta)</div>
                      <div className="text-sm text-red-700">200 psi = 13.79 bar</div>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                      <div className="font-medium text-red-900">Vacío típico</div>
                      <div className="text-sm text-red-700">500-1000 micrones (0.5-1 mmHg)</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Temperature Conversion */}
          <TabsContent value="temperature">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-2 border-orange-200">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Thermometer className="w-5 h-5 mr-2 text-orange-600" />
                    Conversión de Temperatura
                  </CardTitle>
                  <CardDescription>Convierte entre diferentes escalas de temperatura</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="temperature-value">Valor</Label>
                      <Input
                        id="temperature-value"
                        type="number"
                        placeholder="Ingresa el valor"
                        value={temperatureValue}
                        onChange={(e) => setTemperatureValue(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="temperature-from">De</Label>
                      <Select value={temperatureFromUnit} onValueChange={setTemperatureFromUnit}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="C">Celsius (°C)</SelectItem>
                          <SelectItem value="F">Fahrenheit (°F)</SelectItem>
                          <SelectItem value="K">Kelvin (K)</SelectItem>
                          <SelectItem value="R">Rankine (°R)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRightLeft className="w-6 h-6 text-gray-400" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="temperature-result">Resultado</Label>
                      <div className="relative">
                        <Input id="temperature-result" value={temperatureResult} readOnly className="bg-gray-50" />
                        {temperatureResult && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                            onClick={() => copyToClipboard(temperatureResult)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="temperature-to">A</Label>
                      <Select value={temperatureToUnit} onValueChange={setTemperatureToUnit}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="C">Celsius (°C)</SelectItem>
                          <SelectItem value="F">Fahrenheit (°F)</SelectItem>
                          <SelectItem value="K">Kelvin (K)</SelectItem>
                          <SelectItem value="R">Rankine (°R)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button onClick={convertTemperature} className="flex-1">
                      <Calculator className="w-4 h-4 mr-2" />
                      Convertir
                    </Button>
                    <Button variant="outline" onClick={() => clearAll("temperature")}>
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-orange-100">
                <CardHeader>
                  <CardTitle>Temperaturas de Referencia</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="font-medium text-orange-900">Punto de congelación del agua</div>
                      <div className="text-sm text-orange-700">0°C = 32°F</div>
                    </div>
                    <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="font-medium text-orange-900">Punto de ebullición del agua</div>
                      <div className="text-sm text-orange-700">100°C = 212°F</div>
                    </div>
                    <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="font-medium text-orange-900">Temperatura típica de congelador</div>
                      <div className="text-sm text-orange-700">-18°C = 0°F</div>
                    </div>
                    <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="font-medium text-orange-900">Temperatura típica de refrigerador</div>
                      <div className="text-sm text-orange-700">4°C = 39.2°F</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Resistance Conversion */}
          <TabsContent value="resistance">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-2 border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-green-600" />
                    Conversión de Resistencia
                  </CardTitle>
                  <CardDescription>Convierte entre diferentes unidades de resistencia eléctrica</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="resistance-value">Valor</Label>
                      <Input
                        id="resistance-value"
                        type="number"
                        placeholder="Ingresa el valor"
                        value={resistanceValue}
                        onChange={(e) => setResistanceValue(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="resistance-from">De</Label>
                      <Select value={resistanceFromUnit} onValueChange={setResistanceFromUnit}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Ω">Ohmios (Ω)</SelectItem>
                          <SelectItem value="mΩ">Miliohmios (mΩ)</SelectItem>
                          <SelectItem value="kΩ">Kiloohmios (kΩ)</SelectItem>
                          <SelectItem value="MΩ">Megaohmios (MΩ)</SelectItem>
                          <SelectItem value="GΩ">Gigaohmios (GΩ)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRightLeft className="w-6 h-6 text-gray-400" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="resistance-result">Resultado</Label>
                      <div className="relative">
                        <Input id="resistance-result" value={resistanceResult} readOnly className="bg-gray-50" />
                        {resistanceResult && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                            onClick={() => copyToClipboard(resistanceResult)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="resistance-to">A</Label>
                      <Select value={resistanceToUnit} onValueChange={setResistanceToUnit}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Ω">Ohmios (Ω)</SelectItem>
                          <SelectItem value="mΩ">Miliohmios (mΩ)</SelectItem>
                          <SelectItem value="kΩ">Kiloohmios (kΩ)</SelectItem>
                          <SelectItem value="MΩ">Megaohmios (MΩ)</SelectItem>
                          <SelectItem value="GΩ">Gigaohmios (GΩ)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button onClick={convertResistance} className="flex-1">
                      <Calculator className="w-4 h-4 mr-2" />
                      Convertir
                    </Button>
                    <Button variant="outline" onClick={() => clearAll("resistance")}>
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-green-100">
                <CardHeader>
                  <CardTitle>Resistencias Típicas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="font-medium text-green-900">Sensor temperatura (NTC)</div>
                      <div className="text-sm text-green-700">2-50 kΩ (varía con temperatura)</div>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="font-medium text-green-900">Bobina contactor</div>
                      <div className="text-sm text-green-700">100-500 Ω (24V), 2-10 kΩ (220V)</div>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="font-medium text-green-900">Resistencia descongelación</div>
                      <div className="text-sm text-green-700">10-50 Ω (según potencia)</div>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="font-medium text-green-900">Aislamiento motor</div>
                      <div className="text-sm text-green-700">&gt; 1 MΩ (valor mínimo seguro)</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* P-T Table */}
          <TabsContent value="pt-table">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-2 border-purple-200">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calculator className="w-5 h-5 mr-2 text-purple-600" />
                    Tabla Presión-Temperatura
                  </CardTitle>
                  <CardDescription>Encuentra la relación presión-temperatura para refrigerantes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="refrigerant-select">Refrigerante</Label>
                    <Select value={selectedRefrigerant} onValueChange={setSelectedRefrigerant}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="R134a">R-134a (HFC)</SelectItem>
                        <SelectItem value="R404A">R-404A (HFC)</SelectItem>
                        <SelectItem value="R22">R-22 (HCFC)</SelectItem>
                        <SelectItem value="R410A">R-410A (HFC)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="pt-mode">Modo de Conversión</Label>
                    <Select value={ptTableMode} onValueChange={setPtTableMode}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pressure-to-temp">Presión → Temperatura</SelectItem>
                        <SelectItem value="temp-to-pressure">Temperatura → Presión</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="pt-input">{ptTableMode === "pressure-to-temp" ? "Presión" : "Temperatura"}</Label>
                      <Input
                        id="pt-input"
                        type="number"
                        placeholder={ptTableMode === "pressure-to-temp" ? "Ej: 30" : "Ej: 25"}
                        value={ptInputValue}
                        onChange={(e) => setPtInputValue(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="pt-unit">Unidad</Label>
                      {ptTableMode === "pressure-to-temp" ? (
                        <Select value={ptUnit} onValueChange={setPtUnit}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="psi">PSI</SelectItem>
                            <SelectItem value="bar">Bar</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <Select value={tempUnit} onValueChange={setTempUnit}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="C">Celsius (°C)</SelectItem>
                            <SelectItem value="F">Fahrenheit (°F)</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="pt-result">
                      {ptTableMode === "pressure-to-temp" ? `Temperatura (°${tempUnit})` : `Presión (${ptUnit})`}
                    </Label>
                    <div className="relative">
                      <Input id="pt-result" value={ptResult} readOnly className="bg-gray-50" />
                      {ptResult && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                          onClick={() => copyToClipboard(ptResult)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button onClick={findPressureTemperature} className="flex-1">
                      <Calculator className="w-4 h-4 mr-2" />
                      Calcular
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setPtInputValue("")
                        setPtResult("")
                      }}
                    >
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-100">
                <CardHeader>
                  <CardTitle>Tabla de Referencia - {selectedRefrigerant}</CardTitle>
                  <CardDescription>Valores de presión y temperatura de saturación</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="max-h-96 overflow-y-auto">
                    <table className="w-full text-sm">
                      <thead className="sticky top-0 bg-white border-b">
                        <tr>
                          <th className="text-left p-2">Temp (°C)</th>
                          <th className="text-left p-2">Temp (°F)</th>
                          <th className="text-left p-2">PSI</th>
                          <th className="text-left p-2">Bar</th>
                        </tr>
                      </thead>
                      <tbody>
                        {refrigerantData[selectedRefrigerant].map((row, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50">
                            <td className="p-2 font-medium">{row.temp}</td>
                            <td className="p-2">{((row.temp * 9) / 5 + 32).toFixed(1)}</td>
                            <td className="p-2 text-blue-600 font-medium">{row.psi.toFixed(1)}</td>
                            <td className="p-2 text-green-600 font-medium">{row.bar.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <h4 className="font-medium text-purple-900 mb-2">Información del Refrigerante</h4>
                    <div className="text-sm text-purple-700 space-y-1">
                      {selectedRefrigerant === "R134a" && (
                        <>
                          <p>• HFC (Hidrofluorocarbono) - No daña la capa de ozono</p>
                          <p>• Usado en sistemas automotrices y comerciales</p>
                          <p>• Temperatura crítica: 101.1°C</p>
                        </>
                      )}
                      {selectedRefrigerant === "R404A" && (
                        <>
                          <p>• Mezcla HFC - Reemplazo del R-502</p>
                          <p>• Ideal para baja y media temperatura</p>
                          <p>• Temperatura crítica: 72.1°C</p>
                        </>
                      )}
                      {selectedRefrigerant === "R22" && (
                        <>
                          <p>• HCFC - En proceso de eliminación</p>
                          <p>• Ampliamente usado en sistemas antiguos</p>
                          <p>• Temperatura crítica: 96.1°C</p>
                        </>
                      )}
                      {selectedRefrigerant === "R410A" && (
                        <>
                          <p>• Mezcla HFC - Reemplazo del R-22</p>
                          <p>• Alta presión de operación</p>
                          <p>• Temperatura crítica: 71.3°C</p>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Ohm's Law */}
          <TabsContent value="ohm-law">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-2 border-yellow-200">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Lightbulb className="w-5 h-5 mr-2 text-yellow-600" />
                    Calculadora Ley de Ohm
                  </CardTitle>
                  <CardDescription>Calcula voltaje, corriente o resistencia usando V = I × R</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="ohm-mode">¿Qué deseas calcular?</Label>
                    <Select value={ohmMode} onValueChange={setOhmMode}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="find-voltage">Voltaje (V = I × R)</SelectItem>
                        <SelectItem value="find-current">Corriente (I = V ÷ R)</SelectItem>
                        <SelectItem value="find-resistance">Resistencia (R = V ÷ I)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="voltage">Voltaje (V)</Label>
                      <Input
                        id="voltage"
                        type="number"
                        placeholder="Voltios"
                        value={voltage}
                        onChange={(e) => setVoltage(e.target.value)}
                        disabled={ohmMode === "find-voltage"}
                      />
                    </div>
                    <div>
                      <Label htmlFor="current">Corriente (I)</Label>
                      <Input
                        id="current"
                        type="number"
                        placeholder="Amperios"
                        value={current}
                        onChange={(e) => setCurrent(e.target.value)}
                        disabled={ohmMode === "find-current"}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="resistance">Resistencia (R)</Label>
                    <Input
                      id="resistance"
                      type="number"
                      placeholder="Ohmios"
                      value={resistance}
                      onChange={(e) => setResistance(e.target.value)}
                      disabled={ohmMode === "find-resistance"}
                    />
                  </div>

                  <div>
                    <Label htmlFor="ohm-result">Resultado</Label>
                    <div className="relative">
                      <Input id="ohm-result" value={ohmResult} readOnly className="bg-gray-50" />
                      {ohmResult && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                          onClick={() => copyToClipboard(ohmResult)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button onClick={calculateOhm} className="flex-1">
                      <Calculator className="w-4 h-4 mr-2" />
                      Calcular
                    </Button>
                    <Button variant="outline" onClick={() => clearAll("ohm")}>
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-yellow-100">
                <CardHeader>
                  <CardTitle>Fórmulas y Ejemplos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <h4 className="font-medium text-yellow-900 mb-2">Fórmulas Básicas</h4>
                      <div className="text-sm text-yellow-700 space-y-1">
                        <p>• V = I × R (Voltaje = Corriente × Resistencia)</p>
                        <p>• I = V ÷ R (Corriente = Voltaje ÷ Resistencia)</p>
                        <p>• R = V ÷ I (Resistencia = Voltaje ÷ Corriente)</p>
                      </div>
                    </div>

                    <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <h4 className="font-medium text-yellow-900 mb-2">Ejemplo Práctico</h4>
                      <div className="text-sm text-yellow-700 space-y-1">
                        <p>Motor de ventilador:</p>
                        <p>• Voltaje: 220V</p>
                        <p>• Corriente: 2.5A</p>
                        <p>• Resistencia: 220 ÷ 2.5 = 88Ω</p>
                      </div>
                    </div>

                    <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <h4 className="font-medium text-yellow-900 mb-2">Potencia Eléctrica</h4>
                      <div className="text-sm text-yellow-700 space-y-1">
                        <p>• P = V × I (Potencia = Voltaje × Corriente)</p>
                        <p>• P = I² × R (Potencia = Corriente² × Resistencia)</p>
                        <p>• P = V² ÷ R (Potencia = Voltaje² ÷ Resistencia)</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Power Conversion */}
          <TabsContent value="power">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-2 border-indigo-200">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-indigo-600" />
                    Conversión de Potencia
                  </CardTitle>
                  <CardDescription>Convierte entre diferentes unidades de potencia</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="power-value">Valor</Label>
                      <Input
                        id="power-value"
                        type="number"
                        placeholder="Ingresa el valor"
                        value={powerValue}
                        onChange={(e) => setPowerValue(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="power-from">De</Label>
                      <Select value={powerFromUnit} onValueChange={setPowerFromUnit}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="W">Watts (W)</SelectItem>
                          <SelectItem value="kW">Kilowatts (kW)</SelectItem>
                          <SelectItem value="HP">Caballos de Fuerza (HP)</SelectItem>
                          <SelectItem value="BTU/h">BTU por hora</SelectItem>
                          <SelectItem value="kcal/h">Kcal por hora</SelectItem>
                          <SelectItem value="TR">Toneladas de Refrigeración</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRightLeft className="w-6 h-6 text-gray-400" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="power-result">Resultado</Label>
                      <div className="relative">
                        <Input id="power-result" value={powerResult} readOnly className="bg-gray-50" />
                        {powerResult && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                            onClick={() => copyToClipboard(powerResult)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="power-to">A</Label>
                      <Select value={powerToUnit} onValueChange={setPowerToUnit}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="W">Watts (W)</SelectItem>
                          <SelectItem value="kW">Kilowatts (kW)</SelectItem>
                          <SelectItem value="HP">Caballos de Fuerza (HP)</SelectItem>
                          <SelectItem value="BTU/h">BTU por hora</SelectItem>
                          <SelectItem value="kcal/h">Kcal por hora</SelectItem>
                          <SelectItem value="TR">Toneladas de Refrigeración</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button onClick={convertPower} className="flex-1">
                      <Calculator className="w-4 h-4 mr-2" />
                      Convertir
                    </Button>
                    <Button variant="outline" onClick={() => clearAll("power")}>
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-indigo-100">
                <CardHeader>
                  <CardTitle>Equivalencias Comunes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                      <div className="font-medium text-indigo-900">1 HP (Caballo de Fuerza)</div>
                      <div className="text-sm text-indigo-700">745.7 W = 0.746 kW</div>
                    </div>
                    <div className="p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                      <div className="font-medium text-indigo-900">1 Tonelada de Refrigeración</div>
                      <div className="text-sm text-indigo-700">3,516.85 W = 12,000 BTU/h</div>
                    </div>
                    <div className="p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                      <div className="font-medium text-indigo-900">1 kW</div>
                      <div className="text-sm text-indigo-700">1,000 W = 3,412 BTU/h</div>
                    </div>
                    <div className="p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                      <div className="font-medium text-indigo-900">Compresor típico 5 HP</div>
                      <div className="text-sm text-indigo-700">3,728 W = 3.73 kW</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* BTU Calculator Section */}
        <div className="mt-12">
          <Card className="border-2 border-cyan-200">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Thermometer className="w-5 h-5 mr-2 text-cyan-600" />
                Calculadora de Capacidad BTU
              </CardTitle>
              <CardDescription>Calcula la capacidad de refrigeración requerida para un contenedor</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900">Dimensiones del Contenedor</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="container-length">Largo (m)</Label>
                      <Input
                        id="container-length"
                        type="number"
                        placeholder="12.2"
                        value={containerLength}
                        onChange={(e) => setContainerLength(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="container-width">Ancho (m)</Label>
                      <Input
                        id="container-width"
                        type="number"
                        placeholder="2.4"
                        value={containerWidth}
                        onChange={(e) => setContainerWidth(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="container-height">Alto (m)</Label>
                      <Input
                        id="container-height"
                        type="number"
                        placeholder="2.6"
                        value={containerHeight}
                        onChange={(e) => setContainerHeight(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="ambient-temp">Temperatura Ambiente (°C)</Label>
                      <Input
                        id="ambient-temp"
                        type="number"
                        placeholder="35"
                        value={ambientTemp}
                        onChange={(e) => setAmbientTemp(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="target-temp">Temperatura Objetivo (°C)</Label>
                      <Input
                        id="target-temp"
                        type="number"
                        placeholder="-18"
                        value={targetTemp}
                        onChange={(e) => setTargetTemp(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="insulation">Calidad del Aislamiento</Label>
                    <Select value={insulation} onValueChange={setInsulation}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="poor">Pobre (contenedor viejo)</SelectItem>
                        <SelectItem value="standard">Estándar (contenedor normal)</SelectItem>
                        <SelectItem value="good">Bueno (contenedor nuevo)</SelectItem>
                        <SelectItem value="excellent">Excelente (super aislado)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex space-x-2">
                    <Button onClick={calculateBTU} className="flex-1">
                      <Calculator className="w-4 h-4 mr-2" />
                      Calcular BTU
                    </Button>
                    <Button variant="outline" onClick={() => clearAll("btu")}>
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="btu-result">Capacidad Requerida</Label>
                    <div className="relative">
                      <Input id="btu-result" value={btuResult} readOnly className="bg-gray-50 text-lg font-semibold" />
                      {btuResult && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                          onClick={() => copyToClipboard(btuResult)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 bg-cyan-50 rounded-lg border border-cyan-200">
                      <h4 className="font-medium text-cyan-900 mb-2">Contenedores Estándar</h4>
                      <div className="text-sm text-cyan-700 space-y-1">
                        <p>• 20' (6.1 × 2.4 × 2.6 m) = ~76 m³</p>
                        <p>• 40' (12.2 × 2.4 × 2.6 m) = ~76 m³</p>
                        <p>• 40' HC (12.2 × 2.4 × 2.9 m) = ~85 m³</p>
                      </div>
                    </div>

                    <div className="p-3 bg-cyan-50 rounded-lg border border-cyan-200">
                      <h4 className="font-medium text-cyan-900 mb-2">Factores de Cálculo</h4>
                      <div className="text-sm text-cyan-700 space-y-1">
                        <p>• Carga térmica base: 35 BTU/h por m³ por °C</p>
                        <p>• Factor de seguridad: 20%</p>
                        <p>• Considera: infiltración, radiación solar, carga del producto</p>
                      </div>
                    </div>

                    <div className="p-3 bg-cyan-50 rounded-lg border border-cyan-200">
                      <h4 className="font-medium text-cyan-900 mb-2">Unidades Típicas</h4>
                      <div className="text-sm text-cyan-700 space-y-1">
                        <p>• Contenedor 20': 2-3 TR (24,000-36,000 BTU/h)</p>
                        <p>• Contenedor 40': 3-5 TR (36,000-60,000 BTU/h)</p>
                        <p>• 1 TR = 12,000 BTU/h = 3,517 W</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
