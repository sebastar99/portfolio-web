"use client";

import { useLanguage } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      className="flex items-center gap-1 rounded-full border border-line bg-surface p-1"
      role="group"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => setLang("es")}
        aria-pressed={lang === "es"}
        aria-label={t.a11y.switchToSpanish}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
          lang === "es"
            ? "bg-primary text-white"
            : "text-text-secondary hover:text-text"
        }`}
      >
        ES
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        aria-label={t.a11y.switchToEnglish}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
          lang === "en"
            ? "bg-primary text-white"
            : "text-text-secondary hover:text-text"
        }`}
      >
        EN
      </button>
    </div>
  );
}
