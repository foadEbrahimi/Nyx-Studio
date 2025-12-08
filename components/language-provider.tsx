"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "fa"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  mounted: boolean
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    "nav.services": "Services",
    "nav.portfolio": "Portfolio",
    "nav.pricing": "Pricing",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.demo": "Get a Free Demo",
    // Footer
    "footer.description":
      "Helping local businesses compete with big brands through modern, professional web design. Fast delivery, affordable pricing, stunning results.",
    "footer.navigation": "Navigation",
    "footer.services": "Services",
    "footer.rights": "All rights reserved.",
    // Theme
    "theme.light": "Light",
    "theme.dark": "Dark",
  },
  fa: {
    // Navigation
    "nav.services": "خدمات",
    "nav.portfolio": "نمونه کارها",
    "nav.pricing": "قیمت‌ها",
    "nav.about": "درباره ما",
    "nav.contact": "تماس",
    "nav.demo": "دموی رایگان",
    // Footer
    "footer.description":
      "کمک به کسب‌وکارهای محلی برای رقابت با برندهای بزرگ از طریق طراحی وب مدرن و حرفه‌ای. تحویل سریع، قیمت مناسب، نتایج خیره‌کننده.",
    "footer.navigation": "ناوبری",
    "footer.services": "خدمات",
    "footer.rights": "تمامی حقوق محفوظ است.",
    // Theme
    "theme.light": "روشن",
    "theme.dark": "تاریک",
  },
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: (key: string) => key,
  mounted: false,
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem("language") as Language | null
    if (stored) {
      setLanguage(stored)
    }
  }, [])

  useEffect(() => {
    if (!mounted) return
    localStorage.setItem("language", language)
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr"
  }, [language, mounted])

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t, mounted }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}
