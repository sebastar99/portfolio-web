"use client";

import { motion } from "framer-motion";
import { Database, Globe, LifeBuoy, Wrench } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function Skills() {
  const { t, lang } = useLanguage();

  const categories = [
    {
      title: t.skills.categories.webDevelopment,
      icon: Globe,
      skills: skillGroups.webDevelopment,
    },
    {
      title: t.skills.categories.databases,
      icon: Database,
      skills: skillGroups.databases,
    },
    {
      title: t.skills.categories.itSupport,
      icon: LifeBuoy,
      skills: lang === "es" ? skillGroups.itSupport : skillGroups.itSupportEn,
    },
    {
      title: t.skills.categories.tools,
      icon: Wrench,
      skills: skillGroups.tools,
    },
  ];

  return (
    <section id="skills" className="py-24">
      <div className="section-container">
        <SectionHeading
          tag={t.skills.tag}
          title={t.skills.title}
          subtitle={t.skills.subtitle}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid gap-6 md:grid-cols-2"
        >
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.article
                key={index}
                variants={fadeUp}
                className="glass-card p-7 transition-colors hover:border-primary/40"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="rounded-lg bg-primary/10 p-2 text-primary">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-text">{category.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="badge hover:border-primary/40 hover:text-text">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
