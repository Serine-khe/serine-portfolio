"use client"

import { useRef, useEffect, useCallback } from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"
import { gsap } from "gsap"
import { motion } from "framer-motion"

export function Skills() {
  const [activeTab, setActiveTab] = useState<"tech" | "hard" | "soft">("tech")
  const { t } = useLanguage()
  const gridRef = useRef<HTMLDivElement>(null)

  const skillCategories = {
    tech: [
      { name: "C" },
      { name: "Java" },
      { name: "Next.js" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "SQL" },
      { name: "Data Structure" },
      { name: "CSS/HTML" },
    ],
    hard: [
      { name: "Basic Web Development" },
      { name: "Database Fundamentals" },
      { name: "Version Control (Git)" },
      { name: "Problem Solving" },
      { name: "Code Documentation" },
      { name: "Testing Basics" },
      { name: "Responsive Design" },
      { name: "Agile Methods" },
    ],
    soft: [
      { name: "Communication" },
      { name: "Teamwork" },
      { name: "Leadership" },
      { name: "Time Management" },
      { name: "Adaptability" },
      { name: "Critical Thinking" },
      { name: "Creativity" },
    ],
  }

  const tabLabels = {
    tech: t.technicalSkills,
    hard: t.hardSkills,
    soft: t.softSkills,
  }

  // Bubble pop-in animation on tab change
  const animateBubbles = useCallback(() => {
    if (!gridRef.current) return
    const cards = gridRef.current.querySelectorAll(".skill-bubble")
    if (!cards.length) return

    gsap.killTweensOf(cards)
    gsap.set(cards, { scale: 0, opacity: 0, transformOrigin: "50% 50%" })

    cards.forEach((card, i) => {
      const rotation = (i % 2 === 0 ? -1 : 1) * gsap.utils.random(3, 8)
      const delay = i * 0.08 + gsap.utils.random(-0.02, 0.02)

      gsap.to(card, {
        scale: 1,
        opacity: 1,
        rotation: rotation,
        duration: 0.6,
        delay: delay,
        ease: "elastic.out(1, 0.5)",
      })
    })
  }, [])

  useEffect(() => {
    // Small delay for DOM to render new cards
    const timeout = setTimeout(animateBubbles, 50)
    return () => clearTimeout(timeout)
  }, [activeTab, animateBubbles])

  return (
    <section id="skills" className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4 uppercase tracking-tight"
          >
            {t.skillsTitle}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            {t.skillsSubtitle}
          </motion.p>
        </div>

        {/* Tabbed Interface */}
        <div className="mb-12">
          <div className="flex justify-center mb-8">
            <div className="bg-background rounded-full p-1 border border-border shadow-lg">
              {Object.entries(tabLabels).map(([key, label]) => (
                <Button
                  key={key}
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setActiveTab(key as "tech" | "hard" | "soft")
                  }}
                  className={`rounded-full px-6 py-2 transition-all duration-300 hover:scale-105 ${
                    activeTab === key
                      ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg"
                      : "hover:bg-muted"
                  }`}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>

          <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories[activeTab].map((skill) => (
              <div
                key={skill.name}
                className="skill-bubble bg-card border border-border rounded-full px-6 py-5 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group"
                style={{ willChange: "transform, opacity" }}
              >
                <div className="text-center">
                  <h3 className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                    {skill.name}
                  </h3>
                  <div className="mt-3 w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto group-hover:w-16 transition-all duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
