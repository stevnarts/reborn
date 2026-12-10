"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const LETTERS = "reborn".split("");

/**
 * Preloader plein écran, joué une seule fois par session (sessionStorage).
 * Durée totale ≤ 1,8 s ; il ne dépend pas du chargement des images.
 */
export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("rb-seen")) {
      setVisible(false);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const exitAt = reduce ? 300 : 1400;
    const t = window.setTimeout(() => {
      setVisible(false);
      root.classList.add("rb-ready");
      try {
        sessionStorage.setItem("rb-seen", "1");
      } catch {}
    }, exitAt);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="rb-preloader"
          key="preloader"
          role="status"
          aria-label="Chargement"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.38, ease: [0.32, 0.72, 0, 1] } }}
        >
          <div className="flex items-baseline font-extrabold leading-none tracking-[-0.05em] text-ink text-[clamp(64px,18vw,180px)]">
            {LETTERS.map((l, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.07, duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
              >
                {l}
              </motion.span>
            ))}
            <motion.span
              className="text-azure"
              initial={{ opacity: 0, scale: 0.2 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 + LETTERS.length * 0.07, type: "spring", stiffness: 500, damping: 18 }}
            >
              .
            </motion.span>
          </div>
          <motion.div
            className="mt-6 h-[3px] w-[min(220px,50vw)] overflow-hidden rounded-full bg-mist"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.2 }}
          >
            <motion.div
              className="h-full origin-left rounded-full bg-azure"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.65, duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
