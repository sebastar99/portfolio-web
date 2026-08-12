"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function CTA() {
  const { t } = useLanguage();

  return (
    <section className="py-24">
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="glass-card relative overflow-hidden p-10 text-center sm:p-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(46,124,246,0.12),transparent_65%)]"
          />
          <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-tight text-text sm:text-4xl">
            {t.cta.title}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-text-secondary">
            {t.cta.subtitle}
          </p>
          <a
            href="#contacto"
            className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            {t.cta.button}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
