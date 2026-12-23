"use client";

import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SERVICES_PAGE as S } from "@/lib/content";
import DotFace from "../play/DotFace";
import { BrandMark, useBrand } from "./brand";

const D = S.demos.browser;
/** Taille de la maquette aux deux extrêmes : téléphone, puis ordinateur. Elle est réduite pour tenir dans la scène. */
const PHONE = { w: 250, h: 500, real: 390 };
const DESK = { w: 600, h: 430, real: 1440 };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** Atelier Digital : un vrai mini-site qu'on élargit ou resserre à la main. Sa mise en page suit (container queries). */
export default function BrowserDemo() {
  const { t } = useLang();
  const { name, palette: c } = useBrand();
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const grab = useRef<number | null>(null);
  const [room, setRoom] = useState(553);
  const small = Math.min(PHONE.w, room * 0.56);

  // k = 0 sur téléphone, 1 sur ordinateur ; tout le reste s'en déduit
  const k = useMotionValue(0.94);
  const [real, setReal] = useState(Math.round(mix(PHONE.real, DESK.real, 0.94)));
  const width = useTransform(k, (v) => mix(small, room, v));
  // Tant que la place n'est pas mesurée, la maquette ne dépasse jamais de la scène
  const edge = useTransform(width, (v) => `min(${v}px, calc(100% - 30px))`);
  const inner = useTransform(k, (v) => mix(PHONE.w, DESK.w, v));
  const innerH = useTransform(k, (v) => mix(PHONE.h, DESK.h, v));
  const scale = useTransform(k, (v) => mix(small, room, v) / mix(PHONE.w, DESK.w, v));
  const frameH = useTransform(k, (v) => (mix(PHONE.h, DESK.h, v) * mix(small, room, v)) / mix(PHONE.w, DESK.w, v));

  useEffect(() => {
    const el = stage.current!;
    const ro = new ResizeObserver(() => setRoom(el.clientWidth - 30));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // Les transformations dépendent aussi de la place disponible : on les recalcule quand elle change
  useEffect(() => {
    const v = k.get();
    k.set(v + 0.0001);
    k.set(v);
  }, [k, room]);
  useMotionValueEvent(k, "change", (v) => setReal(Math.round(mix(PHONE.real, DESK.real, v))));

  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  const to = (v: number) => (reduce ? k.set(clamp(v)) : animate(k, clamp(v), { type: "spring", stiffness: 260, damping: 24 }));
  const device = real >= 1100 ? D.desktop : real >= 700 ? D.tablet : D.phone;

  return (
    <div className="@container">
      <p className="mb-3 flex items-baseline gap-2 text-[17px] font-semibold tabular-nums md:text-[19px]">
        {t(device)}
        <span className="text-[15px] font-medium text-muted">{real} px</span>
      </p>
      {/* Hauteur du téléphone, calculée en CSS pour que la page ne bouge pas au chargement */}
      <div ref={stage} className="relative h-[min(500px,calc((100cqw-30px)*1.12))]">
        <motion.div style={{ width: edge, height: frameH, y: "-50%" }} className="absolute left-0 top-1/2 overflow-hidden rounded-[14px] bg-white ring-1 ring-black/10 md:rounded-[22px]">
          <motion.div style={{ width: inner, height: innerH, scale }} className="@container flex origin-top-left flex-col">
            {/* Barre du navigateur */}
            <div className="flex h-10 shrink-0 items-center gap-1.5 border-b border-black/[0.08] px-4">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-2.5 rounded-full bg-black/15" />
              ))}
              <span className="mx-auto max-w-[55%] truncate rounded-full bg-mist px-4 py-1 text-[12px] text-graphite">{name}</span>
            </div>
            {/* Le site de la marque */}
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden transition-colors duration-500" style={{ background: c.bg, color: c.fg }}>
              <div className="flex h-14 shrink-0 items-center justify-between gap-3 px-5 @[486px]:px-7">
                <span className="flex min-w-0 items-center gap-2.5">
                  <BrandMark still main={c.fg} tint={c.accent} className="w-6 shrink-0" />
                  <span className="truncate text-[16px] font-bold tracking-[-0.03em]">{name}</span>
                </span>
                <span className="hidden gap-5 text-[14px] font-medium @[486px]:flex">
                  {D.menu.map((m) => (
                    <span key={m.fr}>{t(m)}</span>
                  ))}
                </span>
                <Menu aria-hidden className="size-5 shrink-0 @[486px]:hidden" strokeWidth={2} />
              </div>
              <div className="flex min-h-0 flex-1 flex-col gap-5 px-5 pb-5 @[486px]:flex-row @[486px]:items-stretch @[486px]:px-7 @[486px]:pb-7">
                <div className="flex flex-col items-start justify-center @[486px]:w-[54%]">
                  <p className="text-[30px] font-extrabold leading-[0.98] tracking-[-0.055em] [overflow-wrap:anywhere] @[353px]:text-[38px] @[486px]:text-[min(8.4cqw,56px)]">{t(D.title).replace("{name}", name)}</p>
                  <span className="mt-4 rounded-full px-4 py-2.5 text-[14px] font-semibold @[486px]:mt-6 @[486px]:px-5" style={{ background: c.accent, color: c.bg }}>
                    {t(D.button)}
                  </span>
                </div>
                <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 @[353px]:grid-cols-2 @[486px]:grid-cols-1">
                  <div className="min-h-0 overflow-hidden rounded-[16px] p-5" style={{ background: c.fg }}>
                    <Fit>
                      <BrandMark main={c.bg} tint={c.accent === c.fg ? c.bg : c.accent} className="w-[min(100cqw,100cqh,200px)]" />
                    </Fit>
                  </div>
                  <div className="hidden min-h-0 overflow-hidden rounded-[16px] p-5 @[353px]:block @[486px]:hidden" style={{ background: c.accent }}>
                    <Fit>
                      <BrandMark still main={c.bg} tint={c.fg === c.accent ? c.bg : c.fg} className="w-[min(100cqw,100cqh,200px)]" />
                    </Fit>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
        {/* Poignée */}
        <motion.div
          role="slider"
          tabIndex={0}
          aria-label={t(D.handle)}
          aria-valuemin={PHONE.real}
          aria-valuemax={DESK.real}
          aria-valuenow={real}
          aria-valuetext={`${t(device)}, ${real} pixels`}
          data-cursor="none"
          style={{ left: edge }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="absolute top-1/2 z-10 -ml-7 -mt-7 size-14 !cursor-ew-resize touch-pan-y rounded-full [&_*]:!cursor-ew-resize"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            k.stop();
            grab.current = e.clientX - width.get();
          }}
          onPointerMove={(e) => grab.current !== null && k.set(clamp((e.clientX - grab.current - small) / (room - small)))}
          onPointerUp={() => (grab.current = null)}
          onPointerCancel={() => (grab.current = null)}
          onKeyDown={(e) => {
            const d = { ArrowRight: 0.12, ArrowUp: 0.12, ArrowLeft: -0.12, ArrowDown: -0.12 }[e.key];
            if (!d) return;
            e.preventDefault();
            to(k.get() + d);
          }}
        >
          <DotFace mood="focus" className="size-full drop-shadow-[0_6px_14px_rgba(0,90,170,0.35)]" />
        </motion.div>
      </div>
    </div>
  );
}

/** Donne au symbole les dimensions exactes de son cadre, pour qu'il y tienne en largeur comme en hauteur. */
function Fit({ children }: { children: React.ReactNode }) {
  return <div className="grid h-full w-full place-items-center [container-type:size]">{children}</div>;
}
