"use client";

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import DotFace, { type Mood } from "./DotFace";

const EASE = [0.22, 1, 0.36, 1] as const;

export type LivingDotHandle = {
  /** Élément du point, pour mesurer sa position à l'écran */
  el: () => HTMLElement | null;
  /** Enveloppe du point, libre de toute animation : on peut la déplacer sans gêner les siennes */
  shell: () => HTMLElement | null;
  /** Le point quitte le titre : un nouveau renaît à sa place après `delay` ms */
  leave: (delay?: number) => void;
  /** Grand saut sur place ; la promesse se résout à l'atterrissage */
  jump: (height?: number) => Promise<void>;
};

/**
 * Titre de page dont le point final est vivant : il tombe et rebondit à l'arrivée,
 * suit la souris des yeux, et déclenche une action quand on appuie dessus.
 * L'action a toujours un bouton classique ailleurs dans la page : le point n'est qu'un raccourci.
 */
const LivingTitle = forwardRef<
  LivingDotHandle,
  {
    text: string;
    className?: string;
    /** Petite bulle d'invitation au-dessus du point */
    hint?: string;
    onDot?: () => void;
    mood?: Mood;
    /** Rendu d'un mot, pour les titres qui s'animent lettre par lettre */
    renderWord?: (word: string, index: number) => React.ReactNode;
    after?: React.ReactNode;
  }
>(function LivingTitle({ text, className = "", hint, onDot, mood = "calm", renderWord, after }, ref) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const last = words.length - 1;

  const word = (w: string, i: number) => (
    <span className="-mb-[0.3em] -mr-[0.08em] inline-block overflow-hidden pb-[0.3em] pr-[0.08em] align-top">
      <motion.span
        className="inline-block will-change-transform"
        initial={reduce ? false : { y: "130%", rotate: 4 }}
        animate={{ y: "0%", rotate: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.055 }}
      >
        {w}
      </motion.span>
    </span>
  );
  const draw = renderWord ?? word;

  return (
    <h1 className={className}>
      <span className="sr-only">{text}.</span>
      <span aria-hidden key={text}>
        {words.slice(0, last).map((w, i) => (
          <span key={i}>
            {draw(w, i)}{" "}
          </span>
        ))}
        <span className="whitespace-nowrap">
          {draw(words[last], last)}
          <LivingDot ref={ref} hint={hint} onDot={onDot} mood={mood} delay={0.35 + words.length * 0.055} />
        </span>
        {after}
      </span>
    </h1>
  );
});

export default LivingTitle;

const LivingDot = forwardRef<LivingDotHandle, { hint?: string; onDot?: () => void; mood: Mood; delay: number }>(function LivingDot(
  { hint, onDot, mood, delay },
  ref,
) {
  const reduce = useReducedMotion();
  const el = useRef<HTMLSpanElement>(null);
  const shell = useRef<HTMLSpanElement>(null);
  const y = useMotionValue(0);
  const sx = useMotionValue(1);
  const sy = useMotionValue(1);
  const scale = useMotionValue(1);
  const [tip, setTip] = useState(false);
  /** Bulle à droite du point quand il y a la place, sinon au-dessus des lettres */
  const [bubble, setBubble] = useState<{ side: "right" | "top"; lift: number }>({ side: "right", lift: 0 });
  const timers = useRef<number[]>([]);

  // Arrivée : le point tombe du ciel et rebondit
  useEffect(() => {
    if (reduce) return;
    const h = Math.min(420, window.innerHeight * 0.5);
    y.set(-h);
    scale.set(1);
    const times = [0, 0.36, 0.54, 0.72, 0.82, 0.92, 1];
    const fall = animate(y, [-h, 0, -h * 0.2, 0, -h * 0.05, 0, 0], {
      delay,
      duration: 1.25,
      times,
      ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeIn", "linear"],
    });
    const squash = animate(sy, [1, 0.62, 1.08, 0.8, 1.02, 0.94, 1], { delay, duration: 1.25, times });
    const stretch = animate(sx, [1, 1.3, 0.95, 1.14, 1, 1.04, 1], { delay, duration: 1.25, times });
    return () => {
      fall.stop();
      squash.stop();
      stretch.stop();
      y.set(0);
      sx.set(1);
      sy.set(1);
    };
  }, [reduce, delay, y, sx, sy, scale]);

  // La bulle se montre une fois, puis seulement au survol
  useEffect(() => {
    if (!hint) return;
    const place = () => {
      if (!el.current) return;
      const right = el.current.getBoundingClientRect().right;
      const font = parseFloat(getComputedStyle(el.current).fontSize);
      setBubble({ side: right + 48 + hint.length * 8.5 < window.innerWidth ? "right" : "top", lift: font * 0.56 });
    };
    place();
    window.addEventListener("resize", place);
    const on = window.setTimeout(() => {
      place();
      setTip(true);
    }, (delay + 1.7) * 1000);
    const off = window.setTimeout(() => setTip(false), (delay + 5.6) * 1000);
    return () => {
      window.removeEventListener("resize", place);
      window.clearTimeout(on);
      window.clearTimeout(off);
    };
  }, [hint, delay]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const leave = useCallback(
    (ms = 700) => {
      setTip(false);
      scale.set(0);
      timers.current.push(
        window.setTimeout(() => {
          animate(scale, 1, { type: "spring", stiffness: 380, damping: 13 });
        }, ms),
      );
    },
    [scale],
  );
  const jump = useCallback(
    async (h = 180) => {
      setTip(false);
      const times = [0, 0.16, 0.56, 1];
      animate(sy, [1, 0.6, 1.14, 1.2], { duration: 0.72, times });
      animate(sx, [1, 1.3, 0.92, 0.88], { duration: 0.72, times });
      await animate(y, [0, 0, -h, 0], { duration: 0.72, times, ease: ["linear", "easeOut", "easeIn"] });
      animate(sy, [0.5, 1.12, 0.94, 1], { duration: 0.5 });
      animate(sx, [1.45, 0.92, 1.05, 1], { duration: 0.5 });
    },
    [sx, sy, y],
  );
  useImperativeHandle(ref, () => ({ el: () => el.current, shell: () => shell.current, leave, jump }), [leave, jump]);

  const press = () => {
    if (!onDot) return;
    setTip(false);
    onDot();
  };

  return (
    // Raccourci pour la souris et le doigt : au clavier, les boutons de la page font le travail
    <span ref={shell} aria-hidden className="relative z-10 inline-block">
      <motion.span
        ref={el}
        tabIndex={-1}
        onClick={press}
        onPointerEnter={(e) => e.pointerType === "mouse" && hint && setTip(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setTip(false)}
        whileTap={onDot ? { scale: 0.86 } : undefined}
        style={{ y, scaleX: sx, scaleY: sy }}
        className={`relative ml-[0.035em] inline-block size-[0.25em] origin-bottom ${onDot ? "cursor-pointer" : ""}`}
      >
        {/* Zone de clic confortable autour du point */}
        {onDot && <span className="absolute -inset-3" role="presentation" data-dot />}
        <motion.span style={{ scale }} className="absolute inset-0 origin-bottom">
          <DotFace mood={tip ? "happy" : mood} className="size-full" />
        </motion.span>
        <AnimatePresence>
          {tip && hint && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 480, damping: 24 }}
              style={bubble.side === "top" ? { bottom: `calc(100% + ${bubble.lift}px)` } : undefined}
              className={`pointer-events-none absolute z-20 whitespace-nowrap bg-ink px-3.5 py-2.5 text-[14px] font-semibold leading-none tracking-normal text-white ${
                bubble.side === "right" ? "bottom-1/2 left-[calc(100%+10px)] origin-bottom-left rounded-[18px] rounded-bl-[4px]" : "right-0 origin-bottom-right rounded-[18px] rounded-br-[4px]"
              }`}
            >
              {hint}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
    </span>
  );
});
