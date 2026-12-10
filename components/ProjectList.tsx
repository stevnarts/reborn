"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { categoryLabel } from "./ProjectCard";
import { ProjectCover } from "./ProjectVisuals";

/**
 * Index des projets en liste : au survol d'une ligne, un aperçu flotte et suit la souris,
 * en s'inclinant selon la vitesse du geste. Les visuels défilent comme une bobine d'une ligne à l'autre.
 */
export default function ProjectList({ projects }: { projects: Project[] }) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });
  const vx = useVelocity(sx);
  const rotate = useSpring(useTransform(vx, [-2000, 0, 2000], [-12, 0, 12], { clamp: true }), { stiffness: 200, damping: 20 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !box.current) return;
    const r = box.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <div ref={box} className="group/list relative" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
      <ul className="border-t border-black/10">
        {projects.map((p, i) => (
          <motion.li
            key={p.slug}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 26, delay: i * 0.03 }}
            className="border-b border-black/10"
          >
            <Link
              href={`/projets/${p.slug}/`}
              data-cursor="view"
              onPointerEnter={() => setActive(i)}
              className="group flex items-center gap-4 py-5 transition-opacity duration-300 md:gap-8 md:py-7 md:group-hover/list:opacity-35 md:hover:!opacity-100"
            >
              <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-mist md:hidden">
                <ProjectCover p={p} />
              </span>
              <span className="hidden w-10 text-[14px] font-semibold tabular-nums text-muted md:block">{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[26px] font-bold tracking-[-0.03em] transition-transform duration-500 ease-[var(--ease-ios)] md:text-[clamp(36px,5vw,64px)] md:leading-[1.05] md:group-hover:translate-x-4">
                  {p.name}
                </span>
                <span className="mt-0.5 block text-[14px] text-muted md:hidden">
                  {t(categoryLabel(p))} · {p.yearLabel ? t(p.yearLabel) : p.year}
                </span>
              </span>
              <span className="hidden w-44 text-[15px] text-muted md:block">{t(categoryLabel(p))}</span>
              <span className="hidden w-28 text-right text-[15px] tabular-nums text-muted md:block">{p.yearLabel ? t(p.yearLabel) : p.year}</span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist text-ink transition-all duration-500 group-hover:rotate-45 group-hover:bg-azure group-hover:text-white">
                <ArrowUpRight className="size-5" strokeWidth={1.8} />
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>

      {/* Aperçu flottant (desktop) */}
      {!reduce && (
        <motion.div aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block" style={{ x: sx, y: sy, rotate }}>
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key="preview"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className="-translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[22px] shadow-[0_30px_60px_-15px_rgba(10,10,10,0.45)]"
                style={{ width: 340, height: 250 }}
              >
                <motion.div className="flex flex-col" animate={{ y: -(active ?? 0) * 250 }} transition={{ type: "spring", stiffness: 180, damping: 26 }}>
                  {projects.map((p) => (
                    <div key={p.slug} className="relative h-[250px] w-[340px] shrink-0">
                      <ProjectCover p={p} />
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
