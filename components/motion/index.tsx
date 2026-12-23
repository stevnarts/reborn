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
import { useRef, useSyncExternalStore } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const never = () => () => {};

/**
 * Vrai si le visiteur préfère moins de mouvement, mais seulement une fois la page prise en main par React :
 * à utiliser quand le HTML lui-même change, pour qu'il reste identique à celui du serveur au premier rendu.
 */
export function useCalm() {
  const reduce = useReducedMotion();
  const ready = useSyncExternalStore(never, () => true, () => false);
  return ready && !!reduce;
}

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
  id,
}: {
  text: string;
  id?: string;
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
    <Tag key={text} id={id} className={className} initial={reduce ? false : "hidden"} {...anim} aria-label={text + (accent ? "." : "")}>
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
export function ProgressBar({ progress, className = "", dark = false }: { progress: MotionValue<number>; className?: string; dark?: boolean }) {
  return (
    <div className={`h-[3px] overflow-hidden rounded-full ${dark ? "bg-white/[0.14]" : "bg-black/[0.08]"} ${className}`}>
      <motion.div style={{ scaleX: progress }} className="h-full origin-left rounded-full bg-azure" />
    </div>
  );
}

/**
 * Texte qui « roule » au survol : chaque lettre remonte et laisse place à sa copie
 * (effet des liens de quang.studio). S'active sur le survol du parent `.group`.
 */
export function RollText({ text, className = "" }: { text: string; className?: string }) {
  const chars = Array.from(text);
  const row = (extra: string) => (
    <span aria-hidden className={`flex whitespace-pre ${extra}`}>
      {chars.map((c, i) => (
        <span key={i} className="roll-char inline-block" style={{ transitionDelay: `${i * 14}ms` }}>
          {c}
        </span>
      ))}
    </span>
  );
  return (
    <span className={`roll relative inline-flex overflow-hidden ${className}`}>
      <span className="sr-only">{text}</span>
      {row("")}
      {row("absolute left-0 top-full")}
    </span>
  );
}

/** Aimantation : l'élément suit légèrement la souris quand elle passe dessus. */
export function useMagnetic(strength = 0.3) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 18, mass: 0.5 });
  const y = useSpring(0, { stiffness: 260, damping: 18, mass: 0.5 });
  if (reduce) return {};
  return {
    style: { x, y },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== "mouse") return;
      const r = e.currentTarget.getBoundingClientRect();
      x.set((e.clientX - (r.left + r.width / 2)) * strength);
      y.set((e.clientY - (r.top + r.height / 2)) * strength);
    },
    onPointerLeave: () => {
      x.set(0);
      y.set(0);
    },
  };
}

export function Magnetic({ children, strength = 0.35, className = "" }: { children: React.ReactNode; strength?: number; className?: string }) {
  const m = useMagnetic(strength);
  return (
    <motion.span {...m} className={`inline-flex ${className}`}>
      {children}
    </motion.span>
  );
}
