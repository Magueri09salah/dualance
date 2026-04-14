"use client";
import { useLang } from "@/context/LanguageContext";
import { dict } from "@/lib/i18n";

export default function Services() {
  const { lang } = useLang();
  const t = dict[lang].services;
  return (
    <section id="services" className="py-24 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs tracking-widest text-text-muted">{t.eyebrow}</p>
        <h2 className="font-serif text-3xl md:text-5xl mt-4">{t.heading}</h2>
        <div className="mt-16 grid md:grid-cols-2 gap-px bg-border-soft border border-border-soft">
          {t.items.map((s, i) => (
            <div key={i} className="bg-background p-8 md:p-10">
              <span className="text-xs text-text-muted tracking-widest">/ {s.n}</span>
              <h3 className="text-xl font-bold mt-3">{s.title}</h3>
              <p className="text-sm text-text-muted mt-3 leading-relaxed">{s.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((tag, j) => (
                  <span key={j} className="text-[10px] tracking-widest uppercase border border-border-soft px-2.5 py-1">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}