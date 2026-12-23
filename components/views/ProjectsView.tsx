"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { PROJECTS_PAGE as P } from "@/lib/content";
import { CATEGORIES, PROJECTS, categoryLabel, type Category, type Project } from "@/lib/projects";
import { Settle } from "../motion";
import { ProjectCover } from "../ProjectVisuals";
import { PageTitle } from "../ui";

type Craft = Category | "all";

export default function ProjectsView() {
  const { t } = useLang();
  const [craft, setCraft] = useState<Craft>("all");
  const found = PROJECTS.filter((p) => craft === "all" || p.category === craft);

  // Le filtre vit dans l'adresse : /projets/?metier=identity ouvre la page déjà triée
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("metier");
    const known = CATEGORIES.find((c) => c.id === asked);
    if (known) setCraft(known.id);
  }, []);

  const change = (c: Craft) => {
    setCraft(c);
    const url = new URL(window.location.href);
    if (c === "all") url.searchParams.delete("metier");
    else url.searchParams.set("metier", c);
    try {
      window.history.replaceState(null, "", url);
    } catch {}
  };

  return (
    <>
      <PageTitle title={t(P.title)} />
      <div role="group" aria-label={t(P.filters)} className="appear no-scrollbar flex gap-2 overflow-x-auto px-[clamp(20px,2.8vw,48px)] py-1 min-[2200px]:mx-auto min-[2200px]:max-w-[2200px]" style={{ "--d": "0.5s" } as React.CSSProperties}>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            aria-pressed={craft === c.id}
            onClick={() => change(c.id)}
            className={`h-11 shrink-0 rounded-full px-5 text-[15.5px] font-medium tracking-[-0.01em] transition-colors duration-300 ${craft === c.id ? "bg-ink text-white" : "bg-mist text-ink hover:bg-[#e9ecf1]"}`}
          >
            {t(c.label)}
          </button>
        ))}
      </div>
      <ul key={craft} className="page wrap grid gap-x-3 gap-y-[clamp(44px,4.6vw,84px)] pb-[clamp(96px,12vw,200px)] pt-[clamp(28px,3vw,52px)] md:grid-cols-2">
        {found.map((p, i) => (
          <Tile key={p.slug} p={p} wide={isWide(i, found.length)} eager={i === 0} />
        ))}
      </ul>
    </>
  );
}

/** Deux grands visuels, puis des paires ; s'il en reste un seul à la fin, il prend toute la largeur. */
const isWide = (i: number, n: number) => i < 2 || (n % 2 === 1 && i === n - 1);

function Tile({ p, wide, eager }: { p: Project; wide: boolean; eager: boolean }) {
  const { t } = useLang();
  return (
    <li className={wide ? "md:col-span-2" : ""}>
      <Link href={`/projets/${p.slug}/`} className="group block">
        <div className={`relative overflow-hidden rounded-[22px] bg-mist md:rounded-[28px] ${wide ? "aspect-[4/5] sm:aspect-[16/9]" : "aspect-[4/5]"}`}>
          <Settle>
            <ProjectCover p={p} eager={eager} />
          </Settle>
        </div>
        <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 md:mt-5">
          <h2 className="text-[clamp(26px,2.7vw,46px)] font-medium leading-[1.1] tracking-[-0.045em] transition-colors duration-300 group-hover:text-azure">{p.name}</h2>
          <p className="text-body text-muted">{t(categoryLabel(p))}</p>
        </div>
      </Link>
    </li>
  );
}
