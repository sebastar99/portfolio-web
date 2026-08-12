"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line/60 py-10">
      <div className="section-container flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-semibold text-text">Sebastian Staropoli</p>
          <p className="text-sm text-text-secondary">{t.footer.role}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.hero.githubLabel}
            className="rounded-lg p-2 text-text-secondary transition-colors hover:text-text"
          >
            <Github size={18} aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.hero.linkedinLabel}
            className="rounded-lg p-2 text-text-secondary transition-colors hover:text-text"
          >
            <Linkedin size={18} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label={t.hero.emailLabel}
            className="rounded-lg p-2 text-text-secondary transition-colors hover:text-text"
          >
            <Mail size={18} aria-hidden="true" />
          </a>
        </div>

        <p className="text-sm text-text-muted">
          © {year} Sebastian Staropoli. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
