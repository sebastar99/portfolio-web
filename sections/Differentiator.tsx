"use client";

import { motion } from "framer-motion";
import { CircuitBoard, Code2, Wrench } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/lib/i18n";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

const icons = [CircuitBoard, Wrench, Code2];

export default function Differentiator() {
  const { t } = useLanguage();

  return (
    <section className="py-24">
      <div className="section-container">
        <SectionHeading
          tag={t.differentiator.tag}
          title={t.differentiator.title}
          subtitle={t.differentiator.subtitle}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid gap-6 md:grid-cols-3"
        >
          {t.differentiator.blocks.map((block, index) => {
            const Icon = icons[index];
            return (
              <motion.article
                key={index}
                variants={fadeUp}
                className="glass-card group relative overflow-hidden p-8 transition-colors hover:border-primary/40"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150"
                />
                <div className="mb-5 inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                  <Icon size={26} aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-text">{block.title}</h3>
                <p className="text-text-secondary">{block.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
