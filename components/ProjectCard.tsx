"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CATEGORIES, type Project } from "@/lib/projects";
import { ProjectCover } from "./ProjectVisuals";
import { Parallax } from "./motion";

export const categoryLabel = (p: Project) => CATEGORIES.find((c) => c.id === p.category)!.label;

export default function ProjectCard({ p, variant = "grid", showResult = false, eager = false }: { p: Project; variant?: "grid" | "large"; showResult?: boolean; eager?: boolean }) {
  const { t } = useLang();
  return (
    <Link href={`/projets/${p.slug}/`} className="group block" aria-label={`${p.name}, ${t(categoryLabel(p))}`}>
      <div
        className={`relative overflow-hidden rounded-[24px] bg-mist shadow-soft transition-shadow duration-500 group-hover:shadow-lift ${
          variant === "large" ? "aspect-[4/3] md:aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        <Parallax amount={5}>
          <ProjectCover p={p} eager={eager} />
        </Parallax>
        <span className="absolute right-4 top-4 grid size-11 translate-y-1 place-items-center rounded-full bg-white/85 text-ink opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-5" strokeWidth={1.8} />
        </span>
        {showResult && (
          <span className="glass absolute bottom-4 left-4 rounded-full px-4 py-2 text-[13.5px] font-semibold text-ink">{t(p.highlight)}</span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4 px-1">
        <div>
          <h3 className="text-[21px] font-bold tracking-[-0.02em] text-ink md:text-[23px]">{p.name}</h3>
          <p className="mt-0.5 text-[15px] text-muted">{t(categoryLabel(p))} · {t(p.sector)}</p>
        </div>
        <span className="mt-1 shrink-0 rounded-full bg-mist px-3 py-1 text-[13px] font-medium text-graphite">{p.yearLabel ? t(p.yearLabel) : p.year}</span>
      </div>
    </Link>
  );
}
