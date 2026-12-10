"use client";

import type { Project } from "@/lib/projects";
import { useLang } from "@/lib/i18n";
import { SafeImg } from "./ui";

const wordmarkClass: Record<string, string> = {
  lowercase: "lowercase font-bold tracking-[-0.05em]",
  serif: "font-medium tracking-[-0.01em] [font-family:Georgia,'Times_New_Roman',serif] italic",
  light: "font-light tracking-[0.18em] uppercase",
  condensed: "font-extrabold uppercase tracking-[-0.04em] [transform:scaleX(0.82)]",
  wide: "font-semibold uppercase tracking-[0.32em]",
  italic: "font-extrabold italic tracking-[-0.04em] uppercase",
};

export function BrandWordmark({ p, size = "lg" }: { p: Project; size?: "sm" | "lg" }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6" style={{ background: p.brand.bg, color: p.brand.fg }}>
      <span className={`${wordmarkClass[p.wordmarkStyle || "lowercase"]} ${size === "lg" ? "text-[clamp(34px,6vw,72px)]" : "text-[clamp(26px,4vw,44px)]"} text-center leading-none`}>
        {p.name}
        <span style={{ color: p.brand.accent }}>.</span>
      </span>
    </div>
  );
}

export function BrandPalette({ p }: { p: Project }) {
  const { t } = useLang();
  return (
    <div className="absolute inset-0 flex">
      {p.brand.colors.map((c) => (
        <div key={c.hex} className="flex flex-1 flex-col justify-end p-4 md:p-5" style={{ background: c.hex, color: isLight(c.hex) ? "#0a0a0a" : "#fff" }}>
          <span className="text-[14px] font-semibold">{t(c.name)}</span>
          <span className="text-[12px] opacity-70">{c.hex}</span>
        </div>
      ))}
    </div>
  );
}

function isLight(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 170;
}

export function ProjectCover({ p, eager = false, className = "" }: { p: Project; eager?: boolean; className?: string }) {
  return (
    <SafeImg
      src={p.cover}
      alt={p.name}
      eager={eager}
      className={`transition-transform duration-[900ms] ease-[var(--ease-ios)] group-hover:scale-[1.04] ${className}`}
      style={{ objectPosition: p.coverPosition || "50% 50%" }}
      fallback={<BrandWordmark p={p} />}
    />
  );
}
