"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Check, Play } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SERVICES_PAGE as S } from "@/lib/content";
import DotFace from "../play/DotFace";
import { useBrand } from "./brand";

const D = S.demos.naming;
const REELS = [
  ["Lu", "No", "Vel", "Or", "Kal", "Mi", "So", "Ar", "Bel", "Zé", "Ha", "Ely"],
  ["mi", "va", "lo", "ri", "no", "ta", "ve", "ra", "li", "do"],
  ["a", "o", "ia", "ence", "el", "ys", "um", "é", "an", "ette"],
];
const draw = (list: string[], not?: string) => {
  const pool = list.filter((v) => v !== not);
  return pool[Math.floor(Math.random() * pool.length)];
};
const PULL = 104;

/** Atelier Naming : une machine à syllabes. On tire la boule, les rouleaux tournent, un nom sort. */
export default function NameMachine() {
  const { t } = useLang();
  const { typed, setName } = useBrand();
  const reduce = useReducedMotion();
  const [strips, setStrips] = useState([["Lu"], ["mi"], ["o"]]);
  const [busy, setBusy] = useState(false);
  const turns = [useMotionValue(0), useMotionValue(0), useMotionValue(0)];
  const lever = useMotionValue(0);
  const rod = useTransform(lever, (v) => PULL + 26 - v);
  const pulled = useRef(false);

  const word = strips.map((s) => s[s.length - 1]).join("");
  const kept = !busy && typed === word;

  const spin = async () => {
    if (busy) return;
    setBusy(true);
    const next = strips.map((s, i) => draw(REELS[i], s[s.length - 1]));
    if (reduce) {
      setStrips(next.map((n) => [n]));
      setBusy(false);
      return;
    }
    setStrips((old) => old.map((s, i) => [s[s.length - 1], ...Array.from({ length: 9 + i * 5 }, () => draw(REELS[i])), next[i]]));
    turns.forEach((m) => m.set(0));
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    await Promise.all(turns.map((m, i) => animate(m, 1, { duration: 0.95 + i * 0.42, ease: [0.2, 0.75, 0.2, 1.02] })));
    setStrips(next.map((n) => [n]));
    turns.forEach((m) => m.set(0));
    setBusy(false);
  };
  const tug = async () => {
    if (busy) return;
    if (!reduce) await animate(lever, PULL, { duration: 0.22, ease: "easeIn" });
    spin();
    animate(lever, 0, { type: "spring", stiffness: 300, damping: 14 });
  };

  return (
    <div>
      <div className="flex items-stretch gap-3 md:gap-5">
        <div className="flex min-w-0 flex-1 items-center rounded-[24px] bg-ink p-3 md:p-5">
          <div aria-hidden className="grid w-full grid-cols-3 gap-2 md:gap-3">
            {strips.map((s, i) => (
              <Reel key={i} strip={s} turn={turns[i]} align={["text-right", "text-center", "text-left"][i]} />
            ))}
          </div>
        </div>
        {/* Levier : la boule, c'est le point */}
        <div aria-hidden className="relative w-14 shrink-0 md:w-[72px]" style={{ height: PULL + 104 }}>
          <span className="absolute bottom-0 left-1/2 h-11 w-10 -translate-x-1/2 rounded-[14px] bg-ink md:w-12" />
          <motion.span className="absolute bottom-7 left-1/2 w-2 -translate-x-1/2 rounded-full bg-graphite" style={{ height: rod }} />
          <motion.span
            drag={busy ? false : "y"}
            dragConstraints={{ top: 0, bottom: PULL }}
            dragElastic={0}
            dragMomentum={false}
            style={{ y: lever }}
            onDragStart={() => (pulled.current = false)}
            onDrag={() => {
              if (pulled.current || lever.get() < PULL * 0.72) return;
              pulled.current = true;
              spin();
            }}
            onDragEnd={() => animate(lever, 0, { type: "spring", stiffness: 300, damping: 14 })}
            onTap={tug}
            tabIndex={-1}
            whileHover={{ scale: 1.06 }}
            className="absolute left-0 top-0 z-10 block size-14 cursor-grab active:cursor-grabbing md:size-[72px]"
          >
            <DotFace mood={busy ? "wow" : "calm"} className="size-full" />
          </motion.span>
        </div>
      </div>
      <p role="status" className="sr-only">
        {busy ? "" : t(D.result).replace("{name}", word)}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={tug}
          disabled={busy}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[16px] font-semibold text-white transition duration-300 hover:bg-azure hover:text-ink active:scale-95 disabled:opacity-60"
        >
          <Play aria-hidden className="size-4" strokeWidth={2.4} />
          {t(D.pull)}
        </button>
        <button
          type="button"
          onClick={() => setName(word)}
          disabled={busy || kept}
          className={`inline-flex h-12 items-center gap-2 rounded-full px-6 text-[16px] font-semibold transition duration-300 active:scale-95 ${kept ? "bg-azure text-ink" : "bg-white hover:bg-[#e6eaf0] disabled:opacity-50"}`}
        >
          {kept && <Check aria-hidden className="size-[18px]" strokeWidth={2.6} />}
          {t(kept ? D.kept : D.keep)}
        </button>
      </div>
      <p className="mt-4 text-[15px] text-graphite">{t(D.note)}</p>
    </div>
  );
}

function Reel({ strip, turn, align }: { strip: string[]; turn: ReturnType<typeof useMotionValue<number>>; align: string }) {
  const y = useTransform(turn, (v) => `${(-v * (strip.length - 1) * 100) / strip.length}%`);
  return (
    <div className="h-[150px] overflow-hidden rounded-[16px] bg-white [mask-image:linear-gradient(transparent_0,#000_16%,#000_84%,transparent)] md:h-[168px]">
      <motion.div style={{ y }}>
        {strip.map((s, i) => (
          <div key={i} className={`flex h-[150px] items-center justify-center px-1 text-[clamp(26px,5.6vw,64px)] font-extrabold tracking-[-0.055em] md:h-[168px] ${align}`}>
            {s}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
