"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { HOME } from "@/lib/content";

const LINES = [
  { fr: "Nouvelle image.", en: "New image." },
  { fr: "Nouvelle stratégie.", en: "New strategy." },
  { fr: "Nouvelle énergie.", en: "New energy." },
];

/**
 * Manifeste : la page passe au noir pendant le scroll (comme landonorris.com),
 * trois lignes géantes s'allument tour à tour, « REBORN » traverse l'écran en filigrane
 * et un trait azur se dessine sous le texte.
 */
export default function ManifestoDark() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress: whole } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bg = useTransform(whole, [0.1, 0.3, 0.8, 0.94], ["#ffffff", "#0a0a0a", "#0a0a0a", "#ffffff"]);
  const fg = useTransform(whole, [0.1, 0.3, 0.8, 0.94], ["#0a0a0a", "#ffffff", "#ffffff", "#0a0a0a"]);
  const markX = useTransform(whole, [0, 1], ["18%", "-48%"]);

  const { scrollYProgress: lines } = useScroll({ target: ref, offset: ["start 65%", "center 45%"] });
  const draw = useTransform(lines, [0.55, 1], reduce ? [1, 1] : [0, 1]);

  const { scrollYProgress: words } = useScroll({ target: textRef, offset: ["start 85%", "end 50%"] });
  const manifesto = t(HOME.manifesto).split(" ");

  return (
    <motion.section ref={ref} data-theme="dark" style={reduce ? { background: "#0a0a0a", color: "#fff" } : { background: bg, color: fg }} className="relative overflow-hidden py-28 md:py-44">
      {/* Filigrane */}
      <motion.p
        aria-hidden
        style={reduce ? undefined : { x: markX }}
        className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[34vw] font-extrabold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.08)]"
      >
        REBORN REBORN
      </motion.p>

      <div className="container-rb relative">
        <p className="mb-8 inline-flex items-center gap-2 text-[14px] font-semibold text-azure">
          <span className="size-1.5 rounded-full bg-azure" />
          {t(HOME.manifestoLabel)}
        </p>

        <h2 className="sr-only">{LINES.map((l) => t(l)).join(" ")}</h2>
        <div aria-hidden className="space-y-1 md:space-y-2">
          {LINES.map((l, i) => (
            <Line key={i} i={i} progress={lines} text={t(l)} reduce={!!reduce} />
          ))}
        </div>

        <svg aria-hidden viewBox="0 0 600 40" className="mt-6 h-8 w-[min(560px,80%)] md:mt-10 md:h-10" fill="none">
          <motion.path
            d="M4 28 C 120 6, 220 6, 300 22 S 480 40, 596 10"
            stroke="#0096FF"
            strokeWidth="5"
            strokeLinecap="round"
            style={{ pathLength: draw }}
          />
        </svg>

        <p ref={textRef} className="mt-14 max-w-4xl text-[clamp(22px,3vw,36px)] font-semibold leading-[1.3] tracking-[-0.02em] md:mt-20">
          {manifesto.map((w, i) => (
            <Word key={`${w}-${i}`} progress={words} range={[i / manifesto.length, (i + 1) / manifesto.length]} reduce={!!reduce}>
              {w}
            </Word>
          ))}
        </p>
      </div>
    </motion.section>
  );
}

function Line({ text, i, progress, reduce }: { text: string; i: number; progress: MotionValue<number>; reduce: boolean }) {
  const start = i * 0.22;
  const opacity = useTransform(progress, [start, start + 0.3], [0.12, 1]);
  const x = useTransform(progress, [start, start + 0.3], [i % 2 ? "6%" : "-6%", "0%"]);
  const words = text.split(" ");
  return (
    <motion.p
      style={reduce ? undefined : { opacity, x }}
      className={`text-[clamp(44px,7.6vw,112px)] font-extrabold leading-[0.95] tracking-[-0.05em] ${i % 2 ? "md:pl-[8%]" : ""}`}
    >
      {words.slice(0, -1).join(" ")} <span className="text-azure">{words[words.length - 1]}</span>
    </motion.p>
  );
}

function Word({ children, progress, range, reduce }: { children: string; progress: MotionValue<number>; range: [number, number]; reduce: boolean }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={reduce ? undefined : { opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}
