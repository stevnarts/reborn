"use client";

import { useReducedMotion, useSpring } from "motion/react";
import { useEffect, type RefObject } from "react";

/**
 * Regard partagé : un seul écouteur pour toute la page, chaque visage calcule sa direction.
 * Sans souris (tactile), les yeux suivent le dernier endroit touché et vagabondent de temps en temps.
 */
let last: { x: number; y: number } | null = null;
let raf = 0;
let bound = false;
const faces = new Set<() => void>();

const flush = () => {
  raf = 0;
  faces.forEach((f) => f());
};
const ping = () => {
  if (!raf) raf = requestAnimationFrame(flush);
};
const track = (e: PointerEvent) => {
  last = { x: e.clientX, y: e.clientY };
  ping();
};

function bind() {
  if (bound) return;
  bound = true;
  window.addEventListener("pointermove", track, { passive: true });
  window.addEventListener("pointerdown", track, { passive: true });
  window.addEventListener("scroll", ping, { passive: true });
}

/** Direction du regard, de -1 à 1 sur chaque axe. `target` force un point à regarder (coordonnées écran). */
export function useGaze(ref: RefObject<Element | null>, target?: () => { x: number; y: number } | null) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 22, mass: 0.5 });
  const y = useSpring(0, { stiffness: 260, damping: 22, mass: 0.5 });

  useEffect(() => {
    if (reduce) return;
    bind();
    const look = () => {
      const el = ref.current;
      const p = target?.() ?? last;
      if (!el || !p) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > window.innerHeight + 80) return;
      const dx = p.x - (r.left + r.width / 2);
      const dy = p.y - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / Math.max(60, r.width * 1.4));
      x.set((dx / d) * k);
      y.set((dy / d) * k);
    };
    faces.add(look);
    look();

    // Petits coups d'œil quand il n'y a pas de souris
    let timer = 0;
    if (window.matchMedia("(hover: none)").matches) {
      const wander = () => {
        x.set(Math.random() * 1.6 - 0.8);
        y.set(Math.random() * 1.2 - 0.6);
        timer = window.setTimeout(wander, 1800 + Math.random() * 2600);
      };
      timer = window.setTimeout(wander, 1600);
    }
    return () => {
      faces.delete(look);
      window.clearTimeout(timer);
    };
  }, [ref, reduce, target, x, y]);

  return { x, y };
}
