"use client";

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useCallback, useId, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { SERVICES_PAGE as S } from "@/lib/content";
import DotFace from "../play/DotFace";
import { useBrand } from "./brand";

const D = S.demos.map;

/** La foule des marques qui se ressemblent : position (en %) et taille (en % de la largeur). */
const CROWD = [
  [27, 53, 11],
  [38, 46, 9],
  [48, 54, 10],
  [22, 67, 9.5],
  [44, 71, 11.5],
  [31, 78, 9],
];
const CENTER = { x: 35, y: 62 };

const zoneOf = (x: number, y: number) => {
  if (Math.hypot(x - CENTER.x, y - CENTER.y) < 25) return "crowd" as const;
  if (x >= 50) return y < 50 ? ("boldPremium" as const) : ("boldOpen" as const);
  return y < 50 ? ("classicPremium" as const) : ("classicOpen" as const);
};

/** Atelier Stratégie : tant que ta marque reste dans la foule, tout le monde dort. Ailleurs, on la regarde. */
export default function PositionMap() {
  const { t } = useLang();
  const { name } = useBrand();
  const reduce = useReducedMotion();
  const uid = useId();
  const board = useRef<HTMLDivElement>(null);
  const me = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(36);
  const y = useMotionValue(62);
  const left = useTransform(x, (v) => `${v}%`);
  const top = useTransform(y, (v) => `${v}%`);
  const [zone, setZone] = useState<ReturnType<typeof zoneOf>>("crowd");
  const [high, setHigh] = useState(false);
  const dragging = useRef(false);

  const go = (nx: number, ny: number, smooth: boolean) => {
    const cx = Math.max(9, Math.min(91, nx));
    const cy = Math.max(12, Math.min(90, ny));
    if (smooth && !reduce) {
      animate(x, cx, { type: "spring", stiffness: 260, damping: 22 });
      animate(y, cy, { type: "spring", stiffness: 260, damping: 22 });
    } else {
      x.set(cx);
      y.set(cy);
    }
    setZone(zoneOf(cx, cy));
    setHigh(cy < 30);
  };
  const at = (e: React.PointerEvent) => {
    const r = board.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100] as const;
  };
  const eyesOnMe = useCallback(() => {
    const r = me.current?.getBoundingClientRect();
    return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
  }, []);

  const asleep = zone === "crowd";
  const axis = "absolute text-[13px] font-medium text-graphite md:text-[15px]";
  return (
    <div>
      <div
        ref={board}
        className="relative aspect-square cursor-pointer select-none overflow-hidden rounded-[24px] bg-white [background-image:linear-gradient(rgba(10,10,10,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(10,10,10,0.05)_1px,transparent_1px)] [background-size:10%_10%] md:aspect-[7/5.4]"
        onPointerDown={(e) => {
          if (dragging.current) return;
          go(...at(e), true);
        }}
      >
        <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-black/25" />
        <span aria-hidden className="absolute inset-y-0 left-1/2 w-px bg-black/25" />
        <span className={`${axis} left-4 top-1/2 mt-1.5`}>{t(D.left)}</span>
        <span className={`${axis} right-4 top-1/2 mt-1.5`}>{t(D.right)}</span>
        <span className={`${axis} left-1/2 top-3 ml-2.5`}>{t(D.top)}</span>
        <span className={`${axis} bottom-3 left-1/2 ml-2.5`}>{t(D.bottom)}</span>

        {CROWD.map(([cx, cy, s], i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute block aspect-square -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${cx}%`, top: `${cy}%`, width: `${s}%` }}
            initial={false}
            animate={reduce ? undefined : asleep ? { y: 0 } : { y: [0, -16, 0] }}
            transition={{ duration: 0.42, delay: asleep ? 0 : i * 0.05, ease: "easeOut" }}
          >
            <DotFace mood={asleep ? "sleep" : "wow"} color="#bcc6d3" target={eyesOnMe} blink={!asleep} className="size-full" />
          </motion.span>
        ))}

        <motion.button
          ref={me}
          type="button"
          aria-label={t(D.handle)}
          aria-describedby={`${uid}-say`}
          style={{ left, top }}
          whileTap={{ scale: 1.12 }}
          className="absolute z-10 block aspect-square w-[15%] min-w-[52px] -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-full active:cursor-grabbing"
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => dragging.current && go(...at(e), false)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
          onKeyDown={(e) => {
            const step = { ArrowLeft: [-7, 0], ArrowRight: [7, 0], ArrowUp: [0, -7], ArrowDown: [0, 7] }[e.key];
            if (!step) return;
            e.preventDefault();
            go(x.get() + step[0], y.get() + step[1], true);
          }}
        >
          <DotFace mood={asleep ? "calm" : "happy"} className="size-full" />
          <span className={`pointer-events-none absolute left-1/2 ${high ? "top-[calc(100%+8px)]" : "bottom-[calc(100%+8px)]"} -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[13px] font-semibold leading-none text-white md:text-[15px]`}>{name}</span>
        </motion.button>
      </div>
      <div id={`${uid}-say`} aria-live="polite" className="mt-4 min-h-[3.2em] text-[19px] font-semibold leading-snug tracking-[-0.02em] md:text-[23px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={zone} initial={{ opacity: 0, y: reduce ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -8 }} transition={{ duration: 0.2 }}>
            {t(D[zone])}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
