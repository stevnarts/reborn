"use client";

import { useReducedMotion } from "motion/react";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from "react";
import { COLS, ROWS, type Scene } from "./scenes";

export type ScreenHandle = { play: () => void; hold: (on: boolean) => void };

/** Durée d'animation après chaque geste : ensuite l'écran se fige, pour laisser la page au calme. */
const AWAKE = 7000;

/**
 * Écran de points : la scène est dessinée en tout petit (une case = un pixel),
 * puis chaque pixel devient un point dont la taille suit la lumière.
 */
const DotScreen = forwardRef<ScreenHandle, { make: () => Scene; word: string; className?: string }>(function DotScreen({ make, word, className = "" }, ref) {
  const reduce = useReducedMotion();
  const canvas = useRef<HTMLCanvasElement>(null);
  const api = useRef<ScreenHandle>({ play: () => {}, hold: () => {} });
  const say = useRef(word);
  say.current = word;

  useEffect(() => {
    const cv = canvas.current!;
    const out = cv.getContext("2d")!;
    const small = document.createElement("canvas");
    small.width = COLS;
    small.height = ROWS;
    const g = small.getContext("2d", { willReadFrequently: true })!;
    const scene = make();
    const base = document.createElement("canvas");
    let pointer: { x: number; y: number } | null = null;
    let cell = 0;
    let raf = 0;
    let last = 0;
    let clock = 0;
    let hit = Infinity;
    let until = 0;
    let held = false;
    let visible = false;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(cv.clientWidth * dpr);
      if (!w) return;
      cell = w / COLS;
      cv.width = base.width = w;
      cv.height = base.height = Math.round(cell * ROWS);
      const b = base.getContext("2d")!;
      b.fillStyle = "rgba(255,255,255,0.13)";
      b.beginPath();
      for (let y = 0; y < ROWS; y++)
        for (let x = 0; x < COLS; x++) {
          b.moveTo((x + 0.62) * cell, (y + 0.5) * cell);
          b.arc((x + 0.5) * cell, (y + 0.5) * cell, cell * 0.12, 0, Math.PI * 2);
        }
      b.fill();
      draw(0);
    };

    const draw = (dt: number) => {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalAlpha = 1;
      g.clearRect(0, 0, COLS, ROWS);
      g.save();
      scene(g, { t: clock, hit, dt, pointer, word: say.current });
      g.restore();
      const px = g.getImageData(0, 0, COLS, ROWS).data;
      out.clearRect(0, 0, cv.width, cv.height);
      out.drawImage(base, 0, 0);
      let color = "";
      for (let i = 0, y = 0; y < ROWS; y++)
        for (let x = 0; x < COLS; x++, i += 4) {
          // Un point lumineux ne devient pas gris : il garde sa couleur et rapetisse
          const top = Math.max(px[i], px[i + 1], px[i + 2]);
          const a = (px[i + 3] / 255) * (top / 255);
          if (a < 0.08) continue;
          const f = 255 / top;
          const c = `rgb(${(px[i] * f) & 248},${(px[i + 1] * f) & 248},${(px[i + 2] * f) | 7})`;
          if (c !== color) {
            color = c;
            out.fillStyle = c;
          }
          out.beginPath();
          out.arc((x + 0.5) * cell, (y + 0.5) * cell, cell * (0.12 + 0.35 * Math.sqrt(a)), 0, Math.PI * 2);
          out.fill();
        }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;
      hit += dt;
      draw(dt);
      raf = visible && (held || now < until) ? requestAnimationFrame(loop) : 0;
    };
    const wake = (ms = AWAKE) => {
      if (reduce) return;
      until = Math.max(until, performance.now() + ms);
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    api.current = {
      play: () => {
        if (reduce) return;
        hit = 0;
        wake();
      },
      hold: (on) => {
        held = on;
        if (!on) pointer = null;
        wake(on ? AWAKE : 2500);
      },
    };

    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      pointer = { x: ((e.clientX - r.left) / r.width) * COLS, y: ((e.clientY - r.top) / r.height) * ROWS };
      wake();
    };
    const zone = cv.parentElement!;
    zone.addEventListener("pointermove", move);
    zone.addEventListener("pointerdown", move);

    let first = true;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (!visible) return;
        if (first) {
          first = false;
          window.setTimeout(() => api.current.play(), 350);
        }
        wake(3000);
      },
      { threshold: 0.35 },
    );
    io.observe(cv);
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    size();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      zone.removeEventListener("pointermove", move);
      zone.removeEventListener("pointerdown", move);
    };
  }, [make, reduce]);

  const play = useCallback(() => api.current.play(), []);
  const hold = useCallback((on: boolean) => api.current.hold(on), []);
  useImperativeHandle(ref, () => ({ play, hold }), [play, hold]);

  return <canvas ref={canvas} aria-hidden className={`block w-full ${className}`} style={{ aspectRatio: `${COLS} / ${ROWS}` }} />;
});

export default DotScreen;
