"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Titre révélé mot par mot : chaque mot remonte depuis un masque, en cascade.
 * `accent` ajoute le point bleu azur final.
 */
export function RevealText({
  text,
  as = "h2",
  className = "",
  accent = false,
  delay = 0,
  immediate = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  accent?: boolean;
  delay?: number;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(" ");
  const anim = immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-12% 0px" } };
  return (
    <Tag key={text} className={className} initial={reduce ? false : "hidden"} {...anim} aria-label={text + (accent ? "." : "")}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: "110%", rotate: 4 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: EASE, delay: delay + i * 0.055 } },
            }}
          >
            {w}
            {accent && i === words.length - 1 && <span className="text-azure">.</span>}
          </motion.span>
          {i < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Bloc qui grandit en entrant dans l'écran (scale + coins qui se resserrent),
 * avec un zoom inverse sur son contenu : l'effet « scaling » des sites Framer.
 */
export function ScrollScale({
  children,
  className = "",
  from = 0.86,
  radius = [48, 24],
  innerZoom = 1.18,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  from?: number;
  radius?: [number, number];
  innerZoom?: number;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.3"] });
  const scale = useTransform(scrollYProgress, [0, 1], [from, 1]);
  const r = useTransform(scrollYProgress, [0, 1], radius);
  const inner = useTransform(scrollYProgress, [0, 1], [innerZoom, 1]);
  if (reduce) {
    return (
      <div ref={ref} className={`relative overflow-hidden ${className}`} style={{ ...style, borderRadius: radius[1] }}>
        {children}
      </div>
    );
  }
  return (
    <motion.div ref={ref} style={{ ...style, scale, borderRadius: r }} className={`relative origin-center overflow-hidden will-change-transform ${className}`}>
      <motion.div style={{ scale: inner }} className="absolute inset-0">
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Parallaxe verticale d'un média dans son cadre. */
export function Parallax({ children, amount = 10, className = "" }: { children: React.ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div style={reduce ? undefined : { y, scale: 1 + (amount * 2.2) / 100 }} className="absolute inset-0">
        {children}
      </motion.div>
    </div>
  );
}

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/**
 * Bandeau infini dont la vitesse et le sens suivent le défilement de la page.
 */
export function VelocityMarquee({ children, baseVelocity = -2.2, className = "" }: { children: React.ReactNode; baseVelocity?: number; className?: string }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * Math.abs(f);
    baseX.set(baseX.get() + move);
  });

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div style={{ x }} className="flex w-max flex-nowrap">
        {[0, 1, 2, 3].map((k) => (
          <div key={k} aria-hidden={k > 0} className="flex shrink-0 flex-nowrap">
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/** Barre de progression liée à une MotionValue 0 → 1. */
export function ProgressBar({ progress, className = "" }: { progress: MotionValue<number>; className?: string }) {
  return (
    <div className={`h-[3px] overflow-hidden rounded-full bg-black/[0.08] ${className}`}>
      <motion.div style={{ scaleX: progress }} className="h-full origin-left rounded-full bg-azure" />
    </div>
  );
}
