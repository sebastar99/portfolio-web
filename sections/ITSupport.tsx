"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  Headset,
  MonitorCog,
  Network,
  PackageSearch,
  TerminalSquare,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/lib/i18n";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

const icons = [Headset, Cpu, MonitorCog, Network, PackageSearch, TerminalSquare];

export default function ITSupport() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface/40 py-24">
      <div className="section-container">
        <SectionHeading
          tag={t.itSupport.tag}
          title={t.itSupport.title}
          subtitle={t.itSupport.subtitle}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {t.itSupport.groups.map((group, index) => {
            const Icon = icons[index];
            return (
              <motion.article
                key={index}
                variants={fadeUp}
                className="glass-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-lg bg-primary/10 p-2 text-primary">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-bold text-text">{group.title}</h3>
                </div>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-text-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-primary"
                      />
                      {item}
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
