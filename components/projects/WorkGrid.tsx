"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLang } from "@/lib/i18n";
import { CATEGORIES, SECTORS, type Project } from "@/lib/projects";
import { ProjectMedia } from "../ProjectVisuals";

/** Largeurs de la mosaïque (sur 12 colonnes) : 7/5 puis 5/7, et la dernière carte seule prend toute la largeur. */
const span = (i: number, n: number) => {
  if (n % 2 === 1 && i === n - 1) return "md:col-span-12";
  const wide = Math.floor(i / 2) % 2 === 0 ? i % 2 === 0 : i % 2 === 1;
  return wide ? "md:col-span-7" : "md:col-span-5";
};

export const tagsOf = (p: Project) => [
  CATEGORIES.find((c) => c.id === p.category)!.label,
  SECTORS.find((s) => s.id === p.sectorId)!.label,
  p.yearLabel ?? { fr: p.year, en: p.year },
];

/** Nom du projet suivi d'un point à la couleur de la marque (le point ne se retrouve jamais seul à la ligne). */
export function DottedName({ p }: { p: Project }) {
  const cut = p.name.lastIndexOf(" ") + 1;
  return (
    <>
      {p.name.slice(0, cut)}
      <span className="whitespace-nowrap">
        {p.name.slice(cut)}
        <span aria-hidden className="ml-[0.08em] inline-block size-[0.22em] rounded-full" style={{ background: p.brand.accent }} />
      </span>
    </>
  );
}

const tilt = (i: number) => (i % 2 ? 7 : -7);

/** Mosaïque des projets récents : les cartes se distribuent et se retirent comme un jeu de cartes. */
export default function WorkGrid({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();
  const spring = { type: "spring", stiffness: 210, damping: 25, mass: 0.9 } as const;
  return (
    <ul className="grid gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-16">
      <AnimatePresence mode="popLayout">
        {projects.map((p, i) => (
          <motion.li
            key={p.slug}
            layout={!reduce}
            data-work={p.slug}
            className={span(i, projects.length)}
            initial={reduce ? false : { opacity: 0, y: -90, rotate: tilt(i), scale: 0.86 }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 120, rotate: -tilt(i) * 1.4, scale: 0.8, transition: { duration: 0.32, ease: [0.5, 0, 0.75, 0] } }}
            transition={{ ...spring, delay: Math.min(i, 5) * 0.05, layout: spring }}
          >
            <WorkCard p={p} eager={i < 2} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

function WorkCard({ p, eager }: { p: Project; eager: boolean }) {
  const { t } = useLang();
  return (
    <Link href={`/projets/${p.slug}/`} className="group block" data-cursor="view">
      <motion.div layout className="relative h-[min(78vw,340px)] overflow-hidden rounded-[28px] bg-mist md:h-[clamp(320px,34vw,480px)]">
        <ProjectMedia p={p} eager={eager} />
      </motion.div>
      <motion.div layout="position" className="mt-5 px-1">
        <h3 className="text-[clamp(28px,3vw,40px)] font-bold leading-[1.08] tracking-[-0.04em]">
          <DottedName p={p} />
        </h3>
        <p className="mt-2 max-w-md text-[17px] leading-snug text-muted">{t(p.tagline)}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {tagsOf(p).map((tag) => (
            <li key={tag.fr} className="rounded-full px-3 py-1 text-[13.5px] font-medium text-graphite ring-1 ring-inset ring-black/[0.12]">
              {t(tag)}
            </li>
          ))}
        </ul>
      </motion.div>
    </Link>
  );
}
