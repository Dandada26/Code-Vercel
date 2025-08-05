"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type Language = "es" | "en" | "pt"

export interface Translations {
  [key: string]: {
    [K in Language]: string
  }
}

const translations: Translations = {
  // Header
  "nav.home": {
    es: "Inicio",
    en: "Home",
    pt: "Início",
  },
  "nav.manuals": {
    es: "Manuales",
    en: "Manuals",
    pt: "Manuais",
  },
  "nav.tools": {
    es: "Herramientas",
    en: "Tools",
    pt: "Ferramentas",
  },
  "nav.blog": {
    es: "Blog",
    en: "Blog",
    pt: "Blog",
  },
  "nav.about": {
    es: "Acerca",
    en: "About",
    pt: "Sobre",
  },
  "nav.contact": {
    es: "Contacto",
    en: "Contact",
    pt: "Contato",
  },

  // Home page
  "home.hero.title": {
    es: "Manuales Técnicos de Refrigeración",
    en: "Refrigeration Technical Manuals",
    pt: "Manuais Técnicos de Refrigeração",
  },
  "home.hero.subtitle": {
    es: "Encuentra manuales técnicos, diagramas y especificaciones para contenedores refrigerados y equipos de refrigeración industrial",
    en: "Find technical manuals, diagrams and specifications for refrigerated containers and industrial refrigeration equipment",
    pt: "Encontre manuais técnicos, diagramas e especificações para contêineres refrigerados e equipamentos de refrigeração industrial",
  },
  "home.search.placeholder": {
    es: "Buscar por marca, modelo o código...",
    en: "Search by brand, model or code...",
    pt: "Pesquisar por marca, modelo ou código...",
  },
  "home.search.button": {
    es: "Buscar Manuales",
    en: "Search Manuals",
    pt: "Pesquisar Manuais",
  },
  "home.brands.title": {
    es: "Marcas Principales",
    en: "Main Brands",
    pt: "Principais Marcas",
  },
  "home.tools.title": {
    es: "Herramientas Técnicas",
    en: "Technical Tools",
    pt: "Ferramentas Técnicas",
  },
  "home.tools.subtitle": {
    es: "Calculadoras y conversores especializados para técnicos",
    en: "Specialized calculators and converters for technicians",
    pt: "Calculadoras e conversores especializados para técnicos",
  },
  "home.tools.explore": {
    es: "Explorar Todas las Herramientas",
    en: "Explore All Tools",
    pt: "Explorar Todas as Ferramentas",
  },
  "home.featured.title": {
    es: "Manuales Destacados",
    en: "Featured Manuals",
    pt: "Manuais em Destaque",
  },
  "home.featured.view": {
    es: "Ver Manual",
    en: "View Manual",
    pt: "Ver Manual",
  },
  "home.featured.download": {
    es: "Descargar PDF",
    en: "Download PDF",
    pt: "Baixar PDF",
  },

  // Tools
  "tools.amperage": {
    es: "Conversión de Amperaje",
    en: "Amperage Conversion",
    pt: "Conversão de Amperagem",
  },
  "tools.pressure": {
    es: "Conversión de Presión",
    en: "Pressure Conversion",
    pt: "Conversão de Pressão",
  },
  "tools.temperature": {
    es: "Conversión de Temperatura",
    en: "Temperature Conversion",
    pt: "Conversão de Temperatura",
  },
  "tools.resistance": {
    es: "Conversión de Resistencia",
    en: "Resistance Conversion",
    pt: "Conversão de Resistência",
  },
  "tools.pt_table": {
    es: "Tabla P-T Refrigerantes",
    en: "P-T Table Refrigerants",
    pt: "Tabela P-T Refrigerantes",
  },
  "tools.ohm_law": {
    es: "Ley de Ohm",
    en: "Ohm's Law",
    pt: "Lei de Ohm",
  },
  "tools.power": {
    es: "Conversión de Potencia",
    en: "Power Conversion",
    pt: "Conversão de Potência",
  },

  // Footer
  "footer.company": {
    es: "ReeferTec",
    en: "ReeferTec",
    pt: "ReeferTec",
  },
  "footer.description": {
    es: "Plataforma especializada en manuales técnicos para equipos de refrigeración",
    en: "Specialized platform for technical manuals of refrigeration equipment",
    pt: "Plataforma especializada em manuais técnicos para equipamentos de refrigeração",
  },
  "footer.links": {
    es: "Enlaces",
    en: "Links",
    pt: "Links",
  },
  "footer.legal": {
    es: "Legal",
    en: "Legal",
    pt: "Legal",
  },
  "footer.tools": {
    es: "Herramientas",
    en: "Tools",
    pt: "Ferramentas",
  },
  "footer.privacy": {
    es: "Privacidad",
    en: "Privacy",
    pt: "Privacidade",
  },
  "footer.terms": {
    es: "Términos",
    en: "Terms",
    pt: "Termos",
  },
  "footer.cookies": {
    es: "Cookies",
    en: "Cookies",
    pt: "Cookies",
  },
  "footer.legal_notice": {
    es: "Aviso Legal",
    en: "Legal Notice",
    pt: "Aviso Legal",
  },
  "footer.rights": {
    es: "Todos los derechos reservados",
    en: "All rights reserved",
    pt: "Todos os direitos reservados",
  },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("es")

  // Load saved language from localStorage
  useEffect(() => {
    const savedLanguage = localStorage.getItem("reefertec-language") as Language
    if (savedLanguage && ["es", "en", "pt"].includes(savedLanguage)) {
      setLanguage(savedLanguage)
    }
  }, [])

  // Save language to localStorage when changed
  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("reefertec-language", lang)
  }

  const t = (key: string): string => {
    return translations[key]?.[language] || translations[key]?.["es"] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
