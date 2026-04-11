import { Github, Linkedin, Mail, Heart } from "lucide-react"
import ASCIIText from "./ASCIIText"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/Serine-khe",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/serine-kheddache-0631a02b6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      label: "LinkedIn",
    },
    {
      icon: Mail,
      href: "mailto:serinekheddache@gmail.com",
      label: "Email",
    },
  ]

  const quickLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#certificates", label: "Certificates" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <footer className="bg-muted/50 border-t">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="mb-4 h-32 relative -ml-4">
               <ASCIIText text="Serine" enableWaves={true} asciiFontSize={8} />
            </div>
            <p className="text-muted-foreground mb-4 pt-4">
              Software Engineering student passionate about creating innovative solutions and building exceptional
              digital experiences.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={link.label}
                >
                  <link.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Get In Touch</h4>
            <p className="text-muted-foreground mb-2">
              Feel free to reach out for collaborations or just a friendly hello!
            </p>
            <a href="mailto:lauvigne@example.com" className="text-primary hover:underline">
             serinekheddache@gmail.com
            </a>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-muted-foreground flex items-center justify-center gap-1">
            © {currentYear} Serine. Made with <Heart className="h-4 w-4 text-red-500" /> and lots of coffee.
          </p>
        </div>
      </div>
    </footer>
  )
}
