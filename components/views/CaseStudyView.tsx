"use client";

import { useLang } from "@/lib/i18n";
import { COMMON } from "@/lib/content";
import { PROJECTS, categoryLabel, getProject, type GalleryItem, type Project } from "@/lib/projects";
import CaseChapters from "../CaseChapters";
import { Settle, Unfold } from "../motion";
import { BrandPalette, BrandWordmark, ProjectCard, Shade, WideVisual } from "../ProjectVisuals";
import { Rise, SafeImg } from "../ui";

export default function CaseStudyView({ slug }: { slug: string }) {
  const { t } = useLang();
  const p = getProject(slug)!;
  const next = PROJECTS[(PROJECTS.findIndex((x) => x.slug === slug) + 1) % PROJECTS.length];
  // La première image suit le contexte, le reste de la galerie suit la solution : le texte et l'image alternent
  const opening = p.gallery.find((g) => g.kind === "img") ?? p.gallery[0];
  const rows = toRows(p.gallery.filter((g) => g !== opening));
  const facts = [
    { k: COMMON.sector, v: t(p.sector) },
    { k: COMMON.year, v: p.yearLabel ? t(p.yearLabel) : p.year },
    { k: COMMON.scope, v: t(p.scope) },
  ];

  return (
    <article>
      <header data-theme={p.bright ? "light" : "dark"} className="relative h-[100svh] min-h-[560px] overflow-hidden bg-ink text-white">
        <div className="settle absolute inset-0">
          <WideVisual p={p} eager />
        </div>
        <Shade p={p} />
        <div className={`wrap absolute inset-x-0 bottom-0 pb-[clamp(24px,2.8vw,48px)] ${p.bright ? "wide:left-[56%] wide:w-[44%] wide:pl-0 wide:text-ink" : ""}`}>
          <h1 className={`-ml-[0.04em] text-[clamp(50px,8.8vw,164px)] font-medium leading-[0.98] tracking-[-0.058em] ${p.bright ? "wide:text-[6.9vw]" : ""}`}>
            <Rise text={p.name} delay={0.15} dot={false} />
          </h1>
          <p className="appear mt-5 max-w-[32em] text-lead leading-[1.4] text-balance" style={{ "--d": "0.5s" } as React.CSSProperties}>
            {t(p.tagline)}
          </p>
        </div>
      </header>

      <div className="wrap section">
        <dl className="grid gap-x-6 gap-y-7 text-body sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div key={i} className={`border-t border-line pt-4 ${i === 2 ? "sm:col-span-2" : ""}`}>
              <dt className="text-muted">{t(f.k)}</dt>
              <dd className="mt-1 font-medium leading-[1.45]">{f.v}</dd>
            </div>
          ))}
        </dl>
        {p.note && <p className="mt-7 max-w-[56em] text-small text-muted">{t(p.note)}</p>}

        <div className="mt-[clamp(72px,8.4vw,150px)] grid gap-x-6 gap-y-14 lg:grid-cols-2">
          {[
            { k: COMMON.context, v: p.context },
            { k: COMMON.challenge, v: p.challenge },
          ].map((b, i) => (
            <section key={i}>
              <h2 className="text-title">{t(b.k)}</h2>
              <p className="mt-5 max-w-[32em] text-lead text-graphite">{t(b.v)}</p>
            </section>
          ))}
        </div>
      </div>

      <CaseChapters p={p} to={1} />
      {opening && (
        <Unfold>
          <GalleryVisual g={opening} p={p} />
        </Unfold>
      )}

      <section className="wrap section">
        <h2 className="text-title">{t(COMMON.solution)}</h2>
        <ul className="mt-[clamp(28px,3.4vw,60px)] border-b border-line">
          {p.solution.map((s, i) => (
            <li key={i} className="border-t border-line py-[clamp(20px,2vw,34px)] text-heading">
              <span className="block max-w-[38em]">{t(s)}</span>
            </li>
          ))}
        </ul>
      </section>

      <CaseChapters p={p} from={1} to={2} />
      {rows.length > 0 && (
        <section className="wrap space-y-3" aria-label={t(COMMON.gallery)}>
          {rows.map((row, i) => (
            <div key={i} className="flex flex-col gap-3 md:h-[clamp(300px,38vw,700px)] md:flex-row">
              {row.map((g, k) => (
                <div key={k} className={`relative overflow-hidden rounded-[22px] bg-mist md:aspect-auto md:rounded-[28px] ${g.wide ? "aspect-[4/3] md:flex-[2]" : "aspect-[4/5] md:flex-1"}`}>
                  <Settle>
                    <GalleryVisual g={g} p={p} />
                  </Settle>
                </div>
              ))}
            </div>
          ))}
        </section>
      )}

      <section className={`wrap pb-[clamp(96px,12vw,200px)] ${rows.length > 0 ? "pt-[clamp(96px,12vw,200px)]" : ""}`}>
        <h2 className="text-title">{t(COMMON.results)}</h2>
        <ul className="mt-[clamp(24px,3vw,52px)] grid gap-x-6 gap-y-10 md:grid-cols-3">
          {p.results.map((r, i) => (
            <li key={i} className="border-t border-line pt-5">
              <p className="-ml-[0.03em] text-[clamp(60px,8.4vw,156px)] font-medium leading-[1] tracking-[-0.06em]">{r.value}</p>
              <p className="mt-3 max-w-[20em] text-body leading-[1.45] text-graphite">{t(r.label)}</p>
            </li>
          ))}
        </ul>
      </section>

      <CaseChapters p={p} from={2} />

      <section className="p-2 md:p-3">
        <ProjectCard p={next} as="h2" text={t(categoryLabel(next))} action={t(COMMON.nextProject)} className="h-[min(86svh,64vw)] min-h-[460px]" visual={<Settle><WideVisual p={next} /></Settle>} />
      </section>
    </article>
  );
}

/** Répartit la galerie en rangées de trois colonnes ; une rangée incomplète s'étire sur toute la largeur. */
function toRows(items: GalleryItem[]) {
  const rows: GalleryItem[][] = [];
  let used = 3;
  items.forEach((g) => {
    const cols = g.wide ? 2 : 1;
    if (used + cols > 3) {
      rows.push([]);
      used = 0;
    }
    rows[rows.length - 1].push(g);
    used += cols;
  });
  return rows;
}

function GalleryVisual({ g, p }: { g: GalleryItem; p: Project }) {
  const { t } = useLang();
  if (g.kind === "wordmark") return <BrandWordmark p={p} size={g.wide ? "lg" : "sm"} />;
  if (g.kind === "palette") return <BrandPalette p={p} />;
  return <SafeImg src={g.src} alt={t(g.alt)} fallback={<BrandWordmark p={p} size="sm" />} />;
}
