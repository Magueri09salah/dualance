"use client";
import { useLang } from "@/context/LanguageContext";
import { dict } from "@/lib/i18n";

export default function Footer() {
  const { lang } = useLang();
  const t = dict[lang].footer;
  return (
    <footer className="border-t border-border-soft py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs tracking-widest text-text-muted uppercase">
        <p>© {new Date().getFullYear()} · DUALANCE · {t.rights}</p>
        <p>{t.tagline}</p>
      </div>
    </footer>
  );
}