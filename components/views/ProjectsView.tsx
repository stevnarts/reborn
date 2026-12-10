"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { PROJECTS, CATEGORIES, type Category } from "@/lib/projects";
import { PageHero } from "../ui";
import ProjectCard from "../ProjectCard";
import ProjectList from "../ProjectList";
import { LayoutGrid, Rows3 } from "lucide-react";
import CtaBlock from "../CtaBlock";
import { HOME } from "@/lib/content";

export default function ProjectsView() {
  const { t, lang } = useLang();
  const [cat, setCat] = useState<Category | "all">("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const list = cat === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === cat);

  return (
    <>
      <PageHero
        title={t({ fr: "Nos projets", en: "Our work" })}
        sub={t({
          fr: "Startups, restaurants, clubs, hôtels, marques de mode : chaque projet est une renaissance. Voici quelques-unes des marques qu'on a aidées à repartir.",
          en: "Startups, restaurants, clubs, hotels, fashion labels: every project is a rebirth. Here are some of the brands we've helped start again.",
        })}
      />
      <section className="container-rb pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="no-scrollbar -mx-5 max-w-[calc(100%+40px)] overflow-x-auto px-5 md:mx-0 md:px-0">
          <div role="tablist" aria-label={lang === "fr" ? "Filtrer par catégorie" : "Filter by category"} className="inline-flex rounded-full bg-[#ececf0] p-1">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={cat === c.id}
                onClick={() => setCat(c.id)}
                className={`relative h-10 whitespace-nowrap rounded-full px-4 text-[14.5px] font-semibold transition-colors duration-300 md:px-5 ${
                  cat === c.id ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {cat === c.id && (
                  <motion.span
                    layoutId="seg-knob"
                    className="absolute inset-0 -z-0 rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.12),0_1px_1px_rgba(0,0,0,0.04)]"
                    transition={{ type: "spring", stiffness: 480, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{t(c.label)}</span>
              </button>
            ))}
          </div>
        </div>
          <div role="radiogroup" aria-label={lang === "fr" ? "Affichage" : "View"} className="inline-flex rounded-full bg-[#ececf0] p-1">
            {([
              ["grid", LayoutGrid, { fr: "Grille", en: "Grid" }],
              ["list", Rows3, { fr: "Liste", en: "List" }],
            ] as const).map(([v, Icon, label]) => (
              <button
                key={v}
                role="radio"
                aria-checked={view === v}
                aria-label={t(label)}
                onClick={() => setView(v)}
                className={`relative grid h-10 w-12 place-items-center rounded-full transition-colors duration-300 ${view === v ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                {view === v && (
                  <motion.span layoutId="view-knob" className="absolute inset-0 rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.12),0_1px_1px_rgba(0,0,0,0.04)]" transition={{ type: "spring", stiffness: 480, damping: 34 }} />
                )}
                <Icon className="relative z-10 size-[18px]" strokeWidth={1.8} />
              </button>
            ))}
          </div>
        </div>
        {view === "list" ? (
          <div className="mt-10">
            <ProjectList key={cat} projects={list} />
          </div>
        ) : (
        <motion.div layout className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 260, damping: 26, delay: i * 0.03 }}
              >
                <ProjectCard p={p} eager={i < 3} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        )}
      </section>
      <CtaBlock title={HOME.finalCta} sub={HOME.finalCtaSub} />
    </>
  );
}
