"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Globe, Download, Menu, X } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { useLanguage } from "@/lib/language-context";
import { useRef } from "react";

// Languages
const languages = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "it", label: "Italiano" },
  { code: "es", label: "Español" },
  { code: "de", label: "Deutsch" },
  { code: "pt", label: "Português" },
];

// Reusable Language Menu Component
function LanguageMenu({
  languages,
  currentLanguage,
  handleLanguageChange,
}: {
  languages: { code: string; label: string }[];
  currentLanguage: string;
  handleLanguageChange: (lang: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // close menu if you click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        className="h-8 w-8 sm:h-9 sm:w-9 flex items-center justify-center rounded-full hover:scale-110 transition-transform duration-300"
      >
        <Globe className="h-4 w-4" />
        <span className="sr-only">Switch language</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-900 shadow-lg rounded-md border z-[9999]">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                handleLanguageChange(lang.code);
                setOpen(false);
              }}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 ${
                currentLanguage === lang.code ? "bg-gray-200 dark:bg-gray-700 font-medium" : ""
              }`}
            >
              {lang.label}
              {currentLanguage === lang.code && (
                <span className="ml-2 text-primary">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Header() {
  const { setTheme, theme } = useTheme();
  const { currentLanguage, setLanguage, t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { label: t.home, href: "#home" },
    { label: t.about, href: "#about" },
    { label: t.skills, href: "#skills" },
    { label: t.projects, href: "#projects" },
    { label: t.experience, href: "#experience" },
    { label: t.certificates, href: "#certificates" },
    { label: t.contact, href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

 const downloadCV = () => {
  const link = document.createElement("a");
  link.href = "/cv-serine-portfolio.pdf"; // must be inside /public
  link.setAttribute("download", "Serine_CV.pdf");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  const handleLanguageChange = (langCode: string) => {
    setLanguage(langCode as any);
  };

  const handleThemeToggle = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  if (!mounted) {
    return null;
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border/50">
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="font-heading font-bold text-lg sm:text-xl text-foreground uppercase tracking-tight">Serine.</div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="group relative px-3 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground hover:scale-105"
              >
                <span className="transition-all duration-300">{item.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center space-x-2 sm:space-x-4">
            <Button
              onClick={downloadCV}
              className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 px-3 sm:px-4 py-2 text-sm"
            >
              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">{t.cv}</span>
            </Button>

            {/* Language Switcher */}
            <LanguageMenu
              languages={languages}
              currentLanguage={currentLanguage}
              handleLanguageChange={handleLanguageChange}
            />

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleThemeToggle}
              className="h-8 w-8 sm:h-9 sm:w-9 p-0 hover:scale-110 transition-transform duration-300"
            >
              <Sun className="h-3 w-3 sm:h-4 sm:w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-3 w-3 sm:h-4 sm:w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleThemeToggle}
              className="h-8 w-8 p-0 hover:scale-110 transition-transform duration-300"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="h-8 w-8 p-0 hover:scale-110 transition-transform duration-300"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span className="sr-only">Toggle menu</span>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border/50">
            <nav className="flex flex-col space-y-2 pt-4">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="text-left px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded-md transition-all duration-300"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center justify-between pt-4 px-4 border-t border-border/50 mt-4">
              <Button
                onClick={downloadCV}
                className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium border-none shadow-lg hover:shadow-xl transition-all duration-300 px-4 py-2 text-sm"
              >
                <Download className="h-4 w-4" />
                {t.cv}
              </Button>

              {/* Mobile Language Switcher */}
              <LanguageMenu
                languages={languages}
                currentLanguage={currentLanguage}
                handleLanguageChange={handleLanguageChange}
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
