"use client";

import { useLang, type Lang } from "@/lib/i18n";

const LANGS: { id: Lang; name: string }[] = [
  { id: "fr", name: "Français" },
  { id: "en", name: "English" },
];

/** Bascule FR / EN façon iOS. */
export default function LangToggle({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" | "azure" }) {
  const { lang, setLang } = useLang();
  return (
    <div
      role="radiogroup"
      aria-label={lang === "fr" ? "Langue du site" : "Site language"}
      className={`relative flex h-11 w-[96px] shrink-0 items-center rounded-full p-1 transition-colors duration-300 ${tone === "dark" ? "bg-white/20" : "bg-black/[0.08]"} ${className}`}
    >
      <span
        aria-hidden
        className={`absolute inset-y-1 left-1 w-11 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.14)] transition-transform duration-300 ease-[var(--ease-ios)] ${lang === "en" ? "translate-x-full" : ""}`}
      />
      {LANGS.map((l) => (
        <button
          key={l.id}
          role="radio"
          aria-checked={lang === l.id}
          aria-label={l.name}
          onClick={() => setLang(l.id)}
          className={`relative h-full flex-1 rounded-full text-[13.5px] font-medium transition-colors duration-300 ${lang === l.id || tone !== "dark" ? "text-ink" : "text-white"}`}
        >
          {l.id.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
