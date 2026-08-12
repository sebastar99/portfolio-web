"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/lib/i18n";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="sobre-mi" className="py-24">
      <div className="section-container">
        <SectionHeading tag={t.about.tag} title={t.about.title} />

        <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="space-y-5"
          >
            {t.about.paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                variants={fadeUp}
                className="text-lg leading-relaxed text-text-secondary"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1"
          >
            {t.about.traits.map((trait, index) => (
              <motion.li
                key={index}
                variants={fadeUp}
                className="glass-card flex items-center gap-3 px-4 py-3"
              >
                <CheckCircle2
                  size={18}
                  className="shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-text">{trait}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
