"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, type MotionValue } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { AGENCY } from "@/lib/content";
import { useCalm } from "../motion";

type Line = { x: MotionValue<number>; y: MotionValue<number>; r: MotionValue<number>; el: HTMLElement | null };
type Who = "you" | "reborn";

/** Désordre de départ, en part de la largeur et de la hauteur de la planche (et en degrés). */
const MESS = [
  { x: 0.16, y: 0.07, r: -8 },
  { x: -0.2, y: -0.05, r: 9 },
  { x: 0.1, y: 0.06, r: -5 },
];

/** Styles qui tournent à chaque appui sur une phrase. */
const LOOKS = ["text-white", "text-transparent [-webkit-text-stroke:0.022em_#fff]", "text-azure", "bg-azure text-ink"];

const EASE = [0.65, 0, 0.35, 1] as const;
const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms));

/**
 * Planche de travail partagée : trois phrases à déplacer, et le curseur « Reborn »
 * qui revient les remettre en place. Au doigt, on les déplace de côté pour laisser la page défiler.
 */
export default function MottoBoard() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const calm = useCalm();
  const board = useRef<HTMLDivElement>(null);
  const seen = useInView(board, { once: true, amount: 0.45 });
  const lines = useRef<Line[]>([]);
  const [looks, setLooks] = useState([0, 0, 0]);
  const [frame, setFrame] = useState<{ i: number; by: Who } | null>(null);
  const [touch, setTouch] = useState(false);
  const [mine, setMine] = useState(false);

  // Curseur du visiteur et curseur Reborn
  const ux = useMotionValue(-200);
  const uy = useMotionValue(-200);
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const press = useMotionValue(1);
  const [helper, setHelper] = useState(false);

  const queue = useRef<number[]>([]);
  const working = useRef<number | null>(null);
  const running = useRef(false);
  const alive = useRef(true);
  const moves = useRef<{ stop: () => void }[]>([]);

  useEffect(() => {
    alive.current = true;
    setTouch(window.matchMedia("(hover: none)").matches);
    return () => {
      alive.current = false;
      moves.current.forEach((m) => m.stop());
    };
  }, []);

  /** Position (dans la planche) où le curseur attrape une phrase */
  const grip = (i: number) => {
    const b = board.current!.getBoundingClientRect();
    const l = lines.current[i];
    const r = l.el!.getBoundingClientRect();
    const left = r.left - b.left;
    // L'étiquette « Reborn » tient dans la planche, avant comme après le rangement
    const along = Math.min(r.width * 0.72, b.width - 124 - Math.max(left, left - l.x.get()));
    return { x: left + along, y: r.top - b.top + r.height * 0.62 };
  };
  const rest = () => {
    const b = board.current!;
    // Sur mobile, au-dessus de la consigne et sans que l'étiquette sorte de l'écran
    return b.clientWidth < 640 ? { x: b.clientWidth - 124, y: b.clientHeight * 0.75 } : { x: b.clientWidth * 0.84, y: b.clientHeight * 0.86 };
  };
  const glide = async (to: { x: number; y: number }, duration: number) => {
    const a = animate(cx, to.x, { duration, ease: EASE });
    const b = animate(cy, to.y, { duration, ease: [0.45, 0, 0.2, 1] });
    moves.current.push(a, b);
    await Promise.all([a, b]);
  };

  /** Le curseur Reborn traite la file : il va chercher chaque phrase et la remet d'aplomb. */
  const work = useCallback(async () => {
    if (running.current || !board.current) return;
    running.current = true;
    moves.current = [];
    while (queue.current.length && alive.current) {
      const i = queue.current.shift()!;
      const l = lines.current[i];
      if (!l?.el || Math.abs(l.x.get()) + Math.abs(l.y.get()) + Math.abs(l.r.get()) < 2) continue;
      await glide(grip(i), 0.62);
      if (!alive.current) return;
      if (queue.current.includes(i)) continue;
      working.current = i;
      setFrame({ i, by: "reborn" });
      animate(press, 0.82, { duration: 0.12 });
      await wait(130);
      const from = { x: l.x.get(), y: l.y.get(), r: l.r.get(), cx: cx.get(), cy: cy.get() };
      const move = animate(0, 1, {
        duration: 0.75,
        ease: [0.5, 0, 0.1, 1],
        onUpdate: (k) => {
          if (working.current !== i) return;
          l.x.set(from.x * (1 - k));
          l.y.set(from.y * (1 - k));
          l.r.set(from.r * (1 - k));
          cx.set(from.cx - from.x * k);
          cy.set(from.cy - from.y * k);
        },
      });
      moves.current.push(move);
      await move;
      animate(press, 1, { duration: 0.15 });
      working.current = null;
      await wait(160);
      setFrame((f) => (f?.by === "reborn" ? null : f));
    }
    running.current = false;
    if (alive.current && board.current) glide(rest(), 0.9);
  }, [cx, cy, press]);

  // Première apparition : tout est de travers, Reborn range
  useEffect(() => {
    if (!seen || reduce || !board.current) return;
    const b = board.current;
    cx.set(b.clientWidth + 60);
    cy.set(b.clientHeight * 0.7);
    setHelper(true);
    const id = window.setTimeout(() => {
      queue.current = [0, 1, 2];
      work();
    }, 700);
    return () => window.clearTimeout(id);
  }, [seen, reduce, work, cx, cy]);

  const seize = (i: number) => {
    if (working.current === i) {
      working.current = null;
      moves.current.forEach((m) => m.stop());
      animate(press, 1, { duration: 0.1 });
    }
    queue.current = queue.current.filter((q) => q !== i);
    setFrame({ i, by: "you" });
  };
  const drop = (i: number) => {
    window.setTimeout(() => {
      if (!alive.current || queue.current.includes(i)) return;
      queue.current.push(i);
      work();
    }, 900);
  };

  return (
    <section data-theme="dark" className="relative overflow-hidden bg-ink text-white [background-image:radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1.4px)] [background-position:center] [background-size:34px_34px]" aria-labelledby="devise">
      <h2 id="devise" className="sr-only">
        {t(AGENCY.mottoTitle)}
      </h2>
      <div
        ref={board}
        data-cursor={calm ? undefined : "none"}
        className="relative mx-auto flex min-h-[560px] max-w-[1440px] flex-col justify-center gap-[2vw] overflow-hidden px-5 py-28 md:min-h-[min(100svh,860px)] md:px-14"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || reduce) return;
          const b = board.current!.getBoundingClientRect();
          ux.set(e.clientX - b.left);
          uy.set(e.clientY - b.top);
          setMine(true);
        }}
        onPointerLeave={() => setMine(false)}
      >
        {AGENCY.motto.map((m, i) => (
          <Phrase
            key={i}
            text={t(m)}
            className={["self-start md:ml-[3%]", "self-end md:mr-[12%]", "self-start md:ml-[8%]"][i]}
            look={LOOKS[looks[i]]}
            messy={reduce ? undefined : MESS[i]}
            tidy={!!seen}
            board={board}
            axis={touch ? "x" : true}
            framed={frame?.i === i ? frame.by : null}
            register={(l) => {
              lines.current[i] = l;
            }}
            onHover={(on) => setFrame((f) => (on ? { i, by: "you" } : f?.by === "you" ? null : f))}
            onSeize={() => seize(i)}
            onDrop={() => drop(i)}
            onTap={() => setLooks((v) => v.map((n, k) => (k === i ? (n + 1) % LOOKS.length : n)))}
          />
        ))}

        <p className="absolute inset-x-5 bottom-8 text-[15px] text-white/65 md:inset-x-14 md:bottom-10">{t(AGENCY.mottoHint)}</p>

        {!calm && (
          <>
            <Pointer x={cx} y={cy} scale={press} name="Reborn" show={helper} tone="reborn" />
            <Pointer x={ux} y={uy} name={t(AGENCY.mottoYou)} show={mine} tone="you" />
          </>
        )}
      </div>
    </section>
  );
}

function Phrase({
  text,
  className,
  look,
  messy,
  tidy,
  board,
  axis,
  framed,
  register,
  onHover,
  onSeize,
  onDrop,
  onTap,
}: {
  text: string;
  className: string;
  look: string;
  messy?: { x: number; y: number; r: number };
  tidy: boolean;
  board: React.RefObject<HTMLDivElement | null>;
  axis: true | "x";
  framed: Who | null;
  register: (l: Line) => void;
  onHover: (on: boolean) => void;
  onSeize: () => void;
  onDrop: () => void;
  onTap: () => void;
}) {
  const el = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const r = useMotionValue(0);

  useEffect(() => {
    register({ x, y, r, el: el.current });
  });

  // Mise en désordre avant l'arrivée à l'écran
  useEffect(() => {
    const b = board.current;
    if (!messy || tidy || !b) return;
    x.set(messy.x * b.clientWidth);
    y.set(messy.y * b.clientHeight);
    r.set(messy.r);
  }, [messy, tidy, board, x, y, r]);

  return (
    <motion.span
      ref={el}
      drag={axis}
      dragConstraints={board}
      dragElastic={0.12}
      dragMomentum={false}
      style={{ x, y, rotate: r }}
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onHover(false)}
      onPointerDown={onSeize}
      onDragStart={() => animate(r, (Math.random() - 0.5) * 16, { type: "spring", stiffness: 200, damping: 14 })}
      onDragEnd={onDrop}
      onTap={onTap}
      role="button"
      whileDrag={{ zIndex: 5 }}
      className={`relative block select-none whitespace-nowrap ${className}`}
    >
      <span className={`block rounded-[0.12em] px-[0.12em] text-[clamp(40px,11.4vw,150px)] font-extrabold leading-[1.18] tracking-[-0.055em] transition-[background-color,color] duration-300 ${look}`}>{text}</span>
      {framed && <Frame by={framed} />}
    </motion.span>
  );
}

/** Cadre de sélection, comme dans un logiciel de création. */
function Frame({ by }: { by: Who }) {
  const tone = by === "you" ? "border-white" : "border-azure";
  return (
    <span aria-hidden className={`pointer-events-none absolute inset-0 border-2 ${tone}`}>
      {["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-bottom-[5px] -left-[5px]", "-bottom-[5px] -right-[5px]"].map((c) => (
        <span key={c} className={`absolute size-2.5 border-2 bg-ink ${tone} ${c}`} />
      ))}
    </span>
  );
}

function Pointer({ x, y, scale, name, show, tone }: { x: MotionValue<number>; y: MotionValue<number>; scale?: MotionValue<number>; name: string; show: boolean; tone: Who }) {
  const color = tone === "you" ? "#ffffff" : "#0096ff";
  return (
    <motion.span aria-hidden className="pointer-events-none absolute left-0 top-0 z-10" style={{ x, y }} animate={{ opacity: show ? 1 : 0 }} transition={{ duration: 0.15 }}>
      <motion.span className="block origin-top-left" style={{ scale }}>
        <svg width="26" height="28" viewBox="0 0 26 28" className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
          <path d="M2 2 L22 11.5 L13 14.5 L9 24 Z" fill={color} stroke="#0a0a0a" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <span className="absolute left-[18px] top-[22px] whitespace-nowrap rounded-full px-3 py-1 text-[14px] font-semibold text-ink" style={{ background: color }}>
          {name}
        </span>
      </motion.span>
    </motion.span>
  );
}
