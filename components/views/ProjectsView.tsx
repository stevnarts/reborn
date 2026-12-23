"use client";

import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, Shuffle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CTA_LABEL, HOME, PROJECTS_PAGE as P } from "@/lib/content";
import { CATEGORIES, PROJECTS, SECTORS } from "@/lib/projects";
import { Pill, Reveal } from "../ui";
import { RevealText } from "../motion";
import CtaBlock from "../CtaBlock";
import DotFace from "../play/DotFace";
import LivingTitle, { type LivingDotHandle } from "../play/LivingTitle";
import { glideToEl } from "../play/hop";
import ArchiveList from "../projects/ArchiveList";
import Filters, { matches, NO_FILTER, type Filter } from "../projects/Filters";
import SurpriseDot, { type SurpriseHandle } from "../projects/SurpriseDot";
import WorkGrid from "../projects/WorkGrid";

export default function ProjectsView() {
  const { t } = useLang();
  const [filter, setFilter] = useState<Filter>(NO_FILTER);
  const title = useRef<LivingDotHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const archive = useRef<HTMLElement>(null);
  const dot = useRef<SurpriseHandle>(null);

  const found = PROJECTS.filter((p) => matches(p, filter));
  const recent = found.filter((p) => !p.archived);
  const old = found.filter((p) => p.archived);

  // Le filtre vit dans l'adresse : /projets/?secteur=sport ouvre la page déjà triée
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const craft = CATEGORIES.find((c) => c.id !== "all" && c.id === q.get("metier"))?.id;
    const sector = SECTORS.find((s) => s.id === q.get("secteur"))?.id;
    if (craft || sector) setFilter({ craft: craft && craft !== "all" ? craft : null, sector: sector ?? null });
  }, []);

  const change = useCallback((f: Filter) => {
    setFilter(f);
    // Premier filtre : on rapproche la mosaïque pour voir les cartes se redistribuer
    const grid = panel.current?.getBoundingClientRect();
    if (grid && grid.bottom > window.innerHeight * 0.62) glideToEl(panel.current, 92, 0.9);
    const url = new URL(window.location.href);
    if (f.craft) url.searchParams.set("metier", f.craft);
    else url.searchParams.delete("metier");
    if (f.sector) url.searchParams.set("secteur", f.sector);
    else url.searchParams.delete("secteur");
    try {
      window.history.replaceState(null, "", url);
    } catch {}
  }, []);

  const surprise = () => {
    const go = () => {
      dot.current?.play(title.current?.el() ?? null);
      title.current?.leave(1100);
    };
    if (recent.length) return go();
    // Aucune carte à l'écran : on les remet toutes avant de laisser le point choisir
    change(NO_FILTER);
    window.setTimeout(go, 500);
  };

  return (
    <>
      <div ref={stage} className="relative">
        <section className="container-rb pb-10 pt-32 md:pb-14 md:pt-44">
          <LivingTitle
            ref={title}
            text={t(P.title)}
            hint={t(P.surprise)}
            onDot={surprise}
            className="-ml-[0.045em] text-[clamp(56px,13.4vw,176px)] font-extrabold leading-[0.95] tracking-[-0.06em]"
          />
          <Reveal delay={0.3} className="mt-7 flex flex-col items-start gap-7 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-12">
            <p className="max-w-xl text-[18px] leading-relaxed text-graphite md:text-[21px]">{t(P.intro)}</p>
            <Pill onClick={surprise} size="lg" className="shrink-0">
              <Shuffle aria-hidden className="size-[18px]" strokeWidth={2} />
              {t(P.surprise)}
            </Pill>
          </Reveal>
        </section>

        <section className="container-rb" aria-labelledby="projets-recents">
          <div ref={panel}>
            <Filters value={filter} onChange={change} />
          </div>
          <h2 id="projets-recents" className="sr-only">
            {t(P.recentTitle)}
          </h2>
          <div className="mt-10 md:mt-14">
            <WorkGrid projects={recent} />
            {recent.length === 0 && (
              <Vacant
                text={t(old.length ? P.onlyArchive : P.nothing)}
                action={
                  old.length ? (
                    <Pill onClick={() => glideToEl(archive.current)}>
                      {t(P.seeArchive)}
                      <ArrowDown aria-hidden className="size-[18px]" strokeWidth={2} />
                    </Pill>
                  ) : (
                    <Pill href="/demarrer-un-projet/" icon>
                      {t(CTA_LABEL)}
                    </Pill>
                  )
                }
              />
            )}
          </div>
        </section>
        <SurpriseDot ref={dot} stage={stage} slugs={recent.map((p) => p.slug)} />
      </div>

      {old.length > 0 && (
        <section ref={archive} className="container-rb pt-24 md:pt-40" aria-labelledby="projets-archives">
          <div className="mb-8 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between md:gap-10">
            <RevealText id="projets-archives" text={t(P.archiveTitle)} className="text-[clamp(36px,6vw,76px)] font-extrabold leading-[1] tracking-[-0.045em]" />
            <p className="max-w-xs text-[17px] leading-relaxed text-muted md:pb-2">{t(P.archiveSub)}</p>
          </div>
          <ArchiveList projects={old} />
        </section>
      )}

      <div className="pt-6 md:pt-12">
        <CtaBlock title={HOME.finalCta} sub={HOME.finalCtaSub} />
      </div>
    </>
  );
}

/** Case vide de la mosaïque : le point y fait la sieste et se réveille au passage de la souris. */
function Vacant({ text, action }: { text: string; action: React.ReactNode }) {
  const [awake, setAwake] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 240, damping: 24, delay: 0.12 }}
      onPointerEnter={() => setAwake(true)}
      onPointerLeave={() => setAwake(false)}
      className="flex min-h-[340px] flex-col items-start justify-between gap-10 rounded-[28px] border-2 border-dashed border-black/[0.14] p-7 md:min-h-[420px] md:p-12"
    >
      <motion.span animate={{ y: awake ? [0, -26, 0] : 0 }} transition={{ duration: 0.5, ease: "easeOut" }} className="block">
        <DotFace mood={awake ? "wow" : "sleep"} className="size-20 md:size-24" />
      </motion.span>
      <div>
        <p className="max-w-2xl text-[clamp(24px,3.4vw,40px)] font-bold leading-[1.15] tracking-[-0.03em]">{text}</p>
        <div className="mt-7">{action}</div>
      </div>
    </motion.div>
  );
}
