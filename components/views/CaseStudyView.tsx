"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { COMMON, HOME } from "@/lib/content";
import { PROJECTS, getProject, type GalleryItem, type Project } from "@/lib/projects";
import { Reveal, SafeImg, Eyebrow } from "../ui";
import { BrandPalette, BrandWordmark, ProjectCover } from "../ProjectVisuals";
import { categoryLabel } from "../ProjectCard";
import CtaBlock from "../CtaBlock";
import CaseChapters from "../CaseChapters";
import { Parallax, RevealText, ScrollScale } from "../motion";

export default function CaseStudyView({ slug }: { slug: string }) {
  const { t } = useLang();
  const p = getProject(slug)!;
  const idx = PROJECTS.findIndex((x) => x.slug === slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const accent = p.brand.accent === "#ffffff" ? "#0096FF" : p.brand.accent;

  return (
    <article>
      <section className="container-rb pt-28 md:pt-32">
        <Link href="/projets/" className="inline-flex h-10 items-center gap-2 rounded-full bg-mist px-4 text-[14.5px] font-semibold text-ink transition hover:bg-[#eceff3] active:scale-95">
          <ArrowLeft className="size-4" strokeWidth={2} />
          {t(COMMON.backToProjects)}
        </Link>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 140, damping: 20 }} className="mt-8 md:mt-10">
          <p className="mb-4 inline-flex items-center gap-2 text-[14px] font-semibold" style={{ color: accent }}>
            <span className="size-1.5 rounded-full" style={{ background: accent }} />
            {t(categoryLabel(p))} · {t(p.sector)}
          </p>
          <RevealText as="h1" immediate text={p.name} className="text-[clamp(48px,9vw,120px)] font-extrabold leading-[0.95] tracking-[-0.05em]" />
          <p className="mt-5 max-w-3xl text-[19px] leading-relaxed text-graphite md:text-[23px]">{t(p.tagline)}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
          className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[28px] bg-mist shadow-soft md:mt-14 md:aspect-[16/8]"
        >
          <Parallax amount={8}>
            <ProjectCover p={p} eager />
          </Parallax>
        </motion.div>
        <dl className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            [COMMON.client, { fr: p.name, en: p.name }],
            [COMMON.sector, p.sector],
            [COMMON.year, p.yearLabel ? { fr: `${t(p.yearLabel)}`, en: `${t(p.yearLabel)}` } : { fr: p.year, en: p.year }],
            [COMMON.scope, p.scope],
          ].map(([k, v], i) => (
            <div key={i} className="rounded-[20px] bg-mist p-5">
              <dt className="text-[13px] font-medium text-muted">{t(k)}</dt>
              <dd className="mt-1 text-[15.5px] font-semibold leading-snug">{t(v)}</dd>
            </div>
          ))}
        </dl>
        {p.note && (
          <p className="mt-4 flex items-start gap-2.5 rounded-[20px] border border-black/[0.06] p-5 text-[14.5px] leading-relaxed text-muted">
            <Info className="mt-0.5 size-[18px] shrink-0" strokeWidth={1.7} />
            {t(p.note)}
          </p>
        )}
      </section>

      <section className="container-rb grid gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <Reveal>
          <Eyebrow>{t(COMMON.context)}</Eyebrow>
          <p className="text-[18px] leading-relaxed text-graphite md:text-[19px]">{t(p.context)}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <Eyebrow>{t(COMMON.challenge)}</Eyebrow>
          <p className="text-[18px] leading-relaxed text-graphite md:text-[19px]">{t(p.challenge)}</p>
        </Reveal>
      </section>

      <section className="bg-mist py-20 md:py-28">
        <div className="container-rb">
          <RevealText text={t(COMMON.solution)} className="mb-10 text-[clamp(34px,5vw,56px)] font-bold tracking-[-0.035em]" />
          <div className="grid gap-4 md:grid-cols-2">
            {p.solution.map((s, i) => (
              <Reveal key={i} delay={i * 0.06} className="flex gap-5 rounded-[24px] bg-white p-7 shadow-soft">
                <span className="grid size-10 shrink-0 place-items-center rounded-full text-[15px] font-bold text-white" style={{ background: accent }}>
                  {i + 1}
                </span>
                <p className="text-[16.5px] leading-relaxed text-ink">{t(s)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-rb py-20 md:py-28">
        <RevealText text={t(COMMON.results)} className="mb-10 text-[clamp(34px,5vw,56px)] font-bold tracking-[-0.035em]" />
        <div className="grid gap-4 md:grid-cols-3">
          {p.results.map((r, i) => (
            <Reveal key={i} delay={i * 0.08} className="rounded-[24px] bg-mist p-8">
              <p className="text-[clamp(48px,6vw,72px)] font-extrabold leading-none tracking-[-0.04em]" style={{ color: accent }}>
                {r.value}
              </p>
              <p className="mt-3 text-[16px] font-medium text-graphite">{t(r.label)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CaseChapters p={p} />

      {p.gallery.length > 0 && (
        <section className="container-rb pb-12">
          <RevealText text={t(COMMON.gallery)} className="mb-10 text-[clamp(34px,5vw,56px)] font-bold tracking-[-0.035em]" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {p.gallery.map((g, i) => (
              <Reveal key={i} delay={(i % 3) * 0.06} className={g.span === "wide" ? "md:col-span-2" : ""}>
                <GalleryTile g={g} p={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="container-rb py-16">
        <Link href={`/projets/${next.slug}/`} className="group flex items-center justify-between gap-6 rounded-[28px] bg-mist p-6 transition hover:bg-[#eef1f5] md:p-8">
          <div>
            <p className="text-[14px] font-semibold text-muted">{t(COMMON.nextProject)}</p>
            <p className="mt-1 text-[clamp(28px,4vw,44px)] font-bold tracking-[-0.03em]">{next.name}</p>
          </div>
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight className="size-6" strokeWidth={1.8} />
          </span>
        </Link>
      </section>

      <CtaBlock title={HOME.finalCta} sub={HOME.finalCtaSub} />
    </article>
  );
}

function GalleryTile({ g, p }: { g: GalleryItem; p: Project }) {
  const { t } = useLang();
  const aspect = g.span === "wide" ? "aspect-[4/3] md:aspect-[16/10]" : "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[100%]";
  return (
    <ScrollScale className={`bg-mist ${aspect}`} style={{ minHeight: g.span === "wide" ? undefined : 260 }} from={0.9} radius={[40, 24]} innerZoom={1.12}>
      {g.kind === "img" && <SafeImg src={g.src} alt={t(g.alt)} fallback={<BrandWordmark p={p} size="sm" />} />}
      {g.kind === "wordmark" && <BrandWordmark p={p} size={g.span === "wide" ? "lg" : "sm"} />}
      {g.kind === "palette" && <BrandPalette p={p} />}
    </ScrollScale>
  );
}
