"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { useGaze } from "./gaze";

export type Mood = "calm" | "happy" | "wow" | "focus" | "sleep";

/** Forme des yeux selon l'humeur (repère 100 × 100). */
const EYES: Record<Exclude<Mood, "happy">, { w: number; h: number; y: number }> = {
  calm: { w: 11, h: 27, y: 46 },
  wow: { w: 19, h: 25, y: 45 },
  focus: { w: 14, h: 10, y: 47 },
  sleep: { w: 17, h: 5, y: 53 },
};

/**
 * « Le point » : le point bleu du logo, devenu personnage.
 * Il suit la souris des yeux, cligne, et change d'humeur. Purement décoratif (aria-hidden).
 */
export default function DotFace({
  mood = "calm",
  className = "",
  color = "var(--color-azure)",
  eyes = "#fff",
  blink = true,
  target,
  children,
}: {
  mood?: Mood;
  /** Taille et position : le point remplit la boîte donnée ici */
  className?: string;
  color?: string;
  eyes?: string;
  blink?: boolean;
  target?: () => { x: number; y: number } | null;
  /** Accessoires dessinés par-dessus, dans le même repère 100 × 100 */
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const gaze = useGaze(ref, target);
  const gx = useTransform(gaze.x, (v) => v * 13);
  const gy = useTransform(gaze.y, (v) => v * 11);
  const lid = useMotionValue(1);

  useEffect(() => {
    if (reduce || !blink) return;
    let timer = 0;
    const wink = () => {
      animate(lid, [1, 0.08, 1], { duration: 0.2, ease: "easeInOut" });
      timer = window.setTimeout(wink, 2400 + Math.random() * 3800);
    };
    timer = window.setTimeout(wink, 900 + Math.random() * 2600);
    return () => window.clearTimeout(timer);
  }, [reduce, blink, lid]);

  const happy = mood === "happy";
  const e = EYES[happy ? "calm" : mood];
  const spring = { type: "spring", stiffness: 420, damping: 24 } as const;

  return (
    <span ref={ref} aria-hidden className={`relative block ${className}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        <circle cx="50" cy="50" r="50" style={{ fill: color }} />
        <motion.g style={{ x: gx, y: gy }}>
          <motion.g style={{ scaleY: lid }}>
            {[36, 64].map((cx) => (
              <motion.rect
                key={cx}
                initial={false}
                animate={{ x: cx - e.w / 2, y: e.y - e.h / 2, width: e.w, height: e.h, opacity: happy ? 0 : 1 }}
                transition={spring}
                rx={Math.min(e.w, e.h) / 2}
                style={{ fill: eyes }}
              />
            ))}
            {[36, 64].map((cx) => (
              <motion.path
                key={cx}
                d={`M${cx - 9} 51 Q${cx} 37 ${cx + 9} 51`}
                fill="none"
                strokeWidth="8"
                strokeLinecap="round"
                style={{ stroke: eyes }}
                initial={false}
                animate={{ opacity: happy ? 1 : 0 }}
                transition={{ duration: 0.12 }}
              />
            ))}
          </motion.g>
        </motion.g>
        {children}
      </svg>
    </span>
  );
}
