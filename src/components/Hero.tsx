"use client";
import { useLang } from "@/context/LanguageContext";
import { dict } from "@/lib/i18n";

export default function Hero() {
  const { lang } = useLang();
  const t = dict[lang].hero;
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs tracking-widest text-text-muted mb-4">◆ AGENCE · EST. 2024</p>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.1] max-w-4xl">
          {t.title1}<br />{t.title2}<br /><span className="italic text-brand">{t.title3}</span>
        </h1>

        {/* Spinning circle logo */}
        <div className="mt-16 flex flex-col md:flex-row items-start gap-12">
          <div className="relative w-40 h-40 shrink-0">
            <svg className="animate-spin-slow w-full h-full" viewBox="0 0 200 200">
              <defs>
                <path id="circle" d="M100,100 m-75,0 a75,75 0 1,1 150,0 a75,75 0 1,1 -150,0" />
              </defs>
              <text className="fill-text text-[13px] uppercase tracking-[0.35em]" style={{ fontFamily: "var(--font-mono)" }}>
                <textPath href="#circle">CODE · HR · COMMUNICATION · DUALANCE · </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                 <img 
                  src="/LOGO DUALANCE-01.png" 
                  alt="Dualance Logo" 
                  width={50} 
                  height={50}
                  className="object-contain"
                />
            </div>
          </div>

          <div className="max-w-lg">
            <p className="text-sm text-text-muted leading-relaxed">{t.desc}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="text-xs tracking-widest bg-text text-background px-5 py-3 hover:bg-brand hover:text-white transition">{t.cta}</a>
              <a href="#services" className="text-xs tracking-widest border border-border-soft px-5 py-3 hover:border-brand transition">SERVICES</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}