"use client";
import { useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { dict } from "@/lib/i18n";
import { Plus, Minus } from "lucide-react";

export default function FAQ() {
  const { lang } = useLang();
  const t = dict[lang].faq;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-32 border-t border-border-soft">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs tracking-[0.25em] text-text-muted text-center">◥ {t.eyebrow}</p>
        <h2 className="font-display text-4xl md:text-6xl text-center mt-4 leading-tight">{t.title}</h2>
        <div className="mt-12 space-y-3">
          {t.items.map((it, i) => (
            <div key={i} className="border border-border-soft rounded-2xl bg-surface overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left font-medium"
              >
                <span>{it.q}</span>
                {open === i ? <Minus size={18} className="text-brand" /> : <Plus size={18} className="text-brand" />}
              </button>
              {open === i && <div className="px-6 pb-6 text-sm text-text-muted">{it.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}