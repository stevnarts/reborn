"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { ChevronRight, Heart } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SERVICES_PAGE as S } from "@/lib/content";
import { BrandMark, useBrand } from "./brand";

const D = S.demos.post;
const COUNT = D.captions.length;
type Pop = { id: number; x: number; y: number };

/** Atelier Contenu : le compte de ta marque. Deux appuis pour aimer, on glisse pour la publication suivante. */
export default function PostDemo() {
  const { t } = useLang();
  const { name, palette: c } = useBrand();
  const reduce = useReducedMotion();
  const [[page, dir], setPage] = useState([0, 1]);
  const [likes, setLikes] = useState([0, 0, 0]);
  const [pops, setPops] = useState<Pop[]>([]);
  const tap = useRef({ t: 0, x: 0, y: 0 });
  const frame = useRef<HTMLDivElement>(null);
  const n = likes[page];

  const go = (d: number) => setPage(([p]) => [(p + d + COUNT) % COUNT, d]);
  const like = (x: number, y: number) => {
    setLikes((v) => v.map((k, i) => (i === page ? k + 1 : k)));
    if (reduce) return;
    const id = Date.now() + Math.random();
    setPops((v) => [...v.slice(-5), { id, x, y }]);
    window.setTimeout(() => setPops((v) => v.filter((p) => p.id !== id)), 1100);
  };
  const press = (e: PointerEvent | MouseEvent | TouchEvent) => {
    const p = "changedTouches" in e ? e.changedTouches[0] : (e as PointerEvent);
    const r = frame.current!.getBoundingClientRect();
    const x = p.clientX - r.left;
    const y = p.clientY - r.top;
    const now = performance.now();
    if (now - tap.current.t < 340 && Math.hypot(x - tap.current.x, y - tap.current.y) < 40) {
      like(x, y);
      tap.current.t = 0;
    } else tap.current = { t: now, x, y };
  };

  return (
    <div className="flex justify-center rounded-[24px] bg-ink px-4 py-8 md:py-12">
      <div className="w-full max-w-[380px] rounded-[26px] bg-white p-3 text-ink">
        <div className="flex items-center gap-3 px-1.5 pb-3 pt-1">
          <span className="grid size-10 shrink-0 place-items-center rounded-full p-[9px] transition-colors duration-500" style={{ background: c.bg }}>
            <BrandMark still main={c.fg} tint={c.accent} className="w-full" />
          </span>
          <span className="truncate text-[16px] font-semibold tracking-[-0.02em]">{name}</span>
        </div>

        <div ref={frame} className="relative aspect-[4/4.6] touch-pan-y overflow-hidden rounded-[18px] bg-mist">
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={page}
              custom={dir}
              variants={{
                enter: (d: number) => ({ x: reduce ? 0 : `${d * 100}%`, opacity: reduce ? 0 : 1 }),
                rest: { x: "0%", opacity: 1 },
                leave: (d: number) => ({ x: reduce ? 0 : `${d * -100}%`, opacity: reduce ? 0 : 1 }),
              }}
              initial="enter"
              animate="rest"
              exit="leave"
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.7}
              onDragEnd={(_, i) => {
                if (i.offset.x < -60 || i.velocity.x < -500) go(1);
                else if (i.offset.x > 60 || i.velocity.x > 500) go(-1);
              }}
              onTap={press}
              tabIndex={-1}
              className="absolute inset-0 cursor-grab select-none overflow-hidden active:cursor-grabbing"
            >
              <Visual page={page} />
            </motion.div>
          </AnimatePresence>
          {/* Cœurs */}
          {pops.map((p) => (
            <span key={p.id} aria-hidden className="pointer-events-none absolute z-10" style={{ left: p.x, top: p.y }}>
              <motion.span className="absolute -ml-12 -mt-12 block" initial={{ scale: 0, rotate: -20 }} animate={{ scale: [0, 1.25, 1, 1, 0.6], rotate: [-20, 8, 0, 0, 0], opacity: [1, 1, 1, 1, 0], y: [0, 0, 0, -16, -70] }} transition={{ duration: 0.95, times: [0, 0.2, 0.34, 0.6, 1] }}>
                <Heart className="size-24 fill-white text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.35)]" />
              </motion.span>
              {[0, 1, 2, 3, 4, 5, 6].map((k) => {
                const a = (k / 7) * Math.PI * 2 + p.id;
                return (
                  <motion.span
                    key={k}
                    className="absolute -ml-1.5 -mt-1.5 size-3 rounded-full bg-azure"
                    initial={{ x: 0, y: 0, scale: 1 }}
                    animate={{ x: Math.cos(a) * 92, y: Math.sin(a) * 92, scale: 0 }}
                    transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
                  />
                );
              })}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-3">
          <button
            type="button"
            aria-label={t(D.like)}
            onClick={() => {
              const r = frame.current!.getBoundingClientRect();
              like(r.width / 2, r.height / 2);
            }}
            className="grid size-11 place-items-center rounded-full transition duration-200 hover:bg-mist active:scale-75"
          >
            <Heart aria-hidden className={`size-[26px] transition-colors duration-200 ${n ? "fill-azure text-azure" : "text-ink"}`} strokeWidth={2} />
          </button>
          <span aria-live="polite" className="text-[15px] font-semibold">
            {n ? t(D.likes).replace("{n}", String(n)) : t(D.zero)}
          </span>
          <button type="button" aria-label={t(D.next)} onClick={() => go(1)} className="ml-auto grid size-11 shrink-0 place-items-center rounded-full bg-mist transition duration-200 hover:bg-ink hover:text-white active:scale-90">
            <ChevronRight aria-hidden className="size-5" strokeWidth={2.4} />
          </button>
        </div>
        <p className="px-2 pb-2 pt-1 text-[15px] leading-snug">
          <strong className="font-semibold">{name}</strong> {t(D.captions[page])}
        </p>
      </div>
    </div>
  );
}

function Visual({ page }: { page: number }) {
  const { t } = useLang();
  const { name, palette: c } = useBrand();
  if (page === 0)
    return (
      <span className="grid h-full w-full place-items-center transition-colors duration-500" style={{ background: c.bg }}>
        <BrandMark main={c.fg} tint={c.accent} className="w-[62%]" />
      </span>
    );
  if (page === 1)
    return (
      <span className="flex h-full w-full flex-col justify-between p-[8%] transition-colors duration-500" style={{ background: c.accent, color: c.bg }}>
        <BrandMark still main={c.bg} tint={c.fg === c.accent ? c.bg : c.fg} className="w-[22%]" />
        <span className="text-[clamp(34px,10vw,50px)] font-extrabold leading-[0.96] tracking-[-0.06em] [overflow-wrap:anywhere]">{t(D.hello).replace("{name}", name)}</span>
      </span>
    );
  return (
    <span className="relative block h-full w-full transition-colors duration-500" style={{ background: c.bg }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/projets/racing-club-chambery/abdoulaye.jpg"
        alt=""
        draggable={false}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-[50%_24%] mix-blend-multiply [filter:grayscale(1)_contrast(1.4)_brightness(1.5)]"
      />
      <span className="absolute inset-x-[7%] bottom-[6%] text-[clamp(30px,9vw,44px)] font-extrabold leading-[0.95] tracking-[-0.06em]" style={{ color: c.bg === "#f4e9e1" ? c.accent : c.fg }}>
        {t(D.soon)}
      </span>
    </span>
  );
}
