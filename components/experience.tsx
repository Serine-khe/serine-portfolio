"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import Image from "next/image"
import BorderGlow from "./BorderGlow"
import { motion } from "framer-motion"

export function Experience() {
  const { t } = useLanguage()

  const experiences = [
    {
      titleKey: "sgaInternTitle",
      companyKey: "sgaInternOrg",
      location: "Algiers, Algeria",
      period: t.sgaInternDate,
      type: "Internship",
      descriptionKey: "sgaInternDescription",
      achievementsKey: "sgaInternAchievements",
      technologies: ["Banking IT", "Information Systems", "Finance"],
      logo: "/internship-logo.svg",
      logoAlt: "Société Générale Algérie Logo",
    },
    {
      titleKey: "tedxHrTitle",
      companyKey: "tedxHrOrg",
      location: "University of Boumerdes",
      period: t.tedxHrDate,
      type: "Leadership",
      descriptionKey: "tedxHrDescription",
      achievementsKey: "tedxHrAchievements",
      technologies: ["Team Management", "Recruitment", "Strategic Planning", "HR"],
      logo: "/tedx-logo.jpg",
      logoAlt: "TEDx University of Boumerdes Logo",
    },
    {
      titleKey: "marketingManagerTitle",
      companyKey: "marketingManagerOrg",
      location: "University of Boumerdes",
      period: t.marketingManagerDate,
      type: "Leadership",
      descriptionKey: "marketingManagerDescription",
      achievementsKey: "marketingManagerAchievements",
      technologies: ["Social Media Management", "Content Creation", "Team Leadership", "Marketing Strategy"],
      logo: "/devup-logo.jpg",
      logoAlt: "DevUp Student Club Logo",
    },
    {
      titleKey: "tedxOrganizerTitle",
      companyKey: "tedxOrganizerOrg",
      location: "University of Boumerdes",
      period: t.tedxOrganizerDate,
      type: "Event Organization",
      descriptionKey: "tedxOrganizerDescription",
      achievementsKey: "tedxOrganizerAchievements",
      technologies: ["Social Media", "Digital Marketing", "Content Creation", "Event Coordination"],
      logo: "/tedx-logo.jpg",
      logoAlt: "TEDx University of Boumerdes Logo",
    },
    {
      titleKey: "gdscMemberTitle",
      companyKey: "gdscMemberOrg",
      location: "University of Boumerdes",
      period: t.gdscMemberDate,
      type: "Technical",
      descriptionKey: "gdscMemberDescription",
      achievementsKey: "gdscMemberAchievements",
      technologies: ["Video Editing", "Content Creation", "Documentation", "Educational Content"],
      logo: "/gdsc-logo.jpg",
      logoAlt: "GDSC University of Boumerdes Logo",
    },
    {
      titleKey: "microclubMemberTitle",
      companyKey: "microclubMemberOrg",
      location: "USTHB",
      period: t.microclubMemberDate,
      type: "Technical & Event Organization",
      descriptionKey: "microclubMemberDescription",
      achievementsKey: "microclubMemberAchievements",
      technologies: ["Tech Events", "Community", "Collaboration"],
      logo: "/microclub-logo.jpg",
      logoAlt: "MicroClub USTHB Logo",
    },
  ]

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4 uppercase tracking-tight"
          >
            {t.experienceTitle}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            {t.experienceSubtitle}
          </motion.p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => {
            // Safely get achievements with proper type handling
            const achievements = t[exp.achievementsKey as keyof typeof t];
            const achievementsArray = Array.isArray(achievements) ? achievements : [];
            
            return (
              <BorderGlow
                key={index}
                edgeSensitivity={30}
                glowColor="263 70 50"
                backgroundColor="transparent"
                borderRadius={12}
                glowRadius={40}
                glowIntensity={1}
                coneSpread={25}
                animated={false}
                colors={['#3843D0', '#FF4F7A', '#1A1B2F']}
              >
                <Card className="relative border-0 shadow-none bg-card">
                  <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="relative flex-shrink-0 w-16 h-16 bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-muted-foreground/30">
                        <span className="absolute text-xs text-muted-foreground text-center">Logo</span>
                        <Image
                          src={exp.logo || "/placeholder.svg"}
                          alt={exp.logoAlt}
                          width={48}
                          height={48}
                          className="rounded-lg object-contain relative z-10 bg-muted"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.style.display = "none"
                          }}
                        />
                      </div>
                      <div>
                        <CardTitle className="font-heading text-xl mb-2 uppercase tracking-tight">{t[exp.titleKey as keyof typeof t] as string}</CardTitle>
                        <CardDescription className="text-lg font-medium text-foreground">
                          {t[exp.companyKey as keyof typeof t] as string}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-col sm:items-end gap-2">
                      <Badge variant="secondary">{exp.type}</Badge>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{t[exp.descriptionKey as keyof typeof t] as string}</p>

                  {achievementsArray.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-medium mb-2">{t.keyAchievements}</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                        {achievementsArray.map((achievement, achIndex) => (
                          <li key={achIndex}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                </Card>
              </BorderGlow>
            )
          })}
        </div>
      </div>
    </section>
  )
}