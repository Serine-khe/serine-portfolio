"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Mail, Github, Linkedin, Send } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { motion } from "framer-motion"

export function Contact() {
  const { t } = useLanguage()

  const contactInfo = [
    {
      icon: Mail,
      title: t.emailTitle,
      value: "serinekheddache@gmail.com",
      href: "mailto:serinekheddache@gmail.com",
    },
    {
      icon: Github,
      title: "GitHub",
      value: "github.com/Serine-khe",
      href: "https://github.com/Serine-khe",
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "LinkedIn Profile",
      href: "https://www.linkedin.com/in/serine-kheddache-0631a02b6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl sm:text-5xl font-bold mb-4 uppercase tracking-tight"
          >
            {t.contactTitle}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            {t.contactSubtitle}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Contact Info */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-6 uppercase tracking-tight">{t.letsConnect}</h3>
            <p className="text-muted-foreground mb-8">{t.connectDescription}</p>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 group hover:scale-105 transition-transform duration-300"
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">{info.title}</h4>
                    <a
                      href={info.href}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {info.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <Card className="hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <CardTitle>{t.sendAMessage}</CardTitle>
              <CardDescription>{t.sendMessageDescription}</CardDescription>
            </CardHeader>
            <CardContent>
              <form
                action="https://getform.io/f/avrmpmza" // <-- your Getform endpoint
                method="POST"
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    name="name"
                    placeholder={t.yourName}
                    required
                    className="hover:border-primary/50 focus:border-primary transition-colors duration-300"
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder={t.yourEmail}
                    required
                    className="hover:border-primary/50 focus:border-primary transition-colors duration-300"
                  />
                </div>
                <Input
                  name="subject"
                  placeholder={t.subject}
                  required
                  className="hover:border-primary/50 focus:border-primary transition-colors duration-300"
                />
                <Textarea
                  name="message"
                  rows={5}
                  placeholder={t.yourMessage}
                  required
                  className="hover:border-primary/50 focus:border-primary transition-colors duration-300"
                />
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <Send className="mr-2 h-4 w-4" />
                  {t.sendMessage}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
