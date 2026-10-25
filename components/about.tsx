"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Download, GraduationCap, BookOpen } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import BorderGlow from "./BorderGlow"
import StickerPeel from "./StickerPeel"
import { motion } from "framer-motion"

const diplomaLanguages = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "it", label: "Italiano" },
  { code: "es", label: "Español" },
  { code: "de", label: "Deutsch" },
  { code: "pt", label: "Português" },
]

const diplomaFiles: { [key: string]: string } = {
  en: "/guides/state-engineering-en.pdf",
  fr: "/guides/state-engineering-fr.pdf",
  it: "/guides/state-engineering-it.pdf",
  es: "/guides/state-engineering-es.pdf",
  de: "/guides/state-engineering-de.pdf",
  pt: "/guides/state-engineering-pt.pdf",
}

export function About() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { t } = useLanguage()

  const timelineItems = [
    {
      year: "2022",
      title: t.timelineHighSchoolTitle,
      description: t.timelineHighSchoolDescription,
      icon: GraduationCap,
      status: "completed",
    },
    {
      year: "2022-2028",
      title: t.timelineEngineeringTitle,
      description: t.timelineEngineeringDescription,
      icon: BookOpen,
      status: "current",
    },
  ]

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4 uppercase tracking-tight"
          >
            {t.aboutTitle}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            {t.aboutSubtitle}
          </motion.p>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Left Column - Profile Photo */}
          <div className="flex justify-center lg:justify-start lg:pl-10">
            <div className="relative w-full max-w-[450px] h-[450px] mb-10 lg:mb-0">
               <StickerPeel
                  imageSrc="/sticker-v3.png"
                  width={400}
                  rotate={0}
                  peelBackHoverPct={30}
                  peelBackActivePct={40}
                  shadowIntensity={0.5}
                  lightingIntensity={0.1}
                  initialPosition={{ x: 0, y: 0 }}
                  peelDirection={0}
                />
            </div>
          </div>

          {/* Right Column - Mac Code Editor Bio */}
          <div className="space-y-6">
            <div className="rounded-xl overflow-hidden border border-primary/20 dark:border-border shadow-2xl bg-white/90 dark:bg-[#0d1117] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(56,67,208,0.15)]">
              {/* Mac Window Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-100 dark:bg-[#161b22] border-b border-primary/10 dark:border-[#30363d]">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c941]" />
                <span className="ml-4 text-xs text-slate-500 dark:text-[#8b949e] font-mono">about_me.ts</span>
              </div>
              {/* Code Content */}
              <div className="p-5 font-mono text-sm leading-relaxed overflow-auto max-h-[400px] custom-scrollbar">
                <pre className="whitespace-pre-wrap">
                  <code>
                    <span className="text-slate-400 dark:text-[#8b949e]">{"// "}{t.aboutSubtitle}</span>{"\n"}
                    {"\n"}
                    <span className="text-pink-500 dark:text-[#ff7b72]">const</span>{" "}
                    <span className="text-primary dark:text-[#d2a8ff]">aboutMe</span>{" "}
                    <span className="text-pink-500 dark:text-[#ff7b72]">=</span>{" "}
                    <span className="text-slate-700 dark:text-[#c9d1d9]">{"{"}</span>{"\n"}
                    {"  "}<span className="text-blue-600 dark:text-[#79c0ff]">name</span><span className="text-slate-700 dark:text-[#c9d1d9]">:</span>{" "}
                    <span className="text-pink-600 dark:text-[#a5d6ff]">{'"Serine"'}</span><span className="text-slate-700 dark:text-[#c9d1d9]">,</span>{"\n"}
                    {"  "}<span className="text-blue-600 dark:text-[#79c0ff]">role</span><span className="text-slate-700 dark:text-[#c9d1d9]">:</span>{" "}
                    <span className="text-pink-600 dark:text-[#a5d6ff]">{'"Software Engineering Student"'}</span><span className="text-slate-700 dark:text-[#c9d1d9]">,</span>{"\n"}
                    {"  "}<span className="text-blue-600 dark:text-[#79c0ff]">year</span><span className="text-slate-700 dark:text-[#c9d1d9]">:</span>{" "}
                    <span className="text-blue-600 dark:text-[#79c0ff]">3</span><span className="text-slate-700 dark:text-[#c9d1d9]">,</span>{"\n"}
                    {"  "}<span className="text-blue-600 dark:text-[#79c0ff]">passion</span><span className="text-slate-700 dark:text-[#c9d1d9]">:</span>{" "}
                    <span className="text-pink-600 dark:text-[#a5d6ff]">{'"Creating digital solutions"'}</span><span className="text-slate-700 dark:text-[#c9d1d9]">,</span>{"\n"}
                    {"  "}<span className="text-blue-600 dark:text-[#79c0ff]">bio</span><span className="text-slate-700 dark:text-[#c9d1d9]">:</span>{" "}
                    <span className="text-pink-600 dark:text-[#a5d6ff]">{`"${t.aboutBio1}"`}</span><span className="text-slate-700 dark:text-[#c9d1d9]">,</span>{"\n"}
                    {"  "}<span className="text-blue-600 dark:text-[#79c0ff]">interests</span><span className="text-slate-700 dark:text-[#c9d1d9]">:</span>{" "}
                    <span className="text-pink-600 dark:text-[#a5d6ff]">{`"${t.aboutBio2}"`}</span><span className="text-slate-700 dark:text-[#c9d1d9]">,</span>{"\n"}
                    {"  "}<span className="text-blue-600 dark:text-[#79c0ff]">skills</span><span className="text-slate-700 dark:text-[#c9d1d9]">:</span>{" "}
                    <span className="text-slate-700 dark:text-[#c9d1d9]">[</span>
                    <span className="text-pink-600 dark:text-[#a5d6ff]">{'"React"'}</span><span className="text-slate-700 dark:text-[#c9d1d9]">,</span>{" "}
                    <span className="text-pink-600 dark:text-[#a5d6ff]">{'"Next.js"'}</span><span className="text-slate-700 dark:text-[#c9d1d9]">,</span>{" "}
                    <span className="text-pink-600 dark:text-[#a5d6ff]">{'"TypeScript"'}</span><span className="text-slate-700 dark:text-[#c9d1d9]">,</span>{" "}
                    <span className="text-pink-600 dark:text-[#a5d6ff]">{'"Python"'}</span>
                    <span className="text-slate-700 dark:text-[#c9d1d9]">],</span>{"\n"}
                    {"  "}<span className="text-blue-600 dark:text-[#79c0ff]">languages</span><span className="text-slate-700 dark:text-[#c9d1d9]">:</span>{" "}
                    <span className="text-slate-700 dark:text-[#c9d1d9]">[</span>
                    <span className="text-pink-600 dark:text-[#a5d6ff]">{'"French (C2, TCF)"'}</span><span className="text-slate-700 dark:text-[#c9d1d9]">,</span>{" "}
                    <span className="text-pink-600 dark:text-[#a5d6ff]">{'"English (C2, EF SET)"'}</span>
                    <span className="text-slate-700 dark:text-[#c9d1d9]">],</span>{"\n"}
                    {"  "}<span className="text-blue-600 dark:text-[#79c0ff]">available</span><span className="text-slate-700 dark:text-[#c9d1d9]">:</span>{" "}
                    <span className="text-blue-600 dark:text-[#79c0ff]">true</span>{"\n"}
                    <span className="text-slate-700 dark:text-[#c9d1d9]">{"}"}</span><span className="text-slate-700 dark:text-[#c9d1d9]">;</span>
                  </code>
                </pre>
              </div>
            </div>

            {/* State Engineer Diploma Info */}
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="group bg-transparent">
                  {t.diplomaButton}
                  <BookOpen className="ml-2 h-4 w-4 transition-transform group-hover:scale-110" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="font-heading text-2xl uppercase">{t.dialogTitle}</DialogTitle>
                  <DialogDescription className="text-base leading-relaxed pt-4">
                    {t.dialogDescription}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <p className="text-sm text-muted-foreground">{t.dialogDownloadText}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {diplomaLanguages.map((lang) => (
                      <Button
                        key={lang.code}
                        variant="ghost"
                        size="sm"
                        className="justify-start"
                        onClick={() => {
                          const link = document.createElement("a")
                          link.href = diplomaFiles[lang.code]
                          link.download = diplomaFiles[lang.code]?.split("/").pop() ?? "diploma.pdf"
                          link.click()
                        }}
                      >
                        <Download className="mr-2 h-3 w-3" />
                        {lang.label}
                      </Button>
                    ))}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Education Timeline */}
        <div className="max-w-4xl mx-auto">
          <h3 className="font-heading font-semibold text-2xl text-foreground mb-12 text-center uppercase tracking-tight">{t.timelineTitle}</h3>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary opacity-30" />
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary opacity-60 animate-pulse" />

            <div className="space-y-12">
              {timelineItems.map((item, index) => {
                const Icon = item.icon
                return (
                  <div key={index} className="relative flex items-start space-x-6">
                    <div className="relative z-10 flex items-center justify-center">
                      <div
                        className={`w-16 h-16 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
                          item.status === "current"
                            ? "bg-gradient-to-br from-primary to-accent border-background shadow-lg shadow-primary/25"
                            : "bg-background border-primary/50 hover:border-primary"
                        }`}
                      >
                        <Icon className={`h-6 w-6 ${item.status === "current" ? "text-white" : "text-primary"}`} />
                      </div>
                      {item.status === "current" && (
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent opacity-20 animate-ping" />
                      )}
                    </div>

                    <div className="flex-1 pb-8">
                      <BorderGlow
                        edgeSensitivity={30}
                        glowColor="263 70 50"
                        backgroundColor="transparent"
                        borderRadius={16}
                        glowRadius={30}
                        glowIntensity={1}
                        coneSpread={25}
                        animated={item.status === 'current'}
                        colors={['#3843D0', '#FF4F7A', '#1A1B2F']}
                      >
                        <div className="bg-card border-0 rounded-[16px] p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                              {item.year}
                            </span>
                            {item.status === "current" && (
                              <span className="text-xs font-medium text-green-500 bg-green-500/10 px-2 py-1 rounded-full animate-pulse">
                                {t.inProgress}
                              </span>
                            )}
                          </div>
                          <h4 className="font-heading font-semibold text-xl text-foreground mb-2 uppercase">{item.title}</h4>
                          <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                        </div>
                      </BorderGlow>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
