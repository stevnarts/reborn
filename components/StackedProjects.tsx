"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { categoryLabel } from "./ProjectCard";
import { ProjectCover } from "./ProjectVisuals";
import { Parallax } from "./motion";

/**
 * Projets empilés : chaque carte se fige en haut de l'écran puis rétrécit
 * pendant que la suivante vient la recouvrir.
 */
export default function StackedProjects({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative mt-12 md:mt-16">
      {projects.map((p, i) => (
        <StackCard key={p.slug} p={p} i={i} total={projects.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}

function StackCard({ p, i, total, progress }: { p: Project; i: number; total: number; progress: MotionValue<number> }) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const target = 1 - (total - 1 - i) * 0.06;
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, target]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, i === total - 1 ? 0 : 0.35]);

  return (
    <div className="sticky top-0 flex h-[100svh] items-center justify-center" style={{ paddingTop: `calc(84px + ${i * 22}px)`, paddingBottom: 24 }}>
      <motion.div style={reduce ? undefined : { scale }} className="relative h-full max-h-[min(78svh,620px)] w-full origin-top md:max-h-[760px]">
        <Link
          href={`/projets/${p.slug}/`}
          data-cursor="view"
          className="group relative block h-full overflow-hidden rounded-[28px] bg-ink shadow-[0_30px_80px_-20px_rgba(10,10,10,0.35)]"
          aria-label={`${p.name}, ${t(categoryLabel(p))}`}
        >
          <Parallax amount={6}>
            <ProjectCover p={p} eager={i === 0} />
          </Parallax>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          {!reduce && <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />}
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 md:p-8">
            <span className="glass max-w-[70%] truncate rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold text-ink md:px-4 md:py-2 md:text-[13.5px]">{t(p.highlight)}</span>
            <span className="text-[15px] font-semibold text-white/80 tabular-nums">
              ({String(i + 1).padStart(2, "0")}/{String(total).padStart(2, "0")})
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 text-white md:p-10">
            <div>
              <p className="text-[14px] font-semibold text-white/70 md:text-[15px]">
                {t(categoryLabel(p))} · {p.yearLabel ? t(p.yearLabel) : p.year}
              </p>
              <h3 className="mt-1 text-[clamp(40px,7vw,96px)] font-extrabold leading-[0.95] tracking-[-0.05em]">{p.name}</h3>
              <p className="mt-3 hidden max-w-xl text-[17px] text-white/80 md:block">{t(p.tagline)}</p>
            </div>
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-500 ease-[var(--ease-ios)] group-hover:rotate-45 group-hover:scale-110 md:size-16">
              <ArrowUpRight className="size-6" strokeWidth={1.8} />
            </span>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}
