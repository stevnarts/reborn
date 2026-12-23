"use client";

import Link from "next/link";
import type { Project } from "@/lib/projects";
import { useLang } from "@/lib/i18n";
import { SafeImg } from "./ui";

const wordmarkClass: Record<string, string> = {
  lowercase: "lowercase font-semibold tracking-[-0.05em]",
  serif: "font-medium tracking-[-0.01em] [font-family:Georgia,'Times_New_Roman',serif] italic",
  light: "font-normal tracking-[0.18em] uppercase",
  condensed: "font-extrabold uppercase tracking-[-0.04em] [transform:scaleX(0.82)]",
  wide: "font-semibold uppercase tracking-[0.32em]",
  italic: "font-extrabold italic tracking-[-0.04em] uppercase",
};

export function BrandWordmark({ p, size = "lg" }: { p: Project; size?: "sm" | "lg" }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6" style={{ background: p.brand.bg, color: p.brand.fg }}>
      <span className={`${wordmarkClass[p.wordmarkStyle || "lowercase"]} ${size === "lg" ? "text-[clamp(34px,6vw,96px)]" : "text-[clamp(26px,4vw,56px)]"} text-center leading-none`}>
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
        <div key={c.hex} className="flex min-w-0 flex-1 flex-col justify-end p-2.5 sm:p-4 md:p-6" style={{ background: c.hex, color: isLight(c.hex) ? "#0a0a0a" : "#fff" }}>
          <span className="text-[13px] font-medium leading-tight sm:text-small">{t(c.name)}</span>
          <span className="mt-0.5 truncate text-[10px] opacity-75 sm:text-[13px]">{c.hex}</span>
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
  return <SafeImg src={p.cover} alt={p.name} eager={eager} className={className} position={p.coverPosition} fallback={<BrandWordmark p={p} />} />;
}

/** Grand visuel plein écran : une image, ou plusieurs côte à côte (sur mobile, seule celle du milieu s'affiche). */
export function WideVisual({ p, eager = false }: { p: Project; eager?: boolean }) {
  const shots = p.wide ?? [{ src: p.cover, position: p.coverPosition }];
  const middle = Math.floor(shots.length / 2);
  return (
    <div className="absolute inset-0 grid md:[grid-template-columns:repeat(var(--n),1fr)]" style={{ "--n": shots.length } as React.CSSProperties}>
      {shots.map((s, i) => (
        <div key={s.src} className={`relative ${i === middle ? "" : "hidden md:block"}`}>
          <SafeImg src={s.src} alt={i === middle ? p.name : ""} position={s.position} eager={eager} fallback={shots.length === 1 ? <BrandWordmark p={p} /> : undefined} />
        </div>
      ))}
    </div>
  );
}

/**
 * Voile qui assombrit le haut (menu) et le bas (texte) d'un grand visuel.
 * Une image claire s'en passe sur un écran en largeur : le texte s'y pose en noir, à côté du sujet.
 */
export function Shade({ p }: { p: Project }) {
  return (
    <div
      className={`absolute inset-0 ${
        p.bright
          ? "bg-[linear-gradient(0deg,rgba(10,10,10,0.94)_10%,rgba(10,10,10,0.7)_34%,transparent_62%)] wide:hidden"
          : "bg-[linear-gradient(0deg,rgba(10,10,10,0.84),rgba(10,10,10,0.46)_28%,transparent_58%),linear-gradient(180deg,rgba(10,10,10,0.7),transparent_22%)]"
      }`}
    />
  );
}

type CardProps = {
  p: Project;
  as: "h2" | "h3";
  text: string;
  action: string;
  className?: string;
  /** Carte figée sous le menu (voir components/Header.tsx) */
  still?: boolean;
  visual?: React.ReactNode;
  children?: React.ReactNode;
};

/** Grande carte cliquable d'un projet : le visuel, le nom, une phrase et le bouton. */
export function ProjectCard({ p, as: Title, text, action, className = "", still, visual, children }: CardProps) {
  return (
    <Link href={`/projets/${p.slug}/`} data-theme={p.bright ? "light" : "dark"} data-still={still ? "" : undefined} className={`group relative block overflow-hidden rounded-[22px] bg-ink text-white md:rounded-[28px] ${className}`}>
      {visual ?? <WideVisual p={p} />}
      <Shade p={p} />
      <div className={`absolute inset-x-0 bottom-0 p-5 md:p-[clamp(24px,2vw,36px)] ${p.bright ? "wide:left-[54%] wide:text-ink" : ""}`}>
        <Title className="-ml-[0.04em] text-[clamp(46px,7vw,132px)] font-medium leading-[0.98] tracking-[-0.055em] short:text-[40px]">{p.name}</Title>
        <p className="mt-4 max-w-[34em] text-lead leading-[1.4] text-balance short:hidden">{text}</p>
        <span
          className={`mt-6 inline-flex h-14 items-center rounded-full bg-white px-7 short:mt-4 text-[16.5px] font-medium tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:bg-azure ${
            p.bright ? "wide:bg-ink wide:text-white wide:group-hover:bg-azure wide:group-hover:text-ink" : ""
          }`}
        >
          {action}
        </span>
      </div>
      {children}
    </Link>
  );
}
