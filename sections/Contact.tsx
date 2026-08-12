"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Send } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function Contact() {
  const { t } = useLanguage();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(
      `[Portfolio] ${data.get("reason") ?? ""} — ${data.get("name") ?? ""}`
    );
    const body = encodeURIComponent(
      `${data.get("message") ?? ""}\n\n— ${data.get("name") ?? ""} (${data.get("email") ?? ""})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contacto" className="py-24">
      <div className="section-container">
        <SectionHeading
          tag={t.contact.tag}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="grid gap-10 lg:grid-cols-[2fr_3fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="space-y-4"
          >
            <motion.a
              variants={fadeUp}
              href={`mailto:${profile.email}`}
              className="glass-card group flex items-center gap-4 p-5 transition-colors hover:border-primary/40"
            >
              <span className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <Mail size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-text">
                  {t.contact.channels.email}
                </p>
                <p className="truncate text-sm text-text-secondary">
                  {profile.email}
                </p>
              </div>
              <ArrowUpRight
                size={16}
                className="ml-auto shrink-0 text-text-muted transition-colors group-hover:text-primary"
                aria-hidden="true"
              />
            </motion.a>

            <motion.a
              variants={fadeUp}
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group flex items-center gap-4 p-5 transition-colors hover:border-primary/40"
            >
              <span className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <Linkedin size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-text">
                  {t.contact.channels.linkedin}
                </p>
                <p className="truncate text-sm text-text-secondary">
                  Sebastian Staropoli
                </p>
              </div>
              <ArrowUpRight
                size={16}
                className="ml-auto shrink-0 text-text-muted transition-colors group-hover:text-primary"
                aria-hidden="true"
              />
            </motion.a>

            <motion.a
              variants={fadeUp}
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group flex items-center gap-4 p-5 transition-colors hover:border-primary/40"
            >
              <span className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <Github size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-text">
                  {t.contact.channels.github}
                </p>
                <p className="truncate text-sm text-text-secondary">sebastar99</p>
              </div>
              <ArrowUpRight
                size={16}
                className="ml-auto shrink-0 text-text-muted transition-colors group-hover:text-primary"
                aria-hidden="true"
              />
            </motion.a>

            <motion.p variants={fadeUp} className="pt-2 text-sm text-text-muted">
              {t.contact.directEmail}{" "}
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-primary-light hover:underline"
              >
                {profile.email}
              </a>
            </motion.p>
          </motion.div>

          <motion.form
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            onSubmit={handleSubmit}
            className="glass-card space-y-5 p-7 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-medium text-text"
                >
                  {t.contact.form.name}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder={t.contact.form.namePlaceholder}
                  className="w-full rounded-xl border border-line bg-background px-4 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-sm font-medium text-text"
                >
                  {t.contact.form.email}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={t.contact.form.emailPlaceholder}
                  className="w-full rounded-xl border border-line bg-background px-4 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-reason"
                className="mb-1.5 block text-sm font-medium text-text"
              >
                {t.contact.form.reason}
              </label>
              <select
                id="contact-reason"
                name="reason"
                className="w-full rounded-xl border border-line bg-background px-4 py-2.5 text-sm text-text focus:border-primary focus:outline-none"
              >
                <option value={t.contact.form.reasonOptions.job}>
                  {t.contact.form.reasonOptions.job}
                </option>
                <option value={t.contact.form.reasonOptions.project}>
                  {t.contact.form.reasonOptions.project}
                </option>
                <option value={t.contact.form.reasonOptions.other}>
                  {t.contact.form.reasonOptions.other}
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium text-text"
              >
                {t.contact.form.message}
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder={t.contact.form.messagePlaceholder}
                className="w-full resize-none rounded-xl border border-line bg-background px-4 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-primary focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              <Send size={16} aria-hidden="true" />
              {t.contact.form.submit}
            </button>

            <p className="text-xs leading-relaxed text-text-muted">
              {t.contact.form.note}
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
