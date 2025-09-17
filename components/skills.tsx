"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export function Skills() {
  const [activeTab, setActiveTab] = useState<"tech" | "hard" | "soft">("tech")
  const [visibleSkills, setVisibleSkills] = useState<number>(0)
  const { t } = useLanguage()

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSkills(skillCategories[activeTab].length)
          }
        })
      },
      { threshold: 0.3 },
    )

    const section = document.getElementById("skills")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [activeTab, skillCategories])

  return (
    <section id="skills" className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-sora font-bold text-4xl md:text-5xl text-foreground mb-4">{t.skillsTitle}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{t.skillsSubtitle}</p>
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
                    setVisibleSkills(0)
                  }}
                  className={`rounded-full px-6 py-2 transition-all duration-300 hover:scale-105 ${
                    activeTab === key
                      ? "bg-gradient-to-r from-violet-500 to-green-500 text-white shadow-lg"
                      : "hover:bg-muted"
                  }`}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories[activeTab].map((skill, index) => (
              <div
                key={skill.name}
                className={`bg-card border border-border rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 hover:scale-105 cursor-pointer group ${
                  index < visibleSkills ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{
                  animationDelay: `${index * 100}ms`,
                  transitionDelay: `${index * 50}ms`,
                }}
              >
                <div className="text-center">
                  <h3 className="font-medium text-foreground group-hover:text-violet-500 transition-colors duration-300">
                    {skill.name}
                  </h3>
                  <div className="mt-3 w-12 h-1 bg-gradient-to-r from-violet-500 to-green-500 rounded-full mx-auto group-hover:w-16 transition-all duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
