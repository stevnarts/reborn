"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { Project } from "@/lib/projects";
import { useLang } from "@/lib/i18n";
import { SafeImg } from "./ui";
import { Parallax } from "./motion";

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
        <div key={c.hex} className="flex min-w-0 flex-1 flex-col justify-end p-2.5 sm:p-4 md:p-5" style={{ background: c.hex, color: isLight(c.hex) ? "#0a0a0a" : "#fff" }}>
          <span className="text-[13px] font-semibold leading-tight sm:text-[14px]">{t(c.name)}</span>
          <span className="mt-0.5 truncate text-[10px] opacity-70 sm:text-[12px]">{c.hex}</span>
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

/**
 * Média d'un projet : couverture en parallaxe + second visuel dévoilé au survol
 * par un cercle qui s'ouvre depuis le point d'entrée de la souris.
 */
export function ProjectMedia({ p, eager = false, parallax = 5 }: { p: Project; eager?: boolean; parallax?: number }) {
  const reduce = useReducedMotion();
  const [s, setS] = useState({ on: false, x: 50, y: 50 });
  const pos = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };
  return (
    <div
      className="absolute inset-0"
      onPointerEnter={(e) => e.pointerType === "mouse" && setS({ on: true, ...pos(e) })}
      onPointerLeave={(e) => e.pointerType === "mouse" && setS({ on: false, ...pos(e) })}
    >
      <Parallax amount={parallax}>
        <ProjectCover p={p} eager={eager} />
      </Parallax>
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[1]"
          initial={false}
          animate={{ clipPath: `circle(${s.on ? 150 : 0}% at ${s.x}% ${s.y}%)` }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
        >
          {p.hoverImage ? (
            <SafeImg src={p.hoverImage} alt="" fallback={<BrandWordmark p={p} />} />
          ) : (
            <BrandWordmark p={p} />
          )}
        </motion.div>
      )}
    </div>
  );
}
