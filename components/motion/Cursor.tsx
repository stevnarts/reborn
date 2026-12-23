"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

type Mode = null | "link" | "view" | "drag" | "reveal" | "none";

const LABELS = {
  view: { fr: "Voir", en: "View" },
  drag: { fr: "Glisser", en: "Drag" },
};

/**
 * Curseur personnalisé (souris uniquement) : un anneau qui suit la flèche,
 * grossit sur les liens et devient une bulle « Voir / Glisser » sur les zones marquées data-cursor.
 */
export default function Cursor() {
  const { t } = useLang();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>(null);
  const [visible, setVisible] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 600, damping: 45, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 600, damping: 45, mass: 0.35 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;
    setEnabled(true);
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const detect = (el: Element | null) => {
      const zone = el?.closest?.("[data-cursor]") as HTMLElement | null;
      if (zone) setMode((zone.dataset.cursor as Mode) || "view");
      else if (el?.closest?.("a,button,[role=button],[role=radio],[role=tab],select,summary,label")) setMode("link");
      else setMode(null);
    };
    let last: { x: number; y: number } | null = null;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      last = { x: e.clientX, y: e.clientY };
      setVisible(true);
      detect(e.target as Element | null);
    };
    // Quand la page défile sous une souris immobile, on réévalue la zone survolée.
    let raf = 0;
    const scroll = () => {
      if (!last || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (last) detect(document.elementFromPoint(last.x, last.y));
      });
    };
    const leave = () => setVisible(false);
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    root.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(raf);
      root.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
    };
  }, [x, y]);

  if (!enabled) return null;

  // En mode « reveal », le cercle de révélation sert lui-même de curseur : on ne garde que le point.
  // En mode « none », la zone dessine son propre curseur : on s'efface complètement.
  const label = mode === "view" || mode === "drag" ? t(LABELS[mode]) : "";
  const big = !!label;
  const hidden = mode === "reveal" || mode === "none";
  const size = big ? 92 : mode === "link" ? 54 : 34;

  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[130]" style={{ x: sx, y: sy }}>
        <motion.div
          className="grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border"
          initial={false}
          animate={{
            width: size,
            height: size,
            opacity: visible && !hidden ? 1 : 0,
            scale: hidden ? 0.4 : down ? 0.82 : 1,
            backgroundColor: big ? "rgba(0,150,255,1)" : mode === "link" ? "rgba(0,150,255,0.10)" : "rgba(0,150,255,0)",
            borderColor: big ? "rgba(0,150,255,1)" : "rgba(0,150,255,0.55)",
          }}
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
        >
          <AnimatePresence mode="wait">
            {label && (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
                className="text-[13.5px] font-semibold text-white"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[131] -ml-[3px] -mt-[3px] size-1.5 rounded-full bg-azure"
        style={{ x, y }}
        animate={{ opacity: visible && !big && mode !== "none" ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
