"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"
import { ArrowDown } from "lucide-react"
import { useEffect, useState } from "react"

export function Hero() {
  const { t } = useLanguage()
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const fullText = "Serine"

  useEffect(() => {
    let currentIndex = 0
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex))
        currentIndex++
      } else {
        setIsTyping(false)
        clearInterval(typingInterval)
      }
    }, 150)

    return () => clearInterval(typingInterval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-background/95">
      {/* Animated sine wave background */}
      <div className="absolute inset-0 opacity-20">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <path
            d="M0,400 Q300,200 600,400 T1200,400 L1200,800 L0,800 Z"
            fill="url(#waveGradient)"
            className="animate-pulse"
          />
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(124, 58, 237)" stopOpacity="0.1" />
              <stop offset="50%" stopColor="rgb(34, 197, 94)" stopOpacity="0.1" />
              <stop offset="100%" stopColor="rgb(124, 58, 237)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center space-y-6 sm:space-y-8 px-4 sm:px-6 max-w-6xl mx-auto">
        {/* Main heading with typewriter effect */}
        <div className="space-y-4 sm:space-y-6">
          <h1 className="font-mono font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-foreground tracking-tight relative leading-none">
            <span
              className="text-foreground"
              style={{
                background: "linear-gradient(to right, rgb(124, 58, 237), rgb(59, 130, 246), rgb(34, 197, 94))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                // Fallback for browsers that don't support background-clip
                color: "rgb(124, 58, 237)",
              }}
            >
              {displayedText}
            </span>
            {isTyping && <span className="animate-pulse text-violet-500 ml-1">|</span>}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
            {t.heroSubtitle}
          </p>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground/80 max-w-3xl mx-auto leading-relaxed px-2">
            {t.heroDescription}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-6 sm:pt-8 px-4">
          <Button
            size="lg"
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
            className="group relative w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-medium bg-violet-600 hover:bg-violet-700 text-white border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            {t.viewWork}
            <div className="absolute inset-0 rounded-md bg-gradient-to-r from-violet-500/20 to-green-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="group relative w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-medium bg-background/50 backdrop-blur-sm border-border hover:bg-background/80 hover:border-violet-500/50 transition-all duration-300 hover:scale-105"
          >
            {t.getInTouch}
            <div className="absolute inset-0 rounded-md bg-gradient-to-r from-violet-500/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
          </Button>
        </div>
      </div>

      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <div className="w-5 sm:w-6 h-8 sm:h-10 border-2 border-muted-foreground/60 rounded-full flex justify-center">
            <div className="w-1 h-2 sm:h-3 bg-muted-foreground/60 rounded-full mt-1 sm:mt-2 animate-pulse" />
          </div>
          <ArrowDown className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground/60" />
        </div>
      </div>
    </section>
  )
}
