"use client"

import Head from "next/head"
import { useLanguage } from "@/hooks/use-language"

interface SEOHeadProps {
  title?: string
  description?: string
  canonical?: string
}

export function SEOHead({ title, description, canonical }: SEOHeadProps) {
  const { language } = useLanguage()

  const siteTitle = "ReeferTec"
  const defaultDescription = {
    es: "Plataforma especializada en manuales técnicos para contenedores refrigerados y equipos de refrigeración industrial",
    en: "Specialized platform for technical manuals for refrigerated containers and industrial refrigeration equipment",
    pt: "Plataforma especializada em manuais técnicos para contêineres refrigerados e equipamentos de refrigeração industrial",
  }

  const fullTitle = title ? `${title} | ${siteTitle}` : `${siteTitle} - Manuales Técnicos de Refrigeración`
  const metaDescription = description || defaultDescription[language]
  const currentUrl = canonical || `https://reefertec.com`

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      {/* Language and Locale */}
      <html lang={language} />
      <meta property="og:locale" content={language === "es" ? "es_ES" : language === "en" ? "en_US" : "pt_BR"} />

      {/* Canonical URL */}
      <link rel="canonical" href={currentUrl} />

      {/* Hreflang Tags */}
      <link rel="alternate" hrefLang="es" href={`https://reefertec.com${canonical || ""}`} />
      <link rel="alternate" hrefLang="en" href={`https://reefertec.com/en${canonical || ""}`} />
      <link rel="alternate" hrefLang="pt" href={`https://reefertec.com/pt${canonical || ""}`} />
      <link rel="alternate" hrefLang="x-default" href={`https://reefertec.com${canonical || ""}`} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="ReeferTec" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />

      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="ReeferTec" />
      <meta name="generator" content="ReeferTec" />
    </Head>
  )
}
