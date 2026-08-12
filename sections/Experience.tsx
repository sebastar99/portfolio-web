"use client";

import { motion } from "framer-motion";
import { Briefcase, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/experience";
import { useLanguage } from "@/lib/i18n";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function Experience() {
  const { t, lang } = useLanguage();

  const primary = experience.filter((item) => item.primary);
  const secondary = experience.filter((item) => !item.primary);

  return (
    <section id="experiencia" className="bg-surface/40 py-24">
      <div className="section-container">
        <SectionHeading
          tag={t.experience.tag}
          title={t.experience.title}
          subtitle={t.experience.subtitle}
        />

        <h3 className="mb-6 font-mono text-sm uppercase tracking-widest text-primary">
          {t.experience.current}
        </h3>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="space-y-6"
        >
          {primary.map((item) => (
            <motion.article
              key={item.id}
              variants={fadeUp}
              className="glass-card border-primary/30 p-8"
            >
              <div className="mb-5 flex flex-wrap items-center gap-4">
                <span className="rounded-xl bg-primary/10 p-3 text-primary">
                  <Briefcase size={22} aria-hidden="true" />
                </span>
                <div>
                  <h4 className="text-xl font-bold text-text">{item.role[lang]}</h4>
                  <p className="text-text-secondary">{item.company}</p>
                </div>
              </div>
              <ul className="mb-6 grid gap-2.5 sm:grid-cols-2">
                {item.responsibilities.map((responsibility) => (
                  <li
                    key={responsibility.es}
                    className="flex items-start gap-2 text-sm text-text-secondary"
                  >
                    <ChevronRight
                      size={16}
                      className="mt-0.5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    {responsibility[lang]}
                  </li>
                ))}
              </ul>
              <ul className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li key={tag} className="badge text-xs">
                    {tag}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>

        <h3 className="mb-2 mt-14 font-mono text-sm uppercase tracking-widest text-primary">
          {t.experience.previous}
        </h3>
        <p className="mb-6 max-w-2xl text-sm text-text-muted">
          {t.experience.previousNote}
        </p>

        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="relative space-y-5 border-l border-line pl-6"
        >
          {secondary.map((item) => (
            <motion.li key={item.id} variants={fadeUp} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[1.85rem] top-2 h-2.5 w-2.5 rounded-full border-2 border-line bg-background"
              />
              <article className="glass-card p-5">
                <h4 className="font-semibold text-text">{item.role[lang]}</h4>
                <p className="mb-2 text-sm text-text-secondary">{item.company}</p>
                <p className="text-sm text-text-muted">
                  {item.responsibilities[0][lang]}
                </p>
              </article>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
