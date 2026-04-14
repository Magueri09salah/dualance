"use client";
import { useLang } from "@/context/LanguageContext";
import { dict } from "@/lib/i18n";

export default function Process() {
  const { lang } = useLang();
  const t = dict[lang].process;
  return (
    <section id="process" className="py-24 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs tracking-widest text-text-muted">{t.eyebrow}</p>
        <h2 className="font-serif text-3xl md:text-5xl mt-4">{t.heading}</h2>
        <div className="mt-16 space-y-0 border-t border-border-soft">
          {t.steps.map((s, i) => (
            <div key={i} className="grid md:grid-cols-[60px_1fr] gap-6 py-8 border-b border-border-soft">
              <span className="font-serif text-3xl text-brand">{s.n}</span>
              <div>
                <h3 className="font-bold text-lg">{s.title}</h3>
                <p className="text-sm text-text-muted mt-2">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}