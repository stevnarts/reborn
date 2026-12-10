"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { PROJECTS, type Project } from "@/lib/projects";
import { categoryLabel } from "./ProjectCard";
import { ProjectCover, ProjectMedia } from "./ProjectVisuals";
import { ProgressBar, RevealText } from "./motion";

const TITLE = { fr: "Tout le portfolio", en: "The full portfolio" };
const SUB = { fr: "Fais défiler : chaque marque a son histoire.", en: "Keep scrolling: every brand has its story." };

export default function ProjectsCarousel() {
  return (
    <>
      <PinnedCarousel />
      <SwipeCarousel />
    </>
  );
}

function Heading() {
  const { t } = useLang();
  return (
    <div className="flex items-end justify-between gap-6">
      <div>
        <RevealText text={t(TITLE)} className="text-[clamp(34px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.035em]" />
        <p className="mt-3 text-[17px] text-muted md:text-[19px]">{t(SUB)}</p>
      </div>
      <span className="hidden text-[15px] font-semibold text-muted tabular-nums md:block">({String(PROJECTS.length).padStart(2, "0")})</span>
    </div>
  );
}

/** Desktop : la section se fige et le défilement vertical fait glisser les projets à l'horizontale. */
function PinnedCarousel() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  if (reduce) return <div className="hidden md:block"><SwipeCarousel force /></div>;

  return (
    <section ref={section} className="relative hidden md:block" style={{ height: `calc(100vh + ${dist}px)` }} aria-label="Portfolio">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-[72px]">
        <div className="container-rb mb-8">
          <Heading />
        </div>
        <motion.div ref={track} style={{ x, paddingLeft: "max(32px, calc((100vw - 1200px) / 2 + 32px))" }} className="flex w-max gap-6 pr-[8vw]">
          {PROJECTS.map((p, i) => (
            <CarouselCard key={p.slug} p={p} i={i} progress={scrollYProgress} />
          ))}
        </motion.div>
        <div className="container-rb mt-8">
          <ProgressBar progress={progress} />
        </div>
      </div>
    </section>
  );
}

function CarouselCard({ p, i, progress }: { p: Project; i: number; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const { t } = useLang();
  // Légère montée en échelle quand la carte arrive au centre
  const n = PROJECTS.length;
  const center = i / (n - 1);
  const scale = useTransform(progress, [center - 0.35, center, center + 0.35], [0.9, 1, 0.9]);
  return (
    <motion.div style={{ scale, width: "max(240px, min(30vw, 440px, calc((100vh - 420px) * 0.8)))" }} className="shrink-0 origin-bottom">
      <Link href={`/projets/${p.slug}/`} className="group block" data-cursor="view">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-mist shadow-soft transition-shadow duration-500 group-hover:shadow-lift">
          <ProjectMedia p={p} parallax={0} />
          <span className="absolute left-4 top-4 z-[2] rounded-full bg-white/85 px-3 py-1 text-[13px] font-semibold tabular-nums text-ink backdrop-blur-md">{String(i + 1).padStart(2, "0")}</span>
          <span className="absolute bottom-4 right-4 z-[2] grid size-12 translate-y-2 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-5" strokeWidth={1.8} />
          </span>
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-3 px-1">
          <h3 className="text-[22px] font-bold tracking-[-0.02em]">{p.name}</h3>
          <span className="text-[14px] text-muted">{t(categoryLabel(p))}</span>
        </div>
      </Link>
    </motion.div>
  );
}

/** Mobile : carrousel natif à glisser, avec aimantation et flèches. */
function SwipeCarousel({ force = false }: { force?: boolean }) {
  const { t, lang } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const w = card ? card.offsetWidth + 16 : 1;
    setActive(Math.round(el.scrollLeft / w));
  };
  const go = (d: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.children[Math.max(0, Math.min(PROJECTS.length - 1, active + d))] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  return (
    <section className={`py-20 ${force ? "" : "md:hidden"}`} aria-label="Portfolio">
      <div className="container-rb mb-8">
        <Heading />
      </div>
      <div
        ref={ref}
        onScroll={onScroll}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-2"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        tabIndex={0}
      >
        {PROJECTS.map((p, i) => (
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 160, damping: 22, delay: Math.min(i, 3) * 0.06 }}
            className="w-[78vw] max-w-[360px] shrink-0 snap-start"
          >
            <Link href={`/projets/${p.slug}/`} className="block active:scale-[0.98] transition-transform">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-mist">
                <ProjectCover p={p} />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-3 px-1">
                <h3 className="text-[20px] font-bold tracking-[-0.02em]">{p.name}</h3>
                <span className="text-[13.5px] text-muted">{t(categoryLabel(p))}</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
      <div className="container-rb mt-6 flex items-center justify-between">
        <div className="flex gap-1.5" aria-hidden>
          {PROJECTS.map((p, i) => (
            <span key={p.slug} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-azure" : "w-1.5 bg-black/15"}`} />
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} aria-label={lang === "fr" ? "Projet précédent" : "Previous project"} className="grid size-11 place-items-center rounded-full bg-mist text-ink transition active:scale-90 disabled:opacity-40" disabled={active === 0}>
            <ArrowLeft className="size-5" strokeWidth={1.8} />
          </button>
          <button onClick={() => go(1)} aria-label={lang === "fr" ? "Projet suivant" : "Next project"} className="grid size-11 place-items-center rounded-full bg-ink text-white transition active:scale-90 disabled:opacity-40" disabled={active === PROJECTS.length - 1}>
            <ArrowRight className="size-5" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </section>
  );
}
