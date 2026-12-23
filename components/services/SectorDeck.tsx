"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SERVICES_PAGE as S } from "@/lib/content";
import { PROJECTS, SECTORS, type Sector } from "@/lib/projects";
import { RevealText } from "../motion";
import { SafeImg } from "../ui";
import { BrandWordmark } from "../ProjectVisuals";

/** Visuel de chaque secteur : une vraie image quand il y en a une, sinon l'univers d'un projet du secteur. */
const PICTURE: Partial<Record<Sector, string>> = { sport: "/projets/etape-rose/drapeau.jpg" };
const LEAD: Record<Sector, string> = { sport: "etape-rose", mode: "lueur", table: "koen", hotel: "hotel-celeste", tech: "volta" };
/** Couleurs de la carte, prises dans l'univers du projet montré : la pile laisse deviner la carte suivante. */
const TONE: Record<Sector, { bg: string; fg: string }> = {
  sport: { bg: "#EA4993", fg: "#0a0a0a" },
  mode: { bg: "#F4E9E1", fg: "#3A2A22" },
  table: { bg: "#DCE5D3", fg: "#1E2A1E" },
  hotel: { bg: "#1C2B3A", fg: "#E9EEF3" },
  tech: { bg: "#FF5A1F", fg: "#0a0a0a" },
};
const N = SECTORS.length;

/** Jeu de cartes des secteurs : on jette la carte du dessus, elle retourne sous la pile. */
export default function SectorDeck() {
  const { t } = useLang();
  const [[top, dir], setTop] = useState([0, 1]);
  const go = (d: number, throwTo = d) => setTop(([i]) => [(i + d + N) % N, throwTo]);
  const stack = [0, 1, 2].map((k) => (top + k) % N);

  return (
    <section className="overflow-hidden py-20 md:py-28" aria-labelledby="secteurs">
      <div className="container-rb grid items-center gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <RevealText id="secteurs" text={t(S.sectorsTitle)} className="text-[clamp(40px,6vw,76px)] font-extrabold leading-[0.98] tracking-[-0.055em]" />
          <p className="mt-5 max-w-sm text-[17px] leading-relaxed text-muted md:text-[18px]">{t(S.sectorsSub)}</p>
          <div className="mt-8 hidden gap-3 md:flex">
            <Arrows go={go} />
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] md:col-span-7 md:max-w-[460px]">
          <AnimatePresence initial={false} custom={dir}>
            {stack
              .map((s, k) => <Card key={SECTORS[s].id} s={SECTORS[s]} depth={k} dir={dir} onThrow={(d) => go(1, d)} />)
              .reverse()}
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-3 pt-5 md:hidden">
          <Arrows go={go} />
        </div>
        <p aria-live="polite" className="sr-only">
          {t(SECTORS[top].label)}
        </p>
      </div>
    </section>
  );
}

function Arrows({ go }: { go: (d: number) => void }) {
  const { t } = useLang();
  const cls = "grid size-14 place-items-center rounded-full bg-mist transition duration-300 hover:bg-ink hover:text-white active:scale-90";
  return (
    <>
      <button type="button" aria-label={t(S.prev)} onClick={() => go(-1)} className={cls}>
        <ArrowLeft aria-hidden className="size-5" strokeWidth={2.2} />
      </button>
      <button type="button" aria-label={t(S.next)} onClick={() => go(1)} className={cls}>
        <ArrowRight aria-hidden className="size-5" strokeWidth={2.2} />
      </button>
    </>
  );
}

function Card({ s, depth, dir, onThrow }: { s: (typeof SECTORS)[number]; depth: number; dir: number; onThrow: (d: number) => void }) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-320, 0, 320], [-16, 0, 16]);
  const p = PROJECTS.find((v) => v.slug === LEAD[s.id])!;
  const count = PROJECTS.filter((v) => v.sectorId === s.id).length;
  const front = depth === 0;
  const c = TONE[s.id];
  return (
    <motion.article
      aria-hidden={!front}
      custom={dir}
      variants={{
        enter: { scale: 0.86, y: 64, rotate: 0, opacity: 0 },
        leave: (d: number) => (reduce ? { opacity: 0 } : { x: d * 560, rotate: d * 24, opacity: 0, transition: { duration: 0.42, ease: [0.3, 0, 0.6, 1] } }),
      }}
      initial="enter"
      animate={{ scale: 1 - depth * 0.06, y: depth * 30, rotate: depth === 1 ? 4 : depth === 2 ? -4 : 0, opacity: 1, x: 0 }}
      exit="leave"
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className="absolute inset-0"
      style={{ zIndex: 3 - depth }}
    >
      <motion.div
        drag={front ? "x" : false}
        dragSnapToOrigin
        dragElastic={0.9}
        dragConstraints={{ left: 0, right: 0 }}
        style={{ x, rotate, background: c.bg, color: c.fg }}
        onDragEnd={(_, i) => {
          if (Math.abs(i.offset.x) > 110 || Math.abs(i.velocity.x) > 600) onThrow(Math.sign(i.offset.x) || 1);
        }}
        className={`relative h-full overflow-hidden rounded-[32px] shadow-lift ${front ? "cursor-grab active:cursor-grabbing" : ""}`}
      >
        {PICTURE[s.id] ? (
          <SafeImg src={PICTURE[s.id]!} alt="" className="object-[50%_20%]" />
        ) : (
          <span className="absolute inset-x-0 top-0 block h-[62%]" style={{ background: p.brand.bg }}>
            <SafeImg src={p.cover} alt="" fallback={<BrandWordmark p={p} size="sm" />} />
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 flex min-h-[44%] flex-col justify-end rounded-t-[32px] p-7 md:p-9" style={{ background: c.bg }}>
          <h3 className="text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1] tracking-[-0.05em]">{t(s.label)}</h3>
          <p className="mt-3 text-[16px] leading-snug md:text-[17px]">{t(s.line)}</p>
          <Link
            href={`/projets/?secteur=${s.id}`}
            tabIndex={front ? undefined : -1}
            draggable={false}
            style={{ "--on": c.bg, "--off": c.fg } as React.CSSProperties}
            className="group mt-5 inline-flex h-11 shrink-0 items-center gap-1.5 self-start rounded-full bg-[var(--off)] px-5 text-[15px] font-semibold text-[var(--on)] transition-colors duration-300 hover:bg-azure hover:text-ink focus-visible:!outline-current"
          >
            {t(S.sectorsLink)} ({count})
            <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover:rotate-45" strokeWidth={2.2} />
          </Link>
        </div>
      </motion.div>
    </motion.article>
  );
}
