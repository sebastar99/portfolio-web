"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { Project } from "@/types";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t, lang } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-line bg-surface sm:rounded-2xl"
          >
            <div
              className="relative flex h-36 items-end p-6 sm:h-44"
              style={{
                background: `linear-gradient(135deg, ${project.accent}26 0%, #11131A 65%)`,
              }}
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={t.projects.modal.close}
                className="absolute right-4 top-4 rounded-lg border border-line bg-background/70 p-2 text-text-secondary transition-colors hover:text-text"
              >
                <X size={18} aria-hidden="true" />
              </button>
              <div>
                <p className="mb-1 font-mono text-xs uppercase tracking-wider text-primary">
                  {t.projects.categoryLabels[project.category]}
                </p>
                <h3 className="text-2xl font-bold text-text">{project.title}</h3>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">
                  {t.projects.modal.type}
                </h4>
                <p className="text-text-secondary">{project.type[lang]}</p>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">
                  {t.projects.modal.overview}
                </h4>
                <p className="leading-relaxed text-text-secondary">
                  {project.description[lang]}
                </p>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">
                  {t.projects.modal.objective}
                </h4>
                <p className="leading-relaxed text-text-secondary">
                  {project.problem[lang]}
                </p>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">
                  {t.projects.modal.solution}
                </h4>
                <p className="leading-relaxed text-text-secondary">
                  {project.solution[lang]}
                </p>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">
                  {t.projects.modal.highlights}
                </h4>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight.es}
                      className="flex items-start gap-2 text-sm text-text-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      />
                      {highlight[lang]}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">
                  {t.projects.modal.technologies}
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="badge font-mono text-xs">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-line pt-6">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
                  >
                    {t.projects.modal.visitSite}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-line bg-background px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:border-primary/50"
                  >
                    <Github size={16} aria-hidden="true" />
                    {t.projects.modal.viewRepo}
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
