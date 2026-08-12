"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/projects";
import { useLanguage } from "@/lib/i18n";
import type { Project, ProjectCategory } from "@/types";

type Filter = "all" | ProjectCategory;

const filters: Filter[] = ["all", "web-development", "client", "personal", "academic"];

export default function Projects() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    if (activeFilter === "web-development") {
      return projects.filter(
        (project) =>
          project.category === "web-development" ||
          project.category === "client" ||
          project.category === "personal"
      );
    }
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="proyectos" className="bg-surface/40 py-24">
      <div className="section-container">
        <SectionHeading
          tag={t.projects.tag}
          title={t.projects.title}
          subtitle={t.projects.subtitle}
        />

        <div
          className="mb-10 flex flex-wrap gap-2"
          role="group"
          aria-label={t.projects.tag}
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeFilter === filter
                  ? "bg-primary text-white"
                  : "border border-line bg-surface text-text-secondary hover:border-primary/40 hover:text-text"
              }`}
            >
              {t.projects.filters[filter]}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelected}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
