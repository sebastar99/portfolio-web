"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";

const sectionIds = [
  "inicio",
  "sobre-mi",
  "skills",
  "experiencia",
  "proyectos",
  "formacion",
  "contacto",
] as const;

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const links: { id: (typeof sectionIds)[number]; label: string }[] = [
    { id: "inicio", label: t.nav.home },
    { id: "sobre-mi", label: t.nav.about },
    { id: "skills", label: t.nav.skills },
    { id: "experiencia", label: t.nav.experience },
    { id: "proyectos", label: t.nav.projects },
    { id: "formacion", label: t.nav.education },
    { id: "contacto", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-b border-line/60 bg-background/85 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav
        className="section-container flex h-16 items-center justify-between"
        aria-label="Main navigation"
      >
        <a
          href="#inicio"
          className="font-mono text-sm font-bold tracking-tight text-text"
        >
          <span className="text-primary">&lt;</span>
          SS
          <span className="text-primary">/&gt;</span>
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-5">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="text-sm text-text-secondary transition-colors hover:text-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitcher />
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="rounded-lg border border-line bg-surface p-2 text-text-secondary transition-colors hover:text-text"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-line/60 bg-background/95 backdrop-blur-md lg:hidden"
          >
            <ul className="section-container flex flex-col gap-1 py-4">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm text-text-secondary transition-colors hover:bg-surface hover:text-text"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
