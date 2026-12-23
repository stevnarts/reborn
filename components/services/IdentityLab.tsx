"use client";

import { motion, useAnimate, useReducedMotion } from "motion/react";
import { Shuffle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SERVICES_PAGE as S } from "@/lib/content";
import { BrandMark, useBrand } from "./brand";

const D = S.demos.identity;

/** Atelier Identité : un symbole, des couleurs, et trois supports qui changent d'un coup. */
export default function IdentityLab() {
  const { t } = useLang();
  const { name, palette: c, shuffle } = useBrand();
  const reduce = useReducedMotion();
  const [scope, run] = useAnimate<HTMLDivElement>();

  const mix = () => {
    shuffle();
    if (reduce) return;
    [...scope.current.children].forEach((el, i) => {
      const dir = i % 2 ? 1 : -1;
      run(el, { rotate: [0, dir * 5, dir * -2, 0], y: [0, -18, 0, 0], scale: [1, 1.03, 0.99, 1] }, { duration: 0.6, delay: i * 0.05, ease: "easeOut" });
    });
  };
  const fade = { transition: "background-color 0.45s, color 0.45s" };
  // Un nom long rétrécit pour tenir sur une ligne, comme sur une vraie affiche
  const fit = (max: string) => ({ fontSize: `min(${max}, ${Math.round(1650 / Math.max(5, name.length)) / 10}cqw)` });
  return (
    <div className="group">
      {/* Toute la planche se mélange au clic ; au clavier, le bouton fait la même chose */}
      <div ref={scope} onClick={mix} role="img" aria-label={t(D.label).replace("{name}", name)} className="grid cursor-pointer grid-cols-[1.35fr_1fr] grid-rows-[1fr_auto] gap-3 md:gap-4">
        {/* Affiche */}
        <div className="relative row-span-2 flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[20px] p-[7%] md:rounded-[24px]" style={{ background: c.bg, color: c.fg, ...fade }}>
          <BrandMark main={c.fg} tint={c.accent} className="w-[78%]" />
          <span className="@container block w-full">
            <span className="block truncate pb-[0.1em] font-extrabold leading-[1.05] tracking-[-0.055em]" style={fit("14cqw")}>
              {name}
            </span>
            <span className="mt-1 block text-[13px] font-medium md:text-[16px]">{t(D.poster)}</span>
          </span>
        </div>
        {/* Icône d'application */}
        <div className="grid place-items-center rounded-[20px] bg-white p-[14%] md:rounded-[24px]">
          <span className="grid aspect-square w-full max-w-[150px] place-items-center rounded-[24%] p-[19%]" style={{ background: c.accent, ...fade }}>
            <BrandMark main={c.bg === c.accent ? c.fg : c.bg} tint={c.fg} className="w-full" />
          </span>
        </div>
        {/* Carte de visite */}
        <div className="flex aspect-[1.55] flex-col justify-between rounded-[14px] bg-white p-[9%] md:rounded-[18px]">
          <BrandMark main={c.bg === "#f4e9e1" ? c.accent : c.bg} tint={c.accent === "#ffffff" ? c.fg : c.accent} className="w-[24%]" />
          <span className="@container block min-w-0">
            <span className="block truncate font-bold leading-tight tracking-[-0.03em] text-ink" style={fit("clamp(14px, 13cqw, 19px)")}>
              {name}
            </span>
            <span className="block text-[11.5px] text-muted md:text-[13.5px]">{t(D.role)}</span>
          </span>
        </div>
      </div>
      <motion.button
        type="button"
        onClick={mix}
        whileTap={{ scale: 0.95 }}
        className="mt-4 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[16px] font-semibold text-white transition-colors duration-300 group-hover:bg-azure group-hover:text-ink"
      >
        <Shuffle aria-hidden className="size-[18px] transition-transform duration-500 group-hover:rotate-180" strokeWidth={2.2} />
        {t(D.shuffle)}
      </motion.button>
    </div>
  );
}
