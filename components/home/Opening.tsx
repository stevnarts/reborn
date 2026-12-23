"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { COMMON, HOME } from "@/lib/content";
import { FEATURED, getProject, type Project } from "@/lib/projects";
import { Pill, Rise } from "../ui";
import { useCalm } from "../motion";
import { ProjectCard } from "../ProjectVisuals";

const AzureField = dynamic(() => import("./AzureField"), { ssr: false });

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/**
 * Ouverture de l'accueil, d'un seul geste de défilement :
 * la photo plein écran, le point azur du titre qui grandit jusqu'à remplir l'écran, la phrase qui s'y allume,
 * puis les projets qui viennent s'empiler par-dessus.
 */
export default function Opening() {
  const calm = useCalm();
  const runway = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: runway, offset: ["start end", "end end"] });
  const { scrollYProgress: covered } = useScroll({ target: runway, offset: ["end end", "end start"] });
  const list = FEATURED.map((slug) => getProject(slug)!);

  return (
    <>
      <section className="relative bg-azure">
        <Stage p={p} covered={covered} calm={calm} />
        <div ref={runway} aria-hidden className={calm ? "hidden" : "h-[170svh]"} />
        <ProjectsTitle />
        {list.map((project, i) => (
          <Card key={project.slug} p={project} last={i === list.length - 1} calm={calm} />
        ))}
      </section>
      <AllProjects />
    </>
  );
}

function ProjectsTitle() {
  const { t } = useLang();
  return <h2 className="sr-only">{t(HOME.featured)}</h2>;
}

function AllProjects() {
  const { t } = useLang();
  return (
    <div data-theme="azure" className="flex justify-center bg-azure pb-[clamp(64px,7vw,120px)] pt-[clamp(52px,6vw,104px)]">
      <Pill href="/projets/">{t(HOME.allProjects)}</Pill>
    </div>
  );
}

/* ───────────── La photo, le point, la phrase ───────────── */

type Spot = { x: number; y: number; r: number; far: number };

function Stage({ p, covered, calm }: { p: MotionValue<number>; covered: MotionValue<number>; calm: boolean }) {
  const { t, lang } = useLang();
  const stage = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const [spot, setSpot] = useState<Spot>({ x: 0, y: 0, r: 0, far: 0 });

  // Place exacte du point du titre dans l'écran (mesures de mise en page, sans l'animation d'arrivée)
  useEffect(() => {
    const measure = () => {
      const box = stage.current;
      const el = dot.current;
      if (!box || !el) return;
      let x = el.offsetWidth / 2;
      let y = el.offsetHeight / 2;
      for (let n: HTMLElement | null = el; n && n !== box; n = n.offsetParent as HTMLElement | null) {
        x += n.offsetLeft;
        y += n.offsetTop;
      }
      const far = Math.hypot(Math.max(x, box.offsetWidth - x), Math.max(y, box.offsetHeight - y));
      setSpot({ x, y, r: el.offsetWidth / 2, far });
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    if (stage.current) ro.observe(stage.current);
    return () => ro.disconnect();
  }, [lang]);

  const zoom = useTransform(p, [0, 0.42], [1, 1.07]);
  const clipPath = useTransform(p, (v) => {
    const k = Math.min(1, v / 0.42) ** 2;
    return `circle(${spot.r + (spot.far + 4 - spot.r) * k}px at ${spot.x}px ${spot.y}px)`;
  });
  const visibility = useTransform(p, (v) => (v > 0.001 ? "visible" : "hidden"));

  return (
    <>
      <div ref={stage} data-theme="dark" data-still={calm ? undefined : ""} className={`${calm ? "relative h-[100svh]" : "sticky top-0 h-[100lvh]"} overflow-hidden bg-ink text-white`}>
        <motion.div style={{ scale: calm ? 1 : zoom }} className="absolute inset-0 origin-bottom">
          <picture>
            <source media="(max-aspect-ratio: 3/4)" srcSet="/projets/etape-rose/hero-mobile.webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projets/etape-rose/hero-large.webp" alt={t(HOME.photo)} fetchPriority="high" className="settle h-full w-full origin-bottom object-cover object-bottom short:object-top" />
          </picture>
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.5),transparent_40%),linear-gradient(0deg,rgba(10,10,10,0.92)_4%,rgba(10,10,10,0.62)_20%,transparent_42%)] sm:bg-[linear-gradient(180deg,rgba(10,10,10,0.5),transparent_40%),linear-gradient(0deg,rgba(10,10,10,0.5),transparent_30%)]" />

        <div className="absolute inset-x-0 top-0 flex h-[100svh] flex-col justify-between px-[clamp(20px,2.8vw,48px)] pb-[clamp(20px,2.8vw,40px)] pt-[clamp(84px,7.4vw,124px)]">
          <h1 className="-ml-[0.04em] text-[min(14.6vw,15svh)] font-medium leading-[0.98] tracking-[-0.055em] md:text-[min(12.6vw,10svh)] wide:whitespace-nowrap wide:text-[6.55vw]">
            {HOME.title.map((part, i) => (
              <span key={i} className="block wide:inline">
                <Rise text={t(part)} delay={0.15 + i * 0.12} dot={i === HOME.title.length - 1} dotRef={i === HOME.title.length - 1 ? dot : undefined} />
                {i < HOME.title.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
            <p className="appear max-w-[17em] text-body leading-[1.45] text-balance sm:max-w-[11em]" style={delay(0.9)}>
              {t(HOME.intro)}
            </p>
            <span className="appear" style={delay(1)}>
              <Pill href="/projets/" tone="white">
                {t(HOME.seeWork)}
              </Pill>
            </span>
          </div>
        </div>

        {!calm && (
          <motion.div data-theme="azure" data-still="" style={{ clipPath, visibility }} className="absolute inset-0 bg-azure">
            <AzureField active={() => p.get() > 0 && covered.get() < 1} />
            <Statement p={p} />
          </motion.div>
        )}
      </div>
      {calm && (
        <div data-theme="azure" className="relative h-[100svh] bg-azure text-white">
          <Statement />
        </div>
      )}
    </>
  );
}

function Statement({ p }: { p?: MotionValue<number> }) {
  const { t } = useLang();
  return (
    <div className="absolute inset-x-0 top-0 flex h-[100svh] flex-col justify-between px-[clamp(20px,2.8vw,48px)] pb-[clamp(24px,3.4vw,56px)] pt-[clamp(84px,7.4vw,124px)]">
      <h2 className="-ml-[0.04em] text-[min(14.6vw,11svh)] font-medium leading-[0.98] tracking-[-0.055em] text-white md:text-[min(9.8vw,17svh)]">
        {HOME.statement.map((line, i) => (
          <Line key={i} p={p} at={0.42 + i * 0.12}>
            {t(line)}
          </Line>
        ))}
      </h2>
      <Line p={p} at={0.76} dim={0} className="max-w-[22em] pr-16 text-lead font-medium text-ink sm:pr-0">
        {t(HOME.promise)}
      </Line>
    </div>
  );
}

function Line({ p, at, dim = 0.3, className = "", children }: { p?: MotionValue<number>; at: number; dim?: number; className?: string; children: React.ReactNode }) {
  return p ? (
    <LitLine p={p} at={at} dim={dim} className={className}>
      {children}
    </LitLine>
  ) : (
    <span className={`block ${className}`}>{children}</span>
  );
}

function LitLine({ p, at, dim, className, children }: { p: MotionValue<number>; at: number; dim: number; className: string; children: React.ReactNode }) {
  // Rien n'apparaît tant que le point n'a pas presque rempli l'écran
  const opacity = useTransform(p, [0.3, 0.4, at, at + 0.1], [0, dim, dim, 1]);
  return (
    <motion.span style={{ opacity }} className={`block ${className}`}>
      {children}
    </motion.span>
  );
}

/* ───────────── Les projets qui s'empilent ───────────── */

/** Un projet par écran : il se fige, puis recule et s'assombrit pendant que le suivant le recouvre. */
function Card({ p, last, calm }: { p: Project; last: boolean; calm: boolean }) {
  const { t } = useLang();
  const end = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: end, offset: ["start end", "start start"] });
  // Des fonctions, pas des plages : avec un repère sans hauteur, l'accélération native de Motion saute à la fin
  const scale = useTransform(scrollYProgress, (v) => 1 - 0.07 * v);
  const shade = useTransform(scrollYProgress, (v) => 0.6 * v);
  const still = calm || last;

  return (
    <>
      <div className={`${calm ? "relative" : "sticky top-0"} h-[100svh] p-2 md:p-3`}>
        <motion.div style={{ scale: still ? 1 : scale }} className="h-full origin-top">
          <ProjectCard p={p} as="h3" text={t(p.tagline)} action={t(COMMON.viewProject)} still={!still} className="h-full">
            {!still && <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-ink" />}
          </ProjectCard>
        </motion.div>
      </div>
      <div ref={end} aria-hidden />
    </>
  );
}
