"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/*
 * Tout le mouvement du site tient ici, et il ne vient que du défilement :
 * - LightText : les mots d'une phrase s'allument l'un après l'autre ;
 * - Unfold et Settle : une image s'ouvre jusqu'aux bords de l'écran, ou se pose dans son cadre ;
 * - Glide : une rangée avance de côté.
 * Les projets qui s'empilent sur l'accueil suivent le même principe (components/home/Opening.tsx).
 */

const never = () => () => {};

/**
 * Vrai si le visiteur préfère moins de mouvement, mais seulement une fois la page prise en main par React :
 * le HTML reste ainsi identique à celui du serveur au premier rendu.
 */
export function useCalm() {
  const reduce = useReducedMotion();
  const ready = useSyncExternalStore(never, () => true, () => false);
  return ready && !!reduce;
}

/** Phrase dont les mots passent du gris à la pleine couleur au fil du défilement. */
export function LightText({
  text,
  as = "p",
  className = "",
  dim = 0.16,
  id,
}: {
  text: string;
  as?: "p" | "h2" | "h3";
  className?: string;
  /** Opacité des mots pas encore allumés */
  dim?: number;
  id?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 48%"] });
  const words = text.split(" ");
  const Tag = motion[as];
  return (
    <Tag ref={ref} id={id} className={`light ${className}`} style={{ "--p": calm ? 1 : scrollYProgress, "--dim": dim } as MotionStyle}>
      <Words words={words} />
    </Tag>
  );
}

/** Mots numérotés de 0 à 1 dans la phrase (voir .light dans globals.css). */
export function Words({ words, from = 0, to = 1 }: { words: string[]; from?: number; to?: number }) {
  return words.map((w, i) => (
    <span key={i} style={{ "--i": from + ((to - from) * i) / words.length } as React.CSSProperties}>
      {w}
      {i < words.length - 1 ? " " : ""}
    </span>
  ));
}

/** Image qui s'ouvre depuis une carte jusqu'à toucher les bords de l'écran. */
export function Unfold({ children, className = "h-[min(88svh,60vw)] min-h-[440px]" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 54%"] });
  const open = useTransform(scrollYProgress, [0.12, 1], [0, 1]);
  // Retrait de départ : un cinquième de l'écran de chaque côté sur ordinateur, la marge de la page sur mobile
  const clipPath = useTransform(open, (v) => {
    const k = 1 - v;
    return `inset(${8 * k}% max(${20 * k}px, ${17 * k}vw - ${60 * k}px) ${8 * k}% round ${28 * k}px)`;
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.16, 1]);
  return (
    <motion.div ref={ref} style={{ clipPath: calm ? "none" : clipPath }} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ scale: calm ? 1 : scale }} className="absolute inset-0">
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Image qui se pose dans son cadre en entrant dans l'écran. À placer dans un bloc `relative overflow-hidden`. */
export function Settle({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 50%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.16, 1]);
  return (
    <div ref={ref} className="absolute inset-0">
      <motion.div style={{ scale: calm ? 1 : scale }} className="absolute inset-0">
        {children}
      </motion.div>
    </div>
  );
}

/** Rangée plus large que l'écran, qui avance de côté pendant que la page défile. Reste défilable à la main si le mouvement est réduit. */
export function Glide({ children, className = "", label }: { children: React.ReactNode; className?: string; label?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const [run, setRun] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (frame.current && row.current) setRun(Math.max(0, row.current.scrollWidth - frame.current.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (frame.current) ro.observe(frame.current);
    if (row.current) ro.observe(row.current);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const x: MotionValue<number> = useTransform(() => -run * Math.min(1, Math.max(0, (scrollYProgress.get() - 0.12) / 0.76)));

  return (
    <div
      ref={frame}
      role={label ? "group" : undefined}
      aria-label={label}
      tabIndex={calm ? 0 : undefined}
      className={calm ? "no-scrollbar overflow-x-auto" : "overflow-x-clip"}
    >
      <motion.div ref={row} style={{ x: calm ? 0 : x }} className={`flex w-max ${className}`}>
        {children}
      </motion.div>
    </div>
  );
}
