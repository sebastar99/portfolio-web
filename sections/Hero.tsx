"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";
import { fadeUp, staggerContainer } from "@/lib/motion";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-1/2 top-1/3 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(46,124,246,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(46,124,246,0.04)_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="section-container relative py-24"
      >
        <motion.p
          variants={fadeUp}
          className="mb-4 flex items-center gap-2 font-mono text-sm text-text-secondary"
        >
          <MapPin size={14} className="text-primary" aria-hidden="true" />
          {t.hero.location}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="text-4xl font-bold tracking-tight text-text sm:text-6xl lg:text-7xl"
        >
          Sebastian Staropoli
        </motion.h1>

        <motion.div variants={fadeUp} className="mt-6">
          <p className="text-2xl font-semibold text-primary sm:text-3xl">
            {t.hero.role}
          </p>
          <p className="mt-2 font-mono text-base text-text-secondary sm:text-lg">
            {t.hero.subRole}
          </p>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-text-secondary"
        >
          {t.hero.tagline}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            {t.hero.ctaProjects}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a
            href={profile.cvPath}
            download
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-6 py-3 font-semibold text-text transition-colors hover:border-primary/50 hover:bg-surface-hover"
          >
            <Download size={18} aria-hidden="true" />
            {t.hero.ctaCV}
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-2 py-3 font-semibold text-text-secondary transition-colors hover:text-primary"
          >
            {t.hero.ctaContact}
          </a>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-12 flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.hero.githubLabel}
            className="rounded-lg border border-line bg-surface p-2.5 text-text-secondary transition-colors hover:border-primary/50 hover:text-text"
          >
            <Github size={20} aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.hero.linkedinLabel}
            className="rounded-lg border border-line bg-surface p-2.5 text-text-secondary transition-colors hover:border-primary/50 hover:text-text"
          >
            <Linkedin size={20} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label={t.hero.emailLabel}
            className="rounded-lg border border-line bg-surface p-2.5 text-text-secondary transition-colors hover:border-primary/50 hover:text-text"
          >
            <Mail size={20} aria-hidden="true" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
