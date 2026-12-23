"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { AGENCY } from "@/lib/content";
import { SafeImg } from "../ui";
import { RevealText, RollText } from "../motion";
import DotFace, { type Mood } from "../play/DotFace";

const line = { fill: "none", stroke: "currentColor", strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Accessoire de chaque membre, dans l'ordre de AGENCY.team (repère 100 × 100, le point fait 100 de large). */
const PROPS = [
  // Lunettes rondes
  <g key="lunettes" {...line}>
    <circle cx="33" cy="47" r="18" />
    <circle cx="67" cy="47" r="18" />
    <path d="M15 44 L3 38 M85 44 L97 38" />
  </g>,
  // Drapeau planté au sommet
  <g key="drapeau" {...line}>
    <path d="M58 1 L66 -46" />
    <path d="M66 -46 Q82 -54 98 -43 Q92 -34 100 -22 Q82 -30 63 -20 Z" fill="currentColor" />
  </g>,
  // Casque audio
  <g key="casque" {...line} strokeWidth={7}>
    <path d="M-1 50 A51 54 0 0 1 101 50" />
    <rect x="-11" y="38" width="15" height="34" rx="7.5" fill="currentColor" strokeWidth={2} />
    <rect x="96" y="38" width="15" height="34" rx="7.5" fill="currentColor" strokeWidth={2} />
  </g>,
  // Béret
  <g key="beret" {...line}>
    <path d="M9 25 C-4 2 36 -19 68 -11 C99 -4 112 12 97 22 C74 13 34 13 9 25 Z" fill="currentColor" />
    <path d="M62 -11 L66 -21" />
  </g>,
];

/** Tuile qui montre une seconde version au survol, en cercle depuis la souris. Au doigt et au clavier, elle bascule. */
function useFlip() {
  const [s, setS] = useState({ on: false, x: 50, y: 50 });
  const type = useRef("mouse");
  const at = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };
  return {
    s,
    on: {
      onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setS({ on: true, ...at(e) }),
      onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && setS({ on: false, ...at(e) }),
      onPointerDown: (e: React.PointerEvent) => {
        type.current = e.pointerType;
        if (e.pointerType !== "mouse") setS((v) => ({ ...at(e), on: v.on }));
      },
      onClick: (e: React.MouseEvent) => {
        if (e.detail === 0 || type.current !== "mouse") setS((v) => ({ ...v, on: !v.on }));
      },
    },
  };
}

function Tile({ s, front, back }: { s: { on: boolean; x: number; y: number }; front: React.ReactNode; back: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <>
      {front}
      <motion.span
        aria-hidden
        className="absolute inset-0 grid place-items-center bg-ink text-white"
        initial={false}
        animate={{ clipPath: `circle(${s.on ? 145 : 0}% at ${s.x}% ${s.y}%)` }}
        transition={{ duration: reduce ? 0 : 0.7, ease: [0.65, 0, 0.35, 1] }}
      >
        {back}
      </motion.span>
    </>
  );
}

const portrait = "relative block aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-mist md:rounded-[32px]";
const dotSize = "w-[52%] aspect-square mt-[14%]";

function Member({ i }: { i: number }) {
  const { t } = useLang();
  const m = AGENCY.team[i];
  const flip = useFlip();
  const tone = i % 2 ? "bg-[#dff1ff]" : "bg-mist";
  return (
    <li>
      <button type="button" aria-pressed={flip.s.on} aria-label={t(AGENCY.teamFlip).replace("{name}", m.name)} className={portrait} {...flip.on}>
        <Tile
          s={flip.s}
          front={
            <SafeImg
              src={m.photo}
              alt=""
              fallback={
                <span className={`absolute inset-0 grid place-items-center text-ink ${tone}`}>
                  <DotFace className={dotSize}>{PROPS[i]}</DotFace>
                </span>
              }
            />
          }
          back={
            <DotFace mood={flip.s.on ? "happy" : "calm"} className={dotSize}>
              {PROPS[i]}
            </DotFace>
          }
        />
      </button>
      <h3 className="mt-4 text-[18px] font-bold leading-tight tracking-[-0.025em] md:mt-5 md:text-[24px]">{m.name}</h3>
      <p className="mt-1 text-[14px] font-medium leading-snug text-graphite md:text-[16px]">{t(m.role)}</p>
      <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-muted md:text-[15.5px]">{t(m.bio)}</p>
    </li>
  );
}

/** Dernière place, laissée libre : un point en pointillé qui se remplit au survol. */
function You() {
  const { t } = useLang();
  const Y = AGENCY.you;
  const flip = useFlip();
  const mood: Mood = flip.s.on ? "happy" : "calm";
  return (
    <li>
      <Link href="/demarrer-un-projet/" className="group block" onPointerEnter={flip.on.onPointerEnter} onPointerLeave={flip.on.onPointerLeave}>
        <span className={`${portrait} !bg-white ring-2 ring-inset ring-black/[0.07]`}>
          <span className="absolute inset-0 grid place-items-center">
            <DotFace className="aspect-square w-[52%]" color="transparent" eyes="#0a0a0a">
              <circle cx="50" cy="50" r="48.5" fill="none" stroke="#0a0a0a" strokeWidth="2.4" strokeDasharray="7.2 7" strokeLinecap="round" />
            </DotFace>
          </span>
          <Tile s={flip.s} front={null} back={<DotFace mood={mood} className="aspect-square w-[52%]" />} />
        </span>
        <h3 className="mt-4 text-[18px] font-bold leading-tight tracking-[-0.025em] md:mt-5 md:text-[24px]">{t(Y.name)}</h3>
        <p className="mt-1 text-[14px] font-medium leading-snug text-graphite md:text-[16px]">{t(Y.role)}</p>
        <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-muted md:text-[15.5px]">{t(Y.text)}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 border-b-2 border-azure pb-0.5 text-[15px] font-semibold">
          <RollText text={t(Y.cta)} />
          <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover:rotate-45" strokeWidth={2.2} />
        </span>
      </Link>
    </li>
  );
}

export default function Team() {
  const { t } = useLang();
  return (
    <section className="container-rb py-20 md:py-32" aria-labelledby="equipe">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-16 lg:grid-cols-3">
        <li className="col-span-2 flex flex-col justify-between gap-6 lg:col-span-1 lg:pr-8">
          <RevealText id="equipe" text={t(AGENCY.teamTitle)} className="text-[clamp(44px,7vw,92px)] font-extrabold leading-[0.95] tracking-[-0.055em]" />
          <p className="max-w-xs text-[18px] leading-relaxed text-graphite md:text-[21px] lg:pb-[38%]">{t(AGENCY.teamSub)}</p>
        </li>
        {AGENCY.team.map((m, i) => (
          <Member key={m.name} i={i} />
        ))}
        <You />
      </ul>
    </section>
  );
}
