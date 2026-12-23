"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef } from "react";
import { useCalm } from "../motion";

/** Nombre qui roule vers le haut ou vers le bas quand il change. */
export default function RollingNumber({ value, className = "" }: { value: number; className?: string }) {
  const reduce = useCalm();
  const prev = useRef(value);
  const dir = value >= prev.current ? 1 : -1;
  prev.current = value;
  if (reduce) return <span className={`tabular-nums ${className}`}>{value}</span>;
  return (
    <span className={`relative -mx-[0.08em] inline-flex overflow-hidden px-[0.08em] tabular-nums ${className}`}>
      <AnimatePresence mode="popLayout" initial={false} custom={dir}>
        <motion.span
          key={value}
          className="inline-block"
          custom={dir}
          variants={{
            enter: (d: number) => ({ y: d > 0 ? "100%" : "-100%" }),
            rest: { y: "0%" },
            leave: (d: number) => ({ y: d > 0 ? "-100%" : "100%" }),
          }}
          initial="enter"
          animate="rest"
          exit="leave"
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
