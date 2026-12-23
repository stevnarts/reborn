"use client";

import { animate, motion, useReducedMotion } from "motion/react";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, type RefObject } from "react";
import LivingTitle, { type LivingDotHandle } from "../play/LivingTitle";
import { onWidthChange } from "../play/hop";
import { World, makeBody, type Body } from "../play/physics";

export type StatementHandle = { restart: () => void };

type Piece = { el: HTMLElement; body: Body; x: number; y: number; a: number; wait: number };

/** Contour réel d'une lettre (sans les blancs de la police), dans le repère de sa boîte. */
function ink(ctx: CanvasRenderingContext2D, char: string, box: DOMRect) {
  const m = ctx.measureText(char);
  const base = (box.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
  return { l: -m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, t: base - m.actualBoundingBoxAscent, b: base + m.actualBoundingBoxDescent };
}

/**
 * Phrase d'ouverture de la page L'agence. Le point saute et retombe de tout son poids :
 * les lettres s'écroulent sur `floor`, puis la phrase renaît lettre par lettre.
 */
const FallingStatement = forwardRef<
  StatementHandle,
  { text: string; hint: string; floor: RefObject<HTMLElement | null>; onImpact?: () => void; className?: string }
>(function FallingStatement({ text, hint, floor, onImpact, className }, ref) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const title = useRef<LivingDotHandle>(null);
  const busy = useRef(false);
  const stop = useRef<() => void>(() => {});

  const restart = useCallback(async () => {
    const root = box.current;
    const ground = floor.current;
    const dot = title.current;
    if (busy.current || reduce || !root || !ground || !dot) return;
    busy.current = true;

    const letters = [...root.querySelectorAll<HTMLElement>("[data-letter]")];
    const shell = dot.shell()!;
    const home = root.getBoundingClientRect();
    const size = parseFloat(getComputedStyle(root.querySelector("h1")!).fontSize);
    await dot.jump(Math.min(size * 2.4, 240));
    onImpact?.();

    const cs = getComputedStyle(letters[0]);
    const ctx = document.createElement("canvas").getContext("2d")!;
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const ball = dot.el()!;
    const hit = ball.getBoundingClientRect();

    const world = new World();
    world.width = home.width;
    world.height = ground.getBoundingClientRect().top - root.getBoundingClientRect().top;
    world.gravity = 2800;

    const pieces: Piece[] = letters.map((el) => {
      const r = el.getBoundingClientRect();
      const g = ink(ctx, el.textContent ?? "", r);
      const w = Math.max(6, g.r - g.l);
      const h = Math.max(6, g.b - g.t);
      const x = r.left - home.left + (g.l + g.r) / 2;
      const y = r.top - root.getBoundingClientRect().top + (g.t + g.b) / 2;
      const a = w >= h ? 0 : Math.PI / 2;
      const rad = Math.min(w, h) * 0.48;
      // Onde de choc : les lettres proches du point décollent les premières, et plus fort
      const dx = r.left + r.width / 2 - hit.left;
      const dy = r.top + r.height / 2 - hit.bottom;
      const d = Math.hypot(dx, dy);
      const kick = 520 * Math.exp(-d / 420) + 90;
      const body = makeBody({
        x,
        y,
        a,
        r: rad,
        h: Math.max(0, Math.max(w, h) / 2 - rad),
        vx: (dx / (d || 1)) * kick * 0.6 + (Math.random() - 0.5) * 160,
        vy: -kick * (0.7 + Math.random() * 0.5),
        w: (Math.random() - 0.5) * 7,
      });
      el.style.transformOrigin = `${(g.l + g.r) / 2}px ${(g.t + g.b) / 2}px`;
      el.style.willChange = "transform";
      return { el, body, x, y, a, wait: d / 2600 };
    });

    const rad = ball.offsetWidth / 2;
    const bx = hit.left + hit.width / 2;
    const by = hit.bottom - rad;
    const frame = shell.getBoundingClientRect();
    shell.style.transformOrigin = `${bx - frame.left}px ${by - frame.top}px`;
    const x = bx - home.left;
    const y = by - root.getBoundingClientRect().top;
    pieces.push({ el: shell, body: makeBody({ x, y, h: 0, r: rad, vy: -760, vx: -180, w: -4, upright: 46 }), x, y, a: 0, wait: 0 });

    const paint = (p: Piece, k: number) => {
      p.el.style.transform = k ? `translate(${(p.body.x - p.x) * k}px, ${(p.body.y - p.y) * k}px) rotate(${(p.body.a - p.a) * k}rad)` : "";
    };

    let raf = 0;
    let last = performance.now();
    const born = last;
    const springs: { stop: () => void }[] = [];
    const reset = () => {
      cancelAnimationFrame(raf);
      springs.forEach((s) => s.stop());
      pieces.forEach((p) => {
        paint(p, 0);
        p.el.style.willChange = "";
      });
      busy.current = false;
    };
    stop.current = reset;

    const fall = (now: number) => {
      const age = (now - born) / 1000;
      pieces.forEach((p) => {
        if (p.wait >= 0 && age >= p.wait) {
          world.bodies.push(p.body);
          p.wait = -1;
        }
      });
      world.step((now - last) / 1000);
      last = now;
      pieces.forEach((p) => p.wait < 0 && paint(p, 1));
      if (age < 2.7 && !(world.asleep && age > 1.6)) raf = requestAnimationFrame(fall);
      else rebirth();
    };
    // Renaissance : chaque lettre retrouve sa place, dans l'ordre de lecture
    const rebirth = () => {
      const twist = 2 * Math.PI;
      pieces.forEach((p) => (p.body.a = p.a + ((((p.body.a - p.a) % twist) + twist * 1.5) % twist) - Math.PI));
      let left = pieces.length;
      pieces.forEach((p, i) => {
        springs.push(
          animate(1, 0, {
            type: "spring",
            stiffness: 150,
            damping: 15,
            mass: 0.8,
            restDelta: 0.0005,
            delay: i * 0.016,
            onUpdate: (k) => paint(p, k),
            onComplete: () => {
              paint(p, 0);
              if (--left === 0) reset();
            },
          }),
        );
      });
    };
    raf = requestAnimationFrame(fall);
  }, [floor, onImpact, reduce]);

  useImperativeHandle(ref, () => ({ restart }), [restart]);

  // Un redimensionnement ou un changement de langue remet tout en place
  useEffect(() => {
    const clear = () => stop.current();
    const off = onWidthChange(clear);
    return () => {
      off();
      clear();
    };
  }, [text]);

  // Arrivée : les lettres poussent depuis la ligne, comme si la phrase naissait
  let n = 0;
  const word = (w: string, i: number) => (
    <span className="inline-block whitespace-nowrap">
      {Array.from(w).map((c, k) => (
        <span key={`${i}-${k}`} data-letter className="inline-block">
          <motion.span
            className="inline-block origin-[50%_80%]"
            initial={reduce ? false : { scaleY: 0, scaleX: 1.3 }}
            animate={{ scaleY: 1, scaleX: 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 17, delay: 0.15 + n++ * 0.014 }}
          >
            {c}
          </motion.span>
        </span>
      ))}
    </span>
  );

  return (
    <div ref={box} className="relative z-10">
      <LivingTitle ref={title} text={text} hint={hint} onDot={restart} renderWord={word} className={className} />
    </div>
  );
});

export default FallingStatement;
