"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Clock } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { motion } from "framer-motion"

const projects = [
  {
    id: "01",
    titleKey: "gestureStudioTitle",
    descriptionKey: "gestureStudioDescription",
    image: "/gesture-studio.svg",
    tags: ["Python", "MediaPipe", "OpenCV", "NumPy", "JavaScript"],
    liveUrl: null,
    githubUrl: "https://github.com/Serine-khe/Gesture-Studio",
    status: "completed",
  },
  {
    id: "02",
    titleKey: "dzSneakersTitle",
    descriptionKey: "dzSneakersDescription",
    image: "/dz-sneakers-app.png",
    tags: ["Vue.js", "TypeScript", "Flask"],
    liveUrl: null,
    githubUrl: "https://github.com/Serine-khe/PWEB-PROJECT-SPORT-SHOES-CATALOG",
    status: "completed",
  },
  {
    id: "03",
    titleKey: "fraudDetectionTitle",
    descriptionKey: "fraudDetectionDescription",
    image: "/fraud-detection-app.png",
    tags: ["Python", "Pandas", "PyTorch", "Jupyter"],
    liveUrl: null,
    githubUrl: "https://github.com/Serine-khe/Projet-FIA-",
    status: "completed",
  },
  {
    id: "04",
    titleKey: "cafeOrderTitle",
    descriptionKey: "cafeOrderDescription",
    image: "/cafe-order-management-swing.jpg",
    tags: ["Java", "Swing", "UI/UX", "Desktop App"],
    liveUrl: null,
    githubUrl: "https://github.com/Serine-khe/Java-Swing-Caf-App",
    status: "completed",
  },
  {
    id: "05",
    titleKey: "quoteGeneratorTitle",
    descriptionKey: "quoteGeneratorDescription",
    image: "/quote-generator-nextjs.jpg",
    tags: ["Next.js", "React", "TypeScript", "API"],
    liveUrl: "https://verba-sapientiae.vercel.app/",
    githubUrl: "https://github.com/Serine-khe/Verba-Sapientiae",
    status: "completed",
  },
  {
    id: "06",
    titleKey: "facultyWebsiteTitle",
    descriptionKey: "facultyWebsiteDescription",
    image: "/university-faculty-website.jpg",
    tags: ["React", "Node.js", "Typescript", "Responsive"],
    liveUrl: "https://fs-umbb-beryl.vercel.app/",
    githubUrl: "https://github.com/Serine-khe/FS-Website",
    status: "completed",
  },
  {
    id: "07",
    titleKey: "portfolioWebsiteTitle",
    descriptionKey: "portfolioWebsiteDescription",
    image: "/dark-portfolio-website.jpg",
    tags: ["Next.js", "TypeScript", "Tailwind", "i18n"],
    liveUrl: "https://serine-portfolio.vercel.app",
    githubUrl: "https://github.com/Serine-khe/serine-portfolio",
    status: "completed",
  },
  {
    id: "08",
    titleKey: "elevatedTitle",
    descriptionKey: "elevatedDescription",
    image: "/educational-ai-interface.jpg",
    tags: ["React", "AI/ML", "Education", "Platform"],
    liveUrl: null,
    githubUrl: null,
    status: "coming-soon",
  },
  {
    id: "09",
    titleKey: "traceTitle",
    descriptionKey: "traceDescription",
    image: "/trace-sql-game.svg",
    tags: ["SQL", "Game Dev", "Education", "Puzzles"],
    liveUrl: null,
    githubUrl: null,
    status: "coming-soon",
  },
]

export function Projects() {
  const { t } = useLanguage()

  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4 uppercase tracking-tight"
          >
            {t.projectsTitle}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            {t.projectsSubtitle}
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative bg-card border border-border rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_0_40px_rgba(56,67,208,0.4)] transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/5 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Project Number */}
              <div className="absolute top-4 left-4 z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {project.id}
                </div>
              </div>

              {/* Status Badge */}
              {project.status === "coming-soon" && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge variant="secondary" className="bg-orange-500/10 text-orange-500 border-orange-500/20">
                    <Clock className="w-3 h-3 mr-1" />
                    {t.comingSoon}
                  </Badge>
                </div>
              )}

              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.titleKey}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <h3 className="font-heading font-bold text-xl text-foreground group-hover:text-primary transition-colors uppercase">
                  {t[project.titleKey as keyof typeof t] as string}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                  {t[project.descriptionKey as keyof typeof t] as string}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag: string) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button
                        size="sm"
                        className="w-full flex justify-center items-center bg-gradient-to-r from-primary to-accent hover:opacity-90"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        {t.liveDemo}
                      </Button>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button size="sm" variant="outline" className="w-full flex justify-center items-center">
                        <Github className="w-4 h-4 mr-2" />
                        {t.github}
                      </Button>
                    </a>
                  )}
                  {project.status === "coming-soon" && (
                    <Button size="sm" variant="outline" disabled className="flex-1 bg-transparent">
                      <Clock className="w-4 h-4 mr-2" />
                      {t.comingSoon}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
