"use client";

import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { ArrowUpRight, UtensilsCrossed } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Pill } from "./ui";
import { RevealText } from "./motion";

const T = {
  eyebrow: { fr: "Avant / Après", en: "Before / After" },
  title: { fr: "Une renaissance, en un geste", en: "A rebirth, in one gesture" },
  sub: {
    fr: "Passe ta souris sur l'ancienne enseigne pour révéler la marque après Reborn. Clique (ou touche l'image) pour tout dévoiler.",
    en: "Hover the old sign to reveal the brand after Reborn. Click (or tap the image) to reveal it all.",
  },
  before: { fr: "Avant", en: "Before" },
  after: { fr: "Après Reborn", en: "After Reborn" },
  show: { fr: "Voir l'après", en: "See the after" },
  hide: { fr: "Revoir l'avant", en: "See the before" },
  caption: { fr: "Maison Ardoise · Naming & identité", en: "Maison Ardoise · Naming & identity" },
};

/**
 * Révélation au curseur (effet du hero de landonorris.com) :
 * un cercle suit la souris et laisse voir la nouvelle identité sous l'ancienne.
 */
export default function BeforeAfter() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const r = useSpring(0, { stiffness: 170, damping: 24, mass: 0.8 });
  const mask = useMotionTemplate`radial-gradient(circle ${r}px at ${mx}px ${my}px, #000 97%, transparent 100%)`;
  const ring = useTransform(r, (v) => v * 2);

  const BIG = 2400;
  const HOVER = 170;

  const place = (e: React.PointerEvent | React.MouseEvent) => {
    const rect = stage.current!.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  const toggle = (center?: { x: number; y: number }) => {
    if (center) {
      mx.set(center.x);
      my.set(center.y);
    } else if (stage.current) {
      mx.set(stage.current.offsetWidth / 2);
      my.set(stage.current.offsetHeight / 2);
    }
    const next = !full;
    setFull(next);
    r.set(next ? BIG : 0);
  };

  return (
    <section className="container-rb py-24 md:py-36">
      <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-2 text-[14px] font-semibold text-azure">
            <span className="size-1.5 rounded-full bg-azure" />
            {t(T.eyebrow)}
          </p>
          <RevealText text={t(T.title)} accent className="text-[clamp(34px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.035em]" />
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted md:text-[19px]">{t(T.sub)}</p>
        </div>
        <Pill variant={full ? "ghost" : "azure"} onClick={() => toggle()}>
          {full ? t(T.hide) : t(T.show)}
        </Pill>
      </div>

      <div
        ref={stage}
        data-cursor="reveal"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || full || reduce) return;
          place(e);
          r.set(HOVER);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== "mouse" || full) return;
          r.set(0);
        }}
        onClick={(e) => {
          const rect = stage.current!.getBoundingClientRect();
          toggle({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        }}
        role="button"
        tabIndex={0}
        aria-pressed={full}
        aria-label={full ? t(T.hide) : t(T.show)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        className="relative aspect-[4/5] select-none overflow-hidden rounded-[28px] sm:aspect-[16/10] md:aspect-[16/8]"
      >
        {/* AVANT : enseigne datée */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[#e8e4dc] p-8 text-center">
          <div className="rounded-sm border-[6px] border-double border-[#8a2b2b]/70 bg-[#f6f1e7] px-8 py-7 shadow-[3px_3px_0_rgba(0,0,0,0.15)] md:px-14 md:py-10">
            <span className="mx-auto mb-3 grid size-12 place-items-center rounded-full bg-[#b9b2a6] text-white">
              <UtensilsCrossed className="size-6" />
            </span>
            <p className="text-[clamp(30px,5vw,58px)] font-bold leading-none text-[#8a2b2b] [font-family:'Times_New_Roman',Times,serif]">Le Bistrot du 11e</p>
            <p className="mt-3 text-[13px] uppercase tracking-[0.08em] text-[#6b6b6b] [font-family:Arial,Helvetica,sans-serif] md:text-[15px]">Restaurant - Bar - Brasserie</p>
            <p className="mt-4 text-[14px] italic text-[#2a52be] underline [font-family:Arial,Helvetica,sans-serif]">Menu du jour : 14,50 €</p>
          </div>
          <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3.5 py-1.5 text-[13px] font-semibold text-white">{t(T.before)}</span>
        </div>

        {/* APRÈS : Maison Ardoise, révélée par le masque */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center bg-[#2B2E33] p-8 text-center text-[#F3EDE4]"
          style={reduce ? { opacity: full ? 1 : 0, transition: "opacity .4s" } : { WebkitMaskImage: mask, maskImage: mask }}
        >
          <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:18px_18px]" />
          <span className="mb-6 grid size-16 place-items-center rounded-full border border-[#C8A06A] text-[18px] tracking-[0.1em] text-[#C8A06A] [font-family:Georgia,serif] md:size-20 md:text-[22px]">
            MA
          </span>
          <p className="text-[clamp(44px,8vw,104px)] italic leading-[0.95] tracking-[-0.01em] [font-family:Georgia,'Times_New_Roman',serif]">
            Maison Ardoise<span className="text-[#C8A06A]">.</span>
          </p>
          <p className="mt-5 text-[12px] uppercase tracking-[0.35em] text-[#F3EDE4]/70 md:text-[14px]">Cuisine de saison · Paris 11e</p>
          <div className="mt-8 flex gap-2">
            {["#2B2E33", "#F3EDE4", "#C8A06A"].map((c) => (
              <span key={c} className="size-6 rounded-full border border-white/25 md:size-8" style={{ background: c }} />
            ))}
          </div>
          <span className="absolute right-4 top-4 rounded-full bg-azure px-3.5 py-1.5 text-[13px] font-semibold text-white">{t(T.after)}</span>
        </motion.div>

        {/* Anneau qui épouse le cercle de révélation */}
        {!reduce && !full && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-azure/80"
            style={{ x: mx, y: my, width: ring, height: ring }}
          />
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 px-1 text-[14.5px]">
        <span className="text-muted">{t(T.caption)}</span>
        <Link href="/projets/maison-ardoise/" className="group inline-flex items-center gap-1 font-semibold text-ink transition-colors hover:text-azure">
          {t({ fr: "Voir le projet", en: "View project" })}
          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" strokeWidth={2} />
        </Link>
      </div>
    </section>
  );
}
