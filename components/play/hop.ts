import { animate, type MotionValue } from "motion/react";
import type Lenis from "lenis";

/** Les valeurs animées d'un point qui se déplace en sautant. */
export type Flyer = { x: MotionValue<number>; y: MotionValue<number>; sx: MotionValue<number>; sy: MotionValue<number> };

/** Un bond en cloche, avec élan au départ et écrasement à l'arrivée. */
export async function hop(f: Flyer, to: { x: number; y: number }, { height = 120, duration = 0.46 }: { height?: number; duration?: number } = {}) {
  const x0 = f.x.get();
  const y0 = f.y.get();
  animate(f.sy, [0.7, 1.16, 1], { duration: duration * 0.7, times: [0, 0.35, 1] });
  animate(f.sx, [1.25, 0.9, 1], { duration: duration * 0.7, times: [0, 0.35, 1] });
  await animate(0, 1, {
    duration,
    ease: "linear",
    onUpdate: (p) => {
      f.x.set(x0 + (to.x - x0) * p);
      f.y.set(y0 + (to.y - y0) * p - height * 4 * p * (1 - p));
    },
  });
  animate(f.sy, [0.6, 1.12, 0.95, 1], { duration: 0.42, times: [0, 0.4, 0.7, 1] });
  animate(f.sx, [1.34, 0.93, 1.03, 1], { duration: 0.42, times: [0, 0.4, 0.7, 1] });
}

const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;

/** Défile jusqu'à `y` en respectant le défilement fluide du site quand il est actif. */
export function glideTo(y: number, duration = 0.8) {
  const l = lenis();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (l) l.scrollTo(y, { duration, force: true });
  else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
}

/** Défile jusqu'à un élément, sous l'en-tête. */
export function glideToEl(el: Element | null, offset = 96, duration = 0.9) {
  if (el) glideTo(el.getBoundingClientRect().top + window.scrollY - offset, duration);
}

/** Appelle `cb` quand la largeur de la fenêtre change (la barre d'adresse des mobiles, elle, ne change que la hauteur). */
export function onWidthChange(cb: () => void) {
  let w = window.innerWidth;
  const check = () => {
    if (window.innerWidth === w) return;
    w = window.innerWidth;
    cb();
  };
  window.addEventListener("resize", check);
  return () => window.removeEventListener("resize", check);
}
