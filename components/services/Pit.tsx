"use client";

import { motion, useReducedMotion } from "motion/react";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from "react";
import { Shuffle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SERVICES_PAGE as S } from "@/lib/content";
import { SERVICES } from "@/lib/services";
import { useCalm } from "../motion";
import DotFace from "../play/DotFace";
import { onWidthChange } from "../play/hop";
import { World, makeBody, type Body } from "../play/physics";

export type PitHandle = {
  /** Fait tomber dans le bac une balle partie de cet endroit de l'écran */
  drop: (from: DOMRect) => void;
};

type Item = { el: HTMLElement; body: Body; x: number; y: number };
const MAX_BALLS = 6;

/**
 * Le bac : les six services et leurs mots-clés tombent, s'empilent, s'attrapent et se lancent.
 * Sans JavaScript ou en mouvement réduit, il reste une simple rangée de liens vers chaque service.
 */
const Pit = forwardRef<PitHandle>(function Pit(_, ref) {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const calm = useCalm();
  const box = useRef<HTMLDivElement>(null);
  const world = useRef<World | null>(null);
  const items = useRef<Item[]>([]);
  const wake = useRef<() => void>(() => {});
  const [balls, setBalls] = useState<{ id: number; x: number; y: number; from: number }[]>([]);
  const moved = useRef(0);

  // Mise en place : chaque pastille devient une forme physique, à partir de sa position dans la rangée
  useEffect(() => {
    const root = box.current;
    if (!root || reduce) return;
    let raf = 0;
    let last = 0;
    let visible = false;
    let ready = false;

    const paint = () => {
      for (const { el, body, x, y } of items.current) el.style.transform = `translate3d(${body.x - x}px, ${body.y - y}px, 0) rotate(${body.a}rad)`;
    };
    const loop = (now: number) => {
      const w = world.current!;
      w.step((now - last) / 1000);
      last = now;
      paint();
      raf = visible && !w.asleep ? requestAnimationFrame(loop) : 0;
    };
    wake.current = () => {
      world.current?.wake();
      if (raf || !visible || !ready) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const build = () => {
      const w = new World();
      const frame = root.getBoundingClientRect();
      w.width = root.clientWidth;
      w.height = root.clientHeight;
      items.current.forEach(({ el }) => (el.style.transform = ""));
      items.current = [...root.querySelectorAll<HTMLElement>("[data-body]")]
        .filter((el) => el.offsetParent)
        .map((el) => {
          const r = el.getBoundingClientRect();
          const x = r.left - frame.left + r.width / 2;
          const y = r.top - frame.top + r.height / 2;
          const round = el.dataset.body === "ball";
          const rad = r.height / 2;
          const body = makeBody({
            x,
            y,
            r: rad,
            h: round ? 0 : Math.max(0, r.width / 2 - rad),
            w: (Math.random() - 0.5) * 2.4,
            vx: (Math.random() - 0.5) * 120,
            upright: round ? 46 : 30,
          });
          w.bodies.push(body);
          return { el, body, x, y };
        });
      world.current = w;
      ready = true;
      wake.current();
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) wake.current();
      },
      { threshold: 0.15 },
    );
    io.observe(root);
    let gone = false;
    const start = window.setTimeout(() => document.fonts.ready.then(() => !gone && build()), 500);
    const off = onWidthChange(() => ready && build());
    return () => {
      gone = true;
      window.clearTimeout(start);
      cancelAnimationFrame(raf);
      raf = 0;
      io.disconnect();
      off();
      items.current.forEach(({ el }) => (el.style.transform = ""));
      items.current = [];
      world.current = null;
    };
  }, [reduce, lang]);

  // Nouvelle balle : elle part du point du titre
  useLayoutEffect(() => {
    const w = world.current;
    const root = box.current;
    if (!w || !root || !balls.length) return;
    const known = new Set(items.current.map((i) => i.el));
    for (const el of root.querySelectorAll<HTMLElement>("[data-new]")) {
      if (known.has(el)) continue;
      const b = balls.find((v) => String(v.id) === el.dataset.new)!;
      const rad = el.offsetWidth / 2;
      const body = makeBody({ x: b.x, y: b.y, h: 0, r: rad, vx: (Math.random() - 0.5) * 500, vy: -420, w: (Math.random() - 0.5) * 6, upright: 46 });
      w.bodies.push(body);
      items.current.push({ el, body, x: rad, y: rad });
      el.style.transform = `translate3d(${b.x - rad}px, ${b.y - rad}px, 0)`;
    }
    // Les balles retirées de la liste quittent aussi la simulation
    items.current = items.current.filter((i) => {
      if (i.el.isConnected) return true;
      w.bodies = w.bodies.filter((v) => v !== i.body);
      return false;
    });
    wake.current();
  }, [balls]);

  const drop = useCallback((from: DOMRect) => {
    const r = box.current!.getBoundingClientRect();
    const ball = { id: Date.now(), x: from.left + from.width / 2 - r.left, y: from.top + from.height / 2 - r.top, from: from.width };
    setBalls((v) => [...v, ball].slice(-MAX_BALLS));
  }, []);
  useImperativeHandle(ref, () => ({ drop }), [drop]);

  const shake = () => {
    const w = world.current;
    if (!w) return;
    for (const b of w.bodies) {
      b.vy -= 700 + Math.random() * 800;
      b.vx += (Math.random() - 0.5) * 1100;
      b.w += (Math.random() - 0.5) * 6;
    }
    wake.current();
  };

  const at = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return { x: Math.max(8, Math.min(r.width - 8, e.clientX - r.left)), y: Math.max(-240, Math.min(r.height - 8, e.clientY - r.top)) };
  };
  const hold = {
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      moved.current = 0;
      const item = items.current.find((i) => i.el === e.currentTarget);
      if (!item || !world.current || (e.pointerType === "mouse" && e.button !== 0)) return;
      const p = at(e);
      world.current.grab(item.body, p.x, p.y);
      wake.current();
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      const h = world.current?.hold;
      if (!h || h.body !== items.current.find((i) => i.el === e.currentTarget)?.body) return;
      if (moved.current > 5) e.currentTarget.setPointerCapture(e.pointerId);
      const p = at(e);
      moved.current += Math.abs(p.x - h.x) + Math.abs(p.y - h.y);
      h.x = p.x;
      h.y = p.y;
      wake.current();
    },
    onPointerUp: () => world.current?.release(),
    onPointerCancel: () => world.current?.release(),
    onPointerLeave: () => moved.current <= 5 && world.current?.release(),
    onDragStart: (e: React.DragEvent) => e.preventDefault(),
  };

  // Ordre d'affichage mélangé (l'ordre de lecture, lui, ne change pas)
  const words = SERVICES.flatMap((s, i) => s.words.map((w, k) => ({ key: `${s.id}-${k}`, w, order: (i * 7 + k * 5 + 3) % 17, extra: k > 0 })));

  return (
    <div className="relative rounded-[28px] bg-mist md:rounded-[36px]">
      <nav
        ref={box as React.RefObject<HTMLDivElement>}
        aria-label={lang === "fr" ? "Nos services" : "Our services"}
        className="relative flex h-[440px] select-none flex-wrap content-start [-webkit-touch-callout:none] justify-center gap-2 p-5 pt-20 md:h-[480px] md:gap-3 md:p-8 md:pt-24"
      >
        {SERVICES.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            data-body="pill"
            draggable={false}
            {...hold}
            onClick={(e) => moved.current > 5 && e.preventDefault()}
            style={{ order: (i * 5) % 17 }}
            className="z-[1] inline-flex h-12 touch-pan-y items-center whitespace-nowrap rounded-full bg-ink px-5 text-[16px] font-semibold tracking-[-0.02em] text-white transition-[background-color,color] duration-300 hover:bg-azure hover:text-ink md:h-[68px] md:px-8 md:text-[25px]"
          >
            {t(s.title)}
          </a>
        ))}
        {words.map(({ key, w, order, extra }) => (
          <span
            key={key}
            aria-hidden
            data-body="pill"
            {...hold}
            style={{ order }}
            className={`h-10 cursor-grab touch-pan-y items-center whitespace-nowrap rounded-full bg-white px-4 text-[14px] font-medium text-graphite active:cursor-grabbing md:h-12 md:px-5 md:text-[17px] ${extra ? "hidden md:inline-flex" : "inline-flex"}`}
          >
            {t(w)}
          </span>
        ))}
        <span aria-hidden data-body="ball" {...hold} style={{ order: 8 }} className="block size-16 cursor-grab touch-pan-y active:cursor-grabbing md:size-[104px]">
          <DotFace className="size-full" />
        </span>
        {balls.map((b) => (
          <span key={b.id} aria-hidden data-new={b.id} {...hold} className="absolute left-0 top-0 z-[2] block size-12 cursor-grab touch-pan-y active:cursor-grabbing md:size-[68px]">
            <motion.span className="block size-full" initial={{ scale: b.from / 68 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }}>
              <DotFace mood="wow" className="size-full" />
            </motion.span>
          </span>
        ))}
      </nav>
      {!calm && (
        <button
          type="button"
          onClick={shake}
          className="absolute right-4 top-4 z-[3] inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-[15px] font-semibold transition duration-300 hover:bg-ink hover:text-white active:scale-95 md:right-6 md:top-6"
        >
          <Shuffle aria-hidden className="size-4" strokeWidth={2.2} />
          {t(S.shake)}
        </button>
      )}
    </div>
  );
});

export default Pit;
