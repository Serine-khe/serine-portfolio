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
          <h2 className="font-sora font-bold text-4xl md:text-5xl text-foreground mb-4">{t.aboutTitle}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{t.aboutSubtitle}</p>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Left Column - Profile Photo */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative group">
              <div className="relative w-80 h-80 rounded-3xl overflow-hidden bg-gradient-to-br from-violet-500/10 to-green-500/10 p-1 transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-2">
                <div className="w-full h-full rounded-3xl overflow-hidden bg-background border-4 border-background shadow-2xl">
                  <img
                    src="/profile-serine.jpg"
                    alt="Serine - Software Engineering Student"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-500/20 to-green-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </div>
          </div>

          {/* Right Column - Bio */}
          <div className="space-y-6">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-foreground leading-relaxed">{t.aboutBio1}</p>
              <p className="text-muted-foreground leading-relaxed">{t.aboutBio2}</p>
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
                  <DialogTitle className="font-sora text-2xl">{t.dialogTitle}</DialogTitle>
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
          <h3 className="font-sora font-semibold text-2xl text-foreground mb-12 text-center">{t.timelineTitle}</h3>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-green-500 to-violet-500 opacity-30" />
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-green-500 to-violet-500 opacity-60 animate-pulse" />

            <div className="space-y-12">
              {timelineItems.map((item, index) => {
                const Icon = item.icon
                return (
                  <div key={index} className="relative flex items-start space-x-6">
                    <div className="relative z-10 flex items-center justify-center">
                      <div
                        className={`w-16 h-16 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
                          item.status === "current"
                            ? "bg-gradient-to-br from-violet-500 to-green-500 border-background shadow-lg shadow-violet-500/25"
                            : "bg-background border-violet-500/50 hover:border-violet-500"
                        }`}
                      >
                        <Icon className={`h-6 w-6 ${item.status === "current" ? "text-white" : "text-violet-500"}`} />
                      </div>
                      {item.status === "current" && (
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 to-green-500 opacity-20 animate-ping" />
                      )}
                    </div>

                    <div className="flex-1 pb-8">
                      <div className="bg-card border border-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-violet-500 bg-violet-500/10 px-3 py-1 rounded-full">
                            {item.year}
                          </span>
                          {item.status === "current" && (
                            <span className="text-xs font-medium text-green-500 bg-green-500/10 px-2 py-1 rounded-full animate-pulse">
                              {t.inProgress}
                            </span>
                          )}
                        </div>
                        <h4 className="font-sora font-semibold text-xl text-foreground mb-2">{item.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                      </div>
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
