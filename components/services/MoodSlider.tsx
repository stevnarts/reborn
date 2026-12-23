"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { SERVICES_PAGE as S } from "@/lib/content";
import DotFace from "../play/DotFace";
import { useBrand } from "./brand";

const D = S.demos.mood;
const LAST = D.moods.length - 1;

/** Atelier Direction artistique : une seule photo, quatre histoires. La suivante recouvre l'autre à mesure qu'on glisse. */
export default function MoodSlider() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const v = useMotionValue(0);
  const [value, setValue] = useState(0);
  const near = Math.round(value);
  const knob = useTransform(v, (n) => `${(n / LAST) * 100}%`);

  const set = (n: number) => {
    v.stop();
    v.set(n);
    setValue(n);
  };
  const snap = (n: number) => {
    setValue(n);
    if (reduce) v.set(n);
    else animate(v, n, { type: "spring", stiffness: 200, damping: 26 });
  };

  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-ink md:aspect-[7/6.4]">
        {D.moods.map((m, i) => (
          <Layer key={i} i={i} v={v} />
        ))}
      </div>
      <div className="relative mt-6 h-14 px-7">
        <span aria-hidden className="absolute inset-x-7 top-1/2 h-2 -translate-y-1/2 rounded-full bg-black/10">
          {D.moods.map((_, i) => (
            <span key={i} className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/35" style={{ left: `${(i / LAST) * 100}%` }} />
          ))}
        </span>
        <span aria-hidden className="pointer-events-none absolute inset-x-7 inset-y-0">
          <motion.span className="absolute top-0 block size-14 -translate-x-1/2" style={{ left: knob }}>
            <DotFace mood={(["focus", "happy", "sleep", "wow"] as const)[near]} className="size-full" />
          </motion.span>
        </span>
        <input
          type="range"
          min={0}
          max={LAST}
          step={0.01}
          value={value}
          aria-label={t(D.label)}
          aria-valuetext={t(D.moods[near].name)}
          onChange={(e) => set(Number(e.target.value))}
          onPointerUp={(e) => snap(Math.round(Number(e.currentTarget.value)))}
          onKeyDown={(e) => {
            const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
            if (!d) return;
            e.preventDefault();
            snap(Math.max(0, Math.min(LAST, near + d)));
          }}
          className="peer absolute inset-0 h-full w-full cursor-grab touch-pan-y appearance-none opacity-0 active:cursor-grabbing [&::-moz-range-thumb]:size-14 [&::-webkit-slider-thumb]:size-14 [&::-webkit-slider-thumb]:appearance-none"
        />
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-full peer-focus-visible:ring-[3px] peer-focus-visible:ring-azure/60" />
      </div>
      <div aria-hidden className="relative mx-7 mt-2 h-6 text-[14px] md:text-[16px]">
        {D.moods.map((m, i) => (
          <span
            key={i}
            className={`absolute whitespace-nowrap transition-colors duration-300 ${i === 0 ? "-ml-5" : i === LAST ? "ml-5 -translate-x-full" : "-translate-x-1/2"} ${near === i ? "font-semibold text-ink" : "text-muted"}`}
            style={{ left: `${(i / LAST) * 100}%` }}
          >
            {t(m.name)}
          </span>
        ))}
      </div>
    </div>
  );
}

const FILTERS = ["grayscale(1) contrast(1.3) brightness(0.96)", "sepia(0.35) saturate(1.7) brightness(1.18) contrast(0.96)", "brightness(0.6) saturate(0.55) contrast(1.2)", "grayscale(1) contrast(1.5) brightness(1.35)"];

function Layer({ i, v }: { i: number; v: MotionValue<number> }) {
  const { t } = useLang();
  const { palette } = useBrand();
  const clipPath = useTransform(v, (n) => `inset(0 0 0 ${(1 - Math.max(0, Math.min(1, n - i + 1))) * 100}%)`);
  const edge = useTransform(v, (n) => {
    const p = n - i + 1;
    return p > 0.002 && p < 0.998 ? 1 : 0;
  });
  const cut = useTransform(v, (n) => `${(1 - Math.max(0, Math.min(1, n - i + 1))) * 100}%`);
  const line = t(D.moods[i].line);
  const pop = i === 3;
  return (
    <>
      <motion.div className="absolute inset-0" style={{ clipPath: i ? clipPath : undefined, background: pop ? palette.bg : "#0a0a0a" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/projets/racing-club-chambery/aymane.jpg"
          alt={i ? "" : t(D.alt)}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[50%_26%]"
          style={{ filter: FILTERS[i], mixBlendMode: pop ? "multiply" : undefined }}
        />
        {i === 1 && <span aria-hidden className="absolute inset-0 bg-[linear-gradient(200deg,rgba(255,190,90,0.75),rgba(255,120,60,0.18)_60%,rgba(120,40,60,0.45))] mix-blend-soft-light" />}
        {i === 1 && <span aria-hidden className="absolute -right-[14%] -top-[18%] aspect-square w-[62%] rounded-full bg-[radial-gradient(circle,rgba(255,214,130,0.85),transparent_66%)] mix-blend-screen" />}
        {i === 2 && <span aria-hidden className="absolute inset-0 bg-[#102a86] mix-blend-color" />}
        {i === 2 && <span aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_46%_56%_at_50%_40%,rgba(150,190,255,0.45),transparent_70%)] mix-blend-screen" />}
        {i === 2 && <span aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_70%_72%_at_50%_42%,transparent_40%,rgba(3,6,24,0.85))]" />}
        <span aria-hidden className="@container absolute inset-0 block">
          {i === 0 && <span className="absolute inset-x-0 bottom-0 h-[46%] bg-[linear-gradient(to_top,rgba(10,10,10,0.92)_18%,transparent)]" />}
          {i === 0 && <span className="absolute bottom-[4%] left-[5%] text-[15.5cqw] font-extrabold uppercase leading-[0.85] tracking-[-0.07em] text-white">{line}</span>}
          {i === 1 && <span className="absolute left-[6%] top-[7%] max-w-[34cqw] text-[5.9cqw] font-light leading-[1.08] tracking-[-0.035em] text-white">{line}</span>}
          {i === 2 && <span className="absolute inset-x-[5%] bottom-[6.5%] text-center text-[8.6cqw] font-semibold leading-none tracking-[-0.045em] text-[#eef3ff] [text-shadow:0_0_0.16em_rgba(140,180,255,0.9),0_0_0.7em_rgba(60,120,255,0.9)]">{line}</span>}
          {pop && (
            <span className="absolute bottom-[8%] left-[4%] -rotate-[9deg] text-[21cqw] font-extrabold leading-[0.85] tracking-[-0.075em]" style={{ color: palette.bg === "#f4e9e1" ? palette.accent : palette.fg }}>
              {line}
            </span>
          )}
        </span>
      </motion.div>
      {i > 0 && <motion.span aria-hidden className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white" style={{ left: cut, opacity: edge }} />}
    </>
  );
}
