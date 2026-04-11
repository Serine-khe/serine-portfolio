"use client";

import { useLanguage } from "@/lib/language-context"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import ColorBends from "./ColorBends"
import TrueFocus from "./TrueFocus"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* ColorBends background with harmonized palette */}
      <div className="absolute inset-0 -z-10">
        <ColorBends
          colors={["#3843D0", "#FF4F7A", "#1A1B2F"]}
          rotation={1}
          speed={0.33}
          scale={1}
          frequency={1}
          warpStrength={1}
          mouseInfluence={1}
          parallax={0.5}
          noise={0.28}
          transparent={true}
          autoRotate={1}
        />
        {/* Darkening overlay to ensure text readability */}
        <div className="absolute inset-0 bg-background/50 pointer-events-none" />
        {/* Seamless transition fade to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
          
          {/* Left Content Area */}
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-md text-primary font-semibold text-sm sm:text-base animate-fade-in-up">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>{t.heroTitle}</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[9rem] font-semibold tracking-tight leading-[0.9] uppercase">
                <TrueFocus 
                  sentence="HELLO, I'M SERINE"
                  manualMode={false}
                  blurAmount={4}
                  borderColor="#3843D0"
                  glowColor="rgba(56, 67, 208, 0.4)"
                  animationDuration={0.8}
                  pauseBetweenAnimations={0.2}
                />
              </h1>
            </div>

            <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed animate-fade-in-up" style={{animationDelay: "0.2s"}}>
              {t.heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4 animate-fade-in-up" style={{animationDelay: "0.4s"}}>
              <Button
                size="lg"
                onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full sm:w-auto h-14 px-8 text-lg font-heading uppercase tracking-wide rounded-full bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-500 shadow-[0_0_40px_rgba(56,67,208,0.3)] hover:shadow-[0_0_50px_rgba(56,67,208,0.6)] group"
              >
                <span>{t.viewWork}</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full sm:w-auto h-14 px-8 text-lg font-heading uppercase tracking-wide rounded-full border-2 border-primary/30 hover:border-primary bg-background/30 backdrop-blur-md transition-all duration-500 hover:bg-primary/10"
              >
                {t.getInTouch}
              </Button>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
