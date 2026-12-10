"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Quote } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { HOME, CTA_LABEL } from "@/lib/content";
import { PROJECTS, FEATURED } from "@/lib/projects";
import { SERVICES } from "@/lib/services";
import { Pill, Reveal, SectionHeading, Eyebrow } from "../ui";
import ServiceIcon from "../ServiceIcon";
import CtaBlock from "../CtaBlock";
import { VelocityMarquee } from "../motion";
import StackedProjects from "../StackedProjects";
import ProjectsCarousel from "../ProjectsCarousel";

const HeroScene = dynamic(() => import("../HeroScene"), { ssr: false });

export default function HomeView() {
  return (
    <>
      <Hero />
      <Trust />
      <Featured />
      <ProjectsCarousel />
      <ServicesPreview />
      <Manifesto />
      <Stats />
      <Testimonials />
      <CtaBlock title={HOME.finalCta} sub={HOME.finalCtaSub} />
    </>
  );
}

function Hero() {
  const { t } = useLang();
  const title = t(HOME.title);
  const words = title.split(" ");
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const blobScale = useTransform(scrollYProgress, [0, 1], [1, 1.45]);
  const blobY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-28 md:items-center md:pb-16 md:pt-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_45%,rgba(0,150,255,0.10),transparent_70%)]" />
      <motion.div style={reduce ? undefined : { scale: blobScale, y: blobY }} className="absolute inset-0">
      <div className="absolute left-1/2 top-[60px] h-[min(26svh,66vw)] w-[100vw] -translate-x-1/2 md:left-auto md:translate-x-0 md:right-[-6%] md:top-1/2 md:h-[min(52vw,720px)] md:w-[min(52vw,720px)] md:-translate-y-1/2">
        <HeroScene />
      </div>
      </motion.div>
      <motion.div style={reduce ? undefined : { scale: contentScale, y: contentY, opacity: contentOpacity }} className="container-rb relative origin-left">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <Eyebrow>{t(HOME.eyebrow)}</Eyebrow>
        </motion.div>
        <h1 key={title} className="max-w-[11ch] text-[clamp(52px,10.5vw,132px)] font-extrabold leading-[0.93] tracking-[-0.055em] text-ink">
          {words.map((w, i) => (
            <motion.span
              key={i}
              className="mr-[0.22em] inline-block"
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.15 + i * 0.07 }}
            >
              {i === words.length - 1 ? (
                <>
                  {w.replace(/\.$/, "")}
                  <span className="text-azure">.</span>
                </>
              ) : (
                w
              )}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="mt-7 max-w-xl text-[18px] leading-relaxed text-graphite md:text-[20px]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
        >
          {t(HOME.subtitle)}
        </motion.p>
        <motion.div
          className="mt-9 flex flex-col gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
        >
          <Pill href="/projets/" variant="dark" size="lg">
            {t(HOME.seeWork)}
          </Pill>
          <Pill href="/demarrer-un-projet/" variant="azure" size="lg" icon>
            {t(CTA_LABEL)}
          </Pill>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Trust() {
  const { t } = useLang();
  return (
    <section className="border-y border-black/[0.05] bg-white py-10 md:py-14" aria-labelledby="trust-title">
      <div className="container-rb">
        <h2 id="trust-title" className="mb-8 text-center text-[14px] font-semibold uppercase tracking-[0.14em] text-muted">
          {t(HOME.trust)}
        </h2>
      </div>
      <VelocityMarquee className="[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        {PROJECTS.map((p) => (
          <span key={p.slug} className="flex items-center whitespace-nowrap pr-12 text-[26px] font-bold tracking-[-0.03em] text-[#b7bcc4] md:pr-20 md:text-[34px]">
            {p.name}
            <span className="ml-12 size-2 rounded-full bg-azure/40 md:ml-20" />
          </span>
        ))}
      </VelocityMarquee>
    </section>
  );
}

function Featured() {
  const { t } = useLang();
  const list = FEATURED.map((slug) => PROJECTS.find((p) => p.slug === slug)!);
  return (
    <section className="container-rb pt-24 md:pt-36">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading title={t(HOME.featured)} sub={t(HOME.featuredSub)} className="!mb-0" />
        <Reveal>
          <Pill href="/projets/" variant="ghost" icon>
            {t(HOME.allProjects)}
          </Pill>
        </Reveal>
      </div>
      <StackedProjects projects={list} />
    </section>
  );
}

function ServicesPreview() {
  const { t } = useLang();
  const list = ["strategie", "identite", "naming", "digital"].map((id) => SERVICES.find((s) => s.id === id)!);
  return (
    <section className="bg-mist py-24 md:py-36">
      <div className="container-rb">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading title={t(HOME.servicesTitle)} sub={t(HOME.servicesSub)} className="!mb-0" />
          <Reveal>
            <Pill href="/services/" variant="light" icon>
              {t(HOME.allServices)}
            </Pill>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {list.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.06}>
              <Link
                href={`/services/#${s.id}`}
                className="group flex h-full flex-col rounded-[24px] bg-white p-7 shadow-soft transition-all duration-500 ease-[var(--ease-ios)] hover:-translate-y-1.5 hover:shadow-lift active:scale-[0.98]"
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-azure/10 text-azure transition-colors duration-500 group-hover:bg-azure group-hover:text-white">
                  <ServiceIcon name={s.icon} />
                </span>
                <h3 className="mt-8 text-[21px] font-semibold tracking-[-0.02em]">{t(s.title)}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{t(s.short)}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-[14.5px] font-semibold text-ink transition-colors group-hover:text-azure">
                  {t({ fr: "Découvrir", en: "Discover" })}
                  <ArrowUpRight className="size-4" strokeWidth={2} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  const { t } = useLang();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = t(HOME.manifesto).split(" ");
  return (
    <section className="container-rb py-24 md:py-40">
      <Reveal>
        <Eyebrow>{t(HOME.manifestoLabel)}</Eyebrow>
      </Reveal>
      <p ref={ref} className="max-w-5xl text-[clamp(28px,4.4vw,56px)] font-bold leading-[1.15] tracking-[-0.035em]">
        {words.map((w, i) => (
          <Word key={`${w}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </p>
    </section>
  );
}

function Word({ children, progress, range }: { children: string; progress: ReturnType<typeof useScroll>["scrollYProgress"]; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val}
      <span className="text-azure">{suffix}</span>
    </span>
  );
}

function Stats() {
  const { t } = useLang();
  return (
    <section className="container-rb pb-24 md:pb-36">
      <h2 className="sr-only">{t(HOME.statsTitle)}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {HOME.stats.map((s, i) => (
          <Reveal key={i} delay={i * 0.08} className="rounded-[24px] bg-mist p-8 md:p-10">
            <p className="text-[clamp(64px,8vw,104px)] font-extrabold leading-none tracking-[-0.05em]">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-3 text-[17px] font-medium text-graphite">{t(s.label)}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const { t } = useLang();
  return (
    <section className="bg-mist py-24 md:py-36">
      <div className="container-rb">
        <SectionHeading title={t(HOME.testimonialsTitle)} />
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {HOME.testimonials.map((item, i) => (
            <Reveal key={i} delay={i * 0.08} className="w-[85%] shrink-0 snap-center md:w-auto">
              <figure className="flex h-full flex-col rounded-[24px] bg-white p-8 shadow-soft">
                <Quote className="size-8 text-azure" strokeWidth={1.5} />
                <blockquote className="mt-5 flex-1 text-[17px] leading-relaxed text-ink">« {t(item.quote)} »</blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-ink text-[15px] font-semibold text-white">
                    {item.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold">{item.name}</span>
                    <span className="block text-[14px] text-muted">{t(item.role)}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
