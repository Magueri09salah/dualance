"use client";
import { useLang } from "@/context/LanguageContext";
import { dict } from "@/lib/i18n";

export default function CTA() {
  const { lang } = useLang();
  const t = dict[lang].contact;
  return (
    <section id="contact" className="py-24 border-t border-border-soft">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs tracking-widest text-text-muted">{t.eyebrow}</p>
        <h2 className="font-serif text-3xl md:text-5xl mt-4 max-w-xl">{t.heading}</h2>
        <p className="text-sm text-text-muted mt-6 max-w-lg leading-relaxed">{t.desc}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {t.tags.map((tag, i) => (
            <span key={i} className="text-[10px] tracking-widest uppercase border border-border-soft px-3 py-1.5">{tag}</span>
          ))}
        </div>
        <div className="mt-10 space-y-3">
          <a href={`mailto:${t.email}`} className="block text-lg font-bold hover:text-brand transition">{t.email}</a>
          <p className="text-xs tracking-widest text-text-muted">{t.hours}</p>
          <a href={`mailto:${t.email}`} className="inline-block mt-4 text-xs tracking-widest bg-brand text-white px-6 py-3 hover:bg-brand-glow transition">{t.cta}</a>
        </div>
      </div>
    </section>
  );
}