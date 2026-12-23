"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { useCalm } from "../motion";
import { ProjectCover } from "../ProjectVisuals";
import { DottedName, tagsOf } from "./WorkGrid";

/**
 * Archives en liste : au survol d'une ligne, un aperçu flotte et suit la souris,
 * en s'inclinant selon la vitesse du geste. Les visuels défilent comme une bobine d'une ligne à l'autre.
 */
export default function ArchiveList({ projects }: { projects: Project[] }) {
  const { t } = useLang();
  const reduce = useCalm();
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
              className="group flex items-center gap-4 py-5 transition-opacity duration-300 md:gap-8 md:py-8 md:group-hover/list:opacity-35 md:hover:!opacity-100"
            >
              <span className="relative size-20 shrink-0 overflow-hidden rounded-[20px] bg-mist md:hidden">
                <ProjectCover p={p} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[24px] font-bold leading-[1.1] tracking-[-0.03em] transition-transform duration-500 ease-[var(--ease-ios)] md:text-[clamp(36px,4.8vw,60px)] md:leading-[1.05] md:group-hover:translate-x-4">
                  <DottedName p={p} />
                </span>
                <span className="mt-1 block text-[15px] leading-snug text-muted md:mt-2 md:text-[17px] md:transition-transform md:duration-500 md:ease-[var(--ease-ios)] md:group-hover:translate-x-4">
                  {t(p.tagline)}
                </span>
              </span>
              <span className="hidden max-w-[260px] flex-wrap justify-end gap-1.5 lg:flex">
                {tagsOf(p).map((tag) => (
                  <span key={tag.fr} className="rounded-full px-3 py-1 text-[13.5px] font-medium text-graphite ring-1 ring-inset ring-black/[0.12]">
                    {t(tag)}
                  </span>
                ))}
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist text-ink transition-[background-color,rotate] duration-500 group-hover:rotate-45 group-hover:bg-azure md:size-12">
                <ArrowUpRight aria-hidden className="size-5" strokeWidth={1.8} />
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
