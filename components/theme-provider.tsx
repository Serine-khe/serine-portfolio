"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

type Theme = "dark" | "light" | "system"

type ThemeProviderContextType = {
  theme: Theme
  setTheme: (theme: Theme) => void
  resolvedTheme: "dark" | "light"
}

const ThemeProviderContext = createContext<ThemeProviderContextType | undefined>(undefined)

export function ThemeProvider({
  children,
  defaultTheme = "dark", // default is now dark
  attribute = "class",
}: {
  children: React.ReactNode
  defaultTheme?: Theme
  attribute?: string
}) {
  const [theme, setTheme] = useState<Theme>(defaultTheme)
  const [resolvedTheme, setResolvedTheme] = useState<"dark" | "light">("dark")

  useEffect(() => {
    // Get from localStorage or fall back to already-set class
    const stored = localStorage.getItem("theme") as Theme
    if (stored) {
      setTheme(stored)
    } else {
      // Check what class is already on <html>
      const hasDark = document.documentElement.classList.contains("dark")
      const hasLight = document.documentElement.classList.contains("light")
      if (hasDark) setTheme("dark")
      else if (hasLight) setTheme("light")
      else setTheme(defaultTheme)
    }
  }, [defaultTheme])

  useEffect(() => {
    const root = window.document.documentElement

    let resolved: "dark" | "light"
    if (theme === "system") {
      resolved = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    } else {
      resolved = theme
    }

    setResolvedTheme(resolved)

    if (attribute === "class") {
      root.classList.remove("light", "dark")
      root.classList.add(resolved)
    }

    localStorage.setItem("theme", theme)
  }, [theme, attribute])

  const value = {
    theme,
    setTheme,
    resolvedTheme,
  }

  return <ThemeProviderContext.Provider value={value}>{children}</ThemeProviderContext.Provider>
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
