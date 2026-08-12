"use client";

import { motion } from "framer-motion";
import { Database, Layout, Server, Wrench } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { webDevStack } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function WebDevelopment() {
  const { t } = useLanguage();

  const groups = [
    { title: t.webDev.groups.frontend, icon: Layout, items: webDevStack.frontend },
    { title: t.webDev.groups.backend, icon: Server, items: webDevStack.backend },
    { title: t.webDev.groups.databases, icon: Database, items: webDevStack.databases },
    { title: t.webDev.groups.tools, icon: Wrench, items: webDevStack.tools },
  ];

  return (
    <section className="py-24">
      <div className="section-container">
        <SectionHeading
          tag={t.webDev.tag}
          title={t.webDev.title}
          subtitle={t.webDev.subtitle}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {groups.map((group, index) => {
            const Icon = group.icon;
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
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="badge hover:border-primary/40 hover:text-text">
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
