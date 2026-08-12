"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { fadeUp } from "@/lib/motion";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const { t, lang } = useLanguage();

  return (
    <motion.article
      layout
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, scale: 0.96 }}
      className="glass-card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`${t.projects.viewDetails}: ${project.title}`}
        className="relative block h-44 w-full overflow-hidden text-left"
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`Preview: ${project.title}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center transition-transform duration-500 group-hover:scale-105"
            style={{
              background: `linear-gradient(135deg, ${project.accent}22 0%, #11131A 60%)`,
            }}
          >
            <span
              className="font-mono text-4xl font-bold opacity-80"
              style={{ color: project.accent }}
            >
              {project.title
                .split(" ")
                .slice(0, 2)
                .map((word) => word[0])
                .join("")}
            </span>
          </div>
        )}
        {project.featured && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary/90 px-2.5 py-1 text-xs font-semibold text-white">
            <Sparkles size={12} aria-hidden="true" />
            {t.projects.featured}
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-1 font-mono text-xs uppercase tracking-wider text-primary">
          {t.projects.categoryLabels[project.category]}
        </p>
        <h3 className="mb-2 text-lg font-bold text-text">{project.title}</h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-text-secondary">
          {project.description[lang]}
        </p>

        <ul className="mb-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line bg-background px-2 py-0.5 font-mono text-xs text-text-muted"
            >
              {tech}
            </li>
          ))}
          {project.technologies.length > 4 && (
            <li className="rounded-md border border-line bg-background px-2 py-0.5 font-mono text-xs text-text-muted">
              +{project.technologies.length - 4}
            </li>
          )}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-3.5 py-2 text-sm font-semibold text-primary-light transition-colors hover:bg-primary/20"
          >
            {t.projects.viewDetails}
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-text"
            >
              {t.projects.viewProject}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub: ${project.title}`}
              className="ml-auto rounded-lg p-2 text-text-secondary transition-colors hover:text-text"
            >
              <Github size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
