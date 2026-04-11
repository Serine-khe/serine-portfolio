"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Award, ExternalLink, Clock } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { useState } from "react"
import { motion } from "framer-motion"

const certificates = [
  {
    titleKey: "tcfFrenchTitle",
    issuerKey: "tcfFrenchIssuer",
    date: "2024",
    descriptionKey: "tcfFrenchDescription",
    skills: ["French Language", "C2 Level", "Communication", "Cultural Understanding"],
    credentialId: "TCF-C2-2024-001",
    verifyUrl: "#",
    imageUrl: "/tcf-french-certificate.jpg",
  },
  {
    titleKey: "efsetTitle",
    issuerKey: "efsetIssuer",
    date: "2024",
    descriptionKey: "efsetDescription",
    skills: ["English Language", "C2 Level", "Academic English", "Professional Communication"],
    credentialId: "EFSET-C2-2024-002",
    verifyUrl: "#",
    imageUrl: "/ef-set-english-certificate.jpg",
  },
  {
    titleKey: "tedxCertificateTitle",
    issuerKey: "tedxCertificateIssuer",
    date: "2025",
    descriptionKey: "tedxCertificateDescription",
    skills: ["Event Organization", "Social Media Management", "Digital Marketing", "Team Collaboration"],
    credentialId: "TEDX-ORG-2025-003",
    verifyUrl: "#",
    imageUrl: "/tedx-organizer-certificate.jpg",
  },
]

export function Certificates() {
  const { t } = useLanguage()
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4 uppercase tracking-tight"
          >
            {t.certificatesTitle}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            {t.certificatesSubtitle}
          </motion.p>
        </div>

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md p-1 bg-gradient-to-br from-primary via-accent to-primary rounded-[2rem] shadow-2xl"
          >
            <div className="bg-background/90 backdrop-blur-xl rounded-[1.9rem] p-10 text-center space-y-6">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Clock className="w-10 h-10 text-primary animate-pulse" />
              </div>
              <div>
                <h3 className="font-heading text-3xl font-bold uppercase tracking-tight mb-2">Coming Soon</h3>
                <p className="text-muted-foreground text-lg">
                  This section is being updated with new certifications and achievements. Stay tuned!
                </p>
              </div>
              <div className="pt-4">
                <div className="h-1.5 w-24 bg-muted-foreground/20 rounded-full mx-auto overflow-hidden">
                  <div className="h-full w-1/2 bg-primary animate-[shimmer_2s_infinite_linear]" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="hidden grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Temporarily hidden certificates
          {certificates.map((cert, index) => {
            const isHovered = hoveredIndex === index
            const isOtherHovered = hoveredIndex !== null && hoveredIndex !== index

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative"
              >
                <Card
                  className={`group relative h-full flex flex-col bg-card/60 backdrop-blur-xl border border-primary/10 overflow-hidden transition-all duration-500 ease-out 
                  ${isHovered ? "scale-[1.05] shadow-[0_20px_40px_rgba(56,67,208,0.25)] z-10 border-primary/50" : ""} 
                  ${isOtherHovered ? "scale-[0.98] opacity-50 blur-[2px]" : "hover:shadow-xl"}`}
                >
                  <div className="relative h-56 w-full overflow-hidden bg-muted/50 p-6 flex items-center justify-center">
                    <div className="relative w-full h-full shadow-lg rounded-md overflow-hidden transform transition-transform duration-700 ease-out group-hover:scale-110">
                       <Image
                        src={cert.imageUrl || "/placeholder.svg"}
                        alt={`${t[cert.titleKey as keyof typeof t]} certificate`}
                         fill
                         className="object-cover"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                    </div>
                  </div>

                  <CardHeader className="flex-none pt-6 pb-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="p-2 bg-primary/10 rounded-full text-primary">
                          <Award className="h-4 w-4" />
                        </div>
                        <Badge variant="secondary" className="text-xs bg-primary/5 hover:bg-primary/10 text-primary border-primary/20">
                          {t.certified}
                        </Badge>
                      </div>
                      <a
                        href={cert.verifyUrl}
                        className="text-muted-foreground bg-secondary/50 p-2 rounded-full hover:bg-primary hover:text-white transition-all hover:scale-110 duration-300 shadow-sm"
                        aria-label="Verify certificate"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                    <CardTitle className="text-xl font-heading uppercase tracking-tight group-hover:text-primary transition-colors duration-300 leading-tight">
                      {t[cert.titleKey as keyof typeof t] as string}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 pt-1 font-medium text-primary/80">
                      <span>{t[cert.issuerKey as keyof typeof t] as string}</span>
                      <span className="text-muted-foreground">•</span>
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{cert.date}</span>
                      </div>
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="flex-grow flex flex-col justify-between pt-2">
                    <p className="text-sm text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
                      {t[cert.descriptionKey as keyof typeof t] as string}
                    </p>
                    <div>
                      <div className="flex flex-wrap gap-2 mb-5">
                        {cert.skills.map((skill, skillIndex) => (
                          <Badge
                            key={skillIndex}
                            variant="outline"
                            className="text-[10px] uppercase font-semibold tracking-wider hover:border-primary hover:text-primary transition-colors duration-300"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <div className="pt-4 border-t border-border mt-auto flex items-center justify-between">
                         <p className="text-xs text-muted-foreground/70 font-mono tracking-tight">
                          {t.credentialId}: <span className="font-semibold text-foreground/80">{cert.credentialId}</span>
                         </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
          */}
        </div>
      </div>
    </section>
  )
}
