"use client";

import { motion } from "motion/react";
import { useLang, type Lang } from "@/lib/i18n";

export default function LangToggle({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const { lang, setLang } = useLang();
  const opts: Lang[] = ["fr", "en"];
  return (
    <div
      role="radiogroup"
      aria-label={lang === "fr" ? "Langue du site" : "Site language"}
      className={`relative flex h-9 w-[84px] shrink-0 items-center rounded-full p-[3px] transition-colors duration-500 ${tone === "dark" ? "bg-white/15" : "bg-[#e9e9ee]"} ${className}`}
    >
      {opts.map((o) => (
        <button
          key={o}
          role="radio"
          aria-checked={lang === o}
          onClick={() => setLang(o)}
          className={`relative z-10 flex h-full flex-1 items-center justify-center rounded-full text-[12.5px] font-semibold uppercase tracking-wide transition-colors duration-300 ${
            lang === o ? "text-ink" : tone === "dark" ? "text-white/70 hover:text-white" : "text-muted hover:text-ink"
          }`}
        >
          {lang === o && (
            <motion.span
              layoutId="lang-knob"
              className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.12),0_1px_1px_rgba(0,0,0,0.04)]"
              transition={{ type: "spring", stiffness: 500, damping: 32 }}
            />
          )}
          {o}
        </button>
      ))}
    </div>
  );
}
