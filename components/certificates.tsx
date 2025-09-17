"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Award, ExternalLink } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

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

  return (
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.certificatesTitle}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.certificatesSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-500 overflow-hidden hover:-translate-y-2 hover:scale-105"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={cert.imageUrl || "/placeholder.svg"}
                  alt={`${t[cert.titleKey as keyof typeof t]} certificate`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent group-hover:from-black/40 transition-all duration-300" />
              </div>

              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="h-5 w-5 text-primary" />
                    <Badge variant="secondary" className="text-xs">
                      {t.certified}
                    </Badge>
                  </div>
                  <a
                    href={cert.verifyUrl}
                    className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 duration-300"
                    aria-label="Verify certificate"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors duration-300">
                  {t[cert.titleKey as keyof typeof t] as string}
                </CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <span>{t[cert.issuerKey as keyof typeof t] as string}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{cert.date}</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {t[cert.descriptionKey as keyof typeof t] as string}
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {cert.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="outline"
                      className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  {t.credentialId} {cert.credentialId}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
