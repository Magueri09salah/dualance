"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { dict } from "@/lib/i18n";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const { lang, setLang } = useLang();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const t = dict[lang].nav;

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border-soft">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-lg font-bold tracking-tight">
          <div className="flex gap-2 items-center text-[#0b63d0]">
          <img 
              src="/LOGO DUALANCE-01.png" 
              alt="Dualance Logo" 
              width={20} 
              height={20}
              className="object-contain" 
            />Dualance
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest text-text-muted">
          <a href="#services" className="hover:text-text transition">{t.services}</a>
          <a href="#process" className="hover:text-text transition">{t.work}</a>
          <a href="#contact" className="hover:text-text transition">{t.contact}</a>
        </nav>
        <div className="flex items-center gap-2">
          <div className="flex border border-border-soft rounded text-xs">
            <button onClick={() => setLang("fr")} className={`px-2.5 py-1 transition ${lang === "fr" ? "bg-brand text-white" : "text-text-muted"}`}>FR</button>
            <button onClick={() => setLang("en")} className={`px-2.5 py-1 transition ${lang === "en" ? "bg-brand text-white" : "text-text-muted"}`}>EN</button>
          </div>
          {mounted && (
            <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="p-2 border border-border-soft rounded hover:border-brand transition" aria-label="Toggle theme">
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}