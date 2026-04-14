"use client";
import { useLang } from "@/context/LanguageContext";
import { dict } from "@/lib/i18n";

export default function Stats() {
  const { lang } = useLang();
  const t = dict[lang].stats;
  return (
    <section className="py-24 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs tracking-widest text-text-muted mb-12">{t.eyebrow}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {t.items.map((s, i) => (
            <div key={i}>
              <div className="font-serif text-5xl md:text-6xl">{s.value}</div>
              <p className="text-xs text-text-muted tracking-widest uppercase mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}