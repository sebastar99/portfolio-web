"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, GraduationCap, Languages } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { courses, education } from "@/data/experience";
import { useLanguage } from "@/lib/i18n";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function Education() {
  const { t, lang } = useLanguage();

  return (
    <section id="formacion" className="py-24">
      <div className="section-container">
        <SectionHeading tag={t.education.tag} title={t.education.title} />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid gap-6 md:grid-cols-2"
        >
          {education.map((item) => (
            <motion.article
              key={item.id}
              variants={fadeUp}
              className="glass-card p-7 transition-colors hover:border-primary/40"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <span className="rounded-xl bg-primary/10 p-3 text-primary">
                  <GraduationCap size={24} aria-hidden="true" />
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    item.inProgress
                      ? "bg-primary/15 text-primary-light"
                      : "bg-line/50 text-text-secondary"
                  }`}
                >
                  {item.status[lang]}
                </span>
              </div>
              <h3 className="text-lg font-bold text-text">{item.degree[lang]}</h3>
              <p className="mt-1 text-text-secondary">{item.institution}</p>
            </motion.article>
          ))}
        </motion.div>

        <h3 className="mb-6 mt-14 font-mono text-sm uppercase tracking-widest text-primary">
          {t.education.coursesTitle}
        </h3>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {courses.map((course) => (
            <motion.article
              key={course.id}
              variants={fadeUp}
              className="glass-card p-5 transition-colors hover:border-primary/40"
            >
              <BookOpen size={18} className="mb-3 text-primary" aria-hidden="true" />
              <h4 className="text-sm font-semibold text-text">{course.name[lang]}</h4>
              <p className="mt-1 text-sm text-text-muted">{course.institution}</p>
            </motion.article>
          ))}

          <motion.article
            variants={fadeUp}
            className="glass-card border-primary/30 p-5"
          >
            <Languages size={18} className="mb-3 text-primary" aria-hidden="true" />
            <h4 className="flex items-center gap-2 text-sm font-semibold text-text">
              {t.education.englishLevel}
              <Award size={14} className="text-primary" aria-hidden="true" />
            </h4>
            <p className="mt-1 text-sm text-text-muted">English</p>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
