"use client";

import { AnimatePresence, motion } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useLang } from "@/lib/i18n";
import { SERVICES_PAGE as S } from "@/lib/content";
import { useCalm } from "../motion";

/** Couleurs proposées par le générateur : celles de Reborn, puis celles de projets du site. */
export const PALETTES = [
  { bg: "#0096ff", fg: "#ffffff", accent: "#0a0a0a" },
  { bg: "#ea4993", fg: "#ffffff", accent: "#231f20" },
  { bg: "#0f2a1b", fg: "#ece3d5", accent: "#c99a5b" },
  { bg: "#0b1b3a", fg: "#f2f4f8", accent: "#7cf2c4" },
  { bg: "#f4e9e1", fg: "#3a2a22", accent: "#d98e6a" },
  { bg: "#ff5a1f", fg: "#111111", accent: "#ffffff" },
];
export type Palette = (typeof PALETTES)[number];

/** Un symbole = quatre cases, chacune avec une forme, un quart de tour et une couleur. */
export type Mark = { shape: number; turn: number; tint: boolean }[];
const SHAPES = [
  "M50 0A50 50 0 1 1 50 100A50 50 0 1 1 50 0Z",
  "M0 0H100A100 100 0 0 1 0 100Z",
  "M0 0H50A50 50 0 0 1 100 50V100H50A50 50 0 0 1 0 50Z",
  "M0 0H100V50A50 50 0 0 1 0 50Z",
  "M0 0H100V100H0Z",
  "M0 0A100 100 0 0 1 100 100H0Z",
];
const FIRST: Mark = [
  { shape: 1, turn: 2, tint: false },
  { shape: 0, turn: 0, tint: true },
  { shape: 2, turn: 0, tint: false },
  { shape: 1, turn: 0, tint: false },
];

const KEY = "rb-brand";
export const MAX_NAME = 16;

type Brand = {
  /** Nom saisi (vide tant que le visiteur n'a rien écrit) */
  typed: string;
  /** Nom affiché dans les ateliers */
  name: string;
  setName: (n: string) => void;
  palette: Palette;
  mark: Mark;
  shuffle: () => void;
};
const Ctx = createContext<Brand | null>(null);
export const useBrand = () => useContext(Ctx)!;

/** Marque inventée par le visiteur : son nom, ses couleurs et son symbole suivent tous les ateliers de la page. */
export function BrandProvider({ children }: { children: React.ReactNode }) {
  const { t } = useLang();
  const [typed, setTyped] = useState("");
  const [color, setColor] = useState(0);
  const [mark, setMark] = useState<Mark>(FIRST);

  useEffect(() => {
    try {
      setTyped((sessionStorage.getItem(KEY) ?? "").slice(0, MAX_NAME));
    } catch {}
  }, []);

  const setName = useCallback((n: string) => {
    const v = n.slice(0, MAX_NAME);
    setTyped(v);
    // Le formulaire de contact reprend ce nom dans le champ entreprise
    try {
      if (v.trim()) sessionStorage.setItem(KEY, v.trim());
      else sessionStorage.removeItem(KEY);
    } catch {}
  }, []);

  const shuffle = useCallback(() => {
    setColor((c) => (c + 1 + Math.floor(Math.random() * (PALETTES.length - 1))) % PALETTES.length);
    setMark((old) => {
      const tinted = Math.floor(Math.random() * 4);
      return old.map((m, i) => ({
        shape: (m.shape + 1 + Math.floor(Math.random() * (SHAPES.length - 1))) % SHAPES.length,
        turn: Math.floor(Math.random() * 4),
        tint: i === tinted,
      }));
    });
  }, []);

  const value = useMemo(
    () => ({ typed, name: typed.trim() || t(S.brandDefault), setName, palette: PALETTES[color], mark, shuffle }),
    [typed, t, setName, color, mark, shuffle],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** Même couleur en contour : deux formes voisines se touchent sans filet entre elles. */
const paint = (color: string) => ({ fill: color, stroke: color, transition: "fill 0.4s, stroke 0.4s" });

/** Symbole de la marque. `still` pour les petites tailles, sans animation. */
export function BrandMark({ className = "", main, tint, still = false }: { className?: string; main: string; tint: string; still?: boolean }) {
  const { mark } = useBrand();
  const reduce = useCalm();
  return (
    <svg viewBox="-2 -2 204 204" aria-hidden className={`overflow-visible ${className}`}>
      {mark.map((m, i) => (
        <g key={i} transform={`translate(${(i % 2) * 100} ${Math.floor(i / 2) * 100})`}>
          {still || reduce ? (
            <path d={SHAPES[m.shape]} transform={`rotate(${m.turn * 90} 50 50)`} strokeWidth="0.9" style={paint(m.tint ? tint : main)} />
          ) : (
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.path
                key={`${m.shape}-${m.turn}`}
                d={SHAPES[m.shape]}
                initial={{ scale: 0, rotate: m.turn * 90 - 120 }}
                animate={{ scale: 1, rotate: m.turn * 90 }}
                exit={{ scale: 0, transition: { duration: 0.14 } }}
                transition={{ type: "spring", stiffness: 260, damping: 19, delay: i * 0.05 }}
                strokeWidth="0.9"
                style={paint(m.tint ? tint : main)}
              />
            </AnimatePresence>
          )}
        </g>
      ))}
    </svg>
  );
}

/** Champ qui donne un nom à la marque, écrit comme un logo : le point se colle à la dernière lettre. */
export function BrandName() {
  const { t } = useLang();
  const { typed, setName } = useBrand();
  return (
    <label className="group relative block w-full cursor-text">
      <span className="text-[15px] font-medium text-graphite">{t(S.brandLabel)}</span>
      <span className="mt-1 flex items-baseline overflow-hidden border-b-[3px] border-ink pb-1 text-[clamp(38px,8.6vw,124px)] font-extrabold leading-[1.15] tracking-[-0.055em] transition-colors duration-300 group-focus-within:border-azure">
        <span className="relative min-w-[0.3em]">
          <span aria-hidden className="invisible whitespace-pre pr-[0.06em]">
            {typed || t(S.brandDefault)}
          </span>
          <input
            type="text"
            value={typed}
            maxLength={MAX_NAME}
            onChange={(e) => setName(e.target.value)}
            placeholder={t(S.brandDefault)}
            autoComplete="off"
            autoCapitalize="words"
            spellCheck={false}
            enterKeyHint="done"
            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
            className="absolute inset-0 w-[calc(100%+0.3em)] bg-transparent placeholder:text-black/25 focus-visible:!outline-none"
          />
        </span>
        <span aria-hidden className="mb-[0.02em] ml-[0.02em] inline-block size-[0.2em] shrink-0 rounded-full bg-azure" />
      </span>
    </label>
  );
}
