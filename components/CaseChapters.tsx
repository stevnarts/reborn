"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Bookmark, CircleUserRound, Clapperboard, Grid3x3, Heart, House, MessageCircle, Search, Send, SquarePlus } from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { Chapter, Project, Shot } from "@/lib/projects";
import { Reveal, SafeImg } from "./ui";
import { ProgressBar, RevealText } from "./motion";
import { BrandPalette } from "./ProjectVisuals";

/** Chapitres d'une étude de cas (affiches, portraits, réseaux sociaux, système graphique). */
export default function CaseChapters({ p }: { p: Project }) {
  if (!p.chapters?.length) return null;
  return (
    <>
      {p.chapters.map((c, i) => {
        if (c.kind === "posters") return <PosterRail key={i} c={c} />;
        if (c.kind === "portraits") return <Portraits key={i} c={c} />;
        if (c.kind === "feed") return <Feed key={i} c={c} p={p} />;
        return <Details key={i} c={c} p={p} />;
      })}
    </>
  );
}

function ChapterHeading({ c, dark = false, className = "" }: { c: Chapter; dark?: boolean; className?: string }) {
  const { t } = useLang();
  return (
    <div className={`max-w-2xl ${className}`}>
      <Reveal>
        <p className={`mb-4 inline-flex items-center gap-2 text-[14px] font-semibold ${dark ? "text-white/75" : "text-azure"}`}>
          <span className="size-1.5 rounded-full bg-azure" />
          {t(c.kicker)}
        </p>
      </Reveal>
      <RevealText text={t(c.title)} className={`text-[clamp(34px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.035em] ${dark ? "text-white" : "text-ink"}`} />
      <Reveal delay={0.12}>
        <p className={`mt-4 text-[17px] leading-relaxed md:text-[19px] ${dark ? "text-white/65" : "text-muted"}`}>{t(c.text)}</p>
      </Reveal>
    </div>
  );
}

function Caption({ s, dark = false }: { s: Shot; dark?: boolean }) {
  const { t } = useLang();
  if (!s.caption) return null;
  return (
    <figcaption className="mt-4 px-1">
      <p className={`text-[16px] font-semibold tracking-[-0.01em] md:text-[17px] ${dark ? "text-white" : "text-ink"}`}>{t(s.caption)}</p>
      {s.sub && <p className={`mt-0.5 text-[14px] ${dark ? "text-white/55" : "text-muted"}`}>{t(s.sub)}</p>}
    </figcaption>
  );
}

/* ───────────── Chapitre « affiches » : défilement horizontal sur fond noir ───────────── */

function PosterRail({ c }: { c: Chapter }) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  return (
    <section data-theme="dark" className="relative bg-ink text-white" aria-label={t(c.title)}>
      {reduce ? <SwipePosters c={c} desktop /> : <PinnedPosters c={c} />}
      <SwipePosters c={c} />
    </section>
  );
}

/** Ordinateur : la section se fige et le défilement vertical fait glisser les affiches. */
function PinnedPosters({ c }: { c: Chapter }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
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

  return (
    <div ref={section} className="relative hidden md:block" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-[72px]">
        <div className="container-rb mb-8">
          <ChapterHeading c={c} dark />
        </div>
        <motion.div ref={track} style={{ x, paddingLeft: "max(32px, calc((100vw - 1200px) / 2 + 32px))" }} className="flex w-max items-start gap-6 pr-[8vw]">
          {c.items.map((s, i) => (
            <PosterCard key={s.src} s={s} i={i} n={c.items.length} progress={scrollYProgress} />
          ))}
        </motion.div>
        <div className="container-rb mt-8">
          <ProgressBar progress={progress} dark />
        </div>
      </div>
    </div>
  );
}

function PosterCard({ s, i, n, progress }: { s: Shot; i: number; n: number; progress: MotionValue<number> }) {
  const { t } = useLang();
  const center = n > 1 ? i / (n - 1) : 0.5;
  const scale = useTransform(progress, [center - 0.3, center, center + 0.3], [0.92, 1, 0.92]);
  return (
    <motion.figure style={{ scale, width: "max(220px, min(28vw, 400px, calc((100vh - 470px) * 0.8)))" }} className="shrink-0 origin-bottom">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-white/[0.06] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.7)]">
        <SafeImg src={s.src} alt={t(s.alt)} />
      </div>
      <Caption s={s} dark />
    </motion.figure>
  );
}

/** Mobile (et mouvements réduits) : carrousel natif à glisser, avec aimantation. */
function SwipePosters({ c, desktop = false }: { c: Chapter; desktop?: boolean }) {
  const { t, lang } = useLang();
  return (
    <div className={`${desktop ? "hidden md:block" : "md:hidden"} py-20`}>
      <div className="container-rb mb-8">
        <ChapterHeading c={c} dark />
      </div>
      <div
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: "max(20px, calc((100vw - 1200px) / 2 + 32px))", scrollPaddingInline: "max(20px, calc((100vw - 1200px) / 2 + 32px))" }}
      >
        {c.items.map((s) => (
          <figure key={s.src} className="w-[72vw] max-w-[340px] shrink-0 snap-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-white/[0.06]">
              <SafeImg src={s.src} alt={t(s.alt)} />
            </div>
            <Caption s={s} dark />
          </figure>
        ))}
      </div>
      <p className="container-rb mt-5 text-[13.5px] text-white/45">
        {lang === "fr" ? `Fais glisser pour voir les ${c.items.length} affiches` : `Swipe to see all ${c.items.length} posters`}
      </p>
    </div>
  );
}

/* ───────────── Chapitre « portraits » : mosaïque façon iOS ───────────── */

function Portraits({ c }: { c: Chapter }) {
  const { t } = useLang();
  return (
    <section className="container-rb py-20 md:py-28">
      <ChapterHeading c={c} className="mb-10 md:mb-14" />
      <div className="grid grid-flow-dense grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {c.items.map((s, i) => (
          <Reveal key={s.src} delay={(i % 4) * 0.05} className={s.big ? "col-span-2 row-span-2" : ""}>
            <figure className={`group relative overflow-hidden rounded-[22px] bg-mist md:rounded-[26px] ${s.big ? "aspect-[4/5] md:aspect-auto md:h-full" : "aspect-[4/5]"}`}>
              <SafeImg
                src={s.src}
                alt={t(s.alt)}
                className="transition-transform duration-[900ms] ease-[var(--ease-ios)] group-hover:scale-[1.04]"
                style={{ objectPosition: s.position || "50% 28%" }}
              />
              {s.caption && (
                <figcaption className="glass absolute bottom-3 left-3 rounded-full px-3 py-1 text-[13px] font-semibold text-ink md:bottom-4 md:left-4 md:px-3.5 md:py-1.5 md:text-[14px]">
                  {t(s.caption)}
                </figcaption>
              )}
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Chapitre « feed » : mise en situation sur téléphone ───────────── */

function Feed({ c, p }: { c: Chapter; p: Project }) {
  const post = c.post ?? c.items[0];
  return (
    <section className="overflow-hidden bg-mist py-20 md:py-28">
      <div className="container-rb grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
        <ChapterHeading c={c} />
        <div className="flex items-start justify-center gap-5 md:gap-6">
          <Reveal>
            <Phone>
              <ProfileScreen c={c} p={p} />
            </Phone>
          </Reveal>
          <Reveal delay={0.12} className="hidden sm:block md:mt-16">
            <Phone>
              <PostScreen c={c} s={post} p={p} />
            </Phone>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-[min(76vw,272px)] rounded-[46px] bg-[#0b0b0b] p-[10px] shadow-[0_40px_80px_-30px_rgba(10,10,10,0.45)] md:w-[260px] lg:w-[272px]">
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[36px] bg-white">
        <span aria-hidden className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[76px] -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  );
}

function Avatar({ c, p, size }: { c: Chapter; p: Project; size: "sm" | "lg" }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-full ring-1 ring-black/10 ${size === "lg" ? "size-16" : "size-8"}`} style={{ background: p.brand.bg }}>
      {c.avatar && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={c.avatar} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" decoding="async" />
      )}
    </span>
  );
}

/** Barre d'onglets générique en bas de l'écran (décor, sans lien) */
function TabBar() {
  const icons = [House, Search, SquarePlus, Clapperboard, CircleUserRound];
  return (
    <div aria-hidden className="mt-auto flex shrink-0 items-center justify-around border-t border-black/[0.06] bg-white px-2 pb-4 pt-2.5 text-ink">
      {icons.map((Icon, i) => (
        <Icon key={i} className="size-[19px]" strokeWidth={1.8} />
      ))}
    </div>
  );
}

function ProfileScreen({ c, p }: { c: Chapter; p: Project }) {
  const { t } = useLang();
  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 flex-col items-center gap-2 px-4 pb-3 pt-11">
        <Avatar c={c} p={p} size="lg" />
        <p className="text-[13.5px] font-semibold text-ink">{p.name}</p>
      </div>
      <div aria-hidden className="flex shrink-0 justify-center border-b border-black/[0.06] pb-2 text-ink">
        <Grid3x3 className="size-[17px]" strokeWidth={1.8} />
      </div>
      <div className="min-h-0 flex-1 overflow-hidden pt-[2px]">
        <div className="grid grid-cols-3 gap-[2px]">
          {c.items.slice(0, 9).map((s) => (
            <div key={s.src} className="relative aspect-[4/5] bg-mist">
              <SafeImg src={s.src} alt={t(s.alt)} />
            </div>
          ))}
        </div>
      </div>
      <TabBar />
    </div>
  );
}

function PostScreen({ c, s, p }: { c: Chapter; s: Shot; p: Project }) {
  const { t } = useLang();
  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center gap-2.5 px-3.5 pb-3 pt-11">
        <Avatar c={c} p={p} size="sm" />
        <p className="truncate text-[13px] font-semibold text-ink">{p.name}</p>
      </div>
      <div className="relative aspect-[4/5] shrink-0 bg-mist">
        <SafeImg src={s.src} alt={t(s.alt)} />
      </div>
      <div className="flex shrink-0 items-center gap-4 px-3.5 pb-1.5 pt-3 text-ink" aria-hidden>
        <Heart className="size-[22px]" strokeWidth={1.8} />
        <MessageCircle className="size-[22px]" strokeWidth={1.8} />
        <Send className="size-[22px]" strokeWidth={1.8} />
        <Bookmark className="ml-auto size-[22px]" strokeWidth={1.8} />
      </div>
      {s.caption && <p className="shrink-0 px-3.5 text-[12.5px] leading-snug text-ink">{t(s.caption)}</p>}
      <TabBar />
    </div>
  );
}

/* ───────────── Chapitre « détails » : signatures du système graphique ───────────── */

function Details({ c, p }: { c: Chapter; p: Project }) {
  const { t, lang } = useLang();
  const strips = c.items.filter((s) => !s.big);
  const tall = c.items.find((s) => s.big);
  const thin = (r?: string) => {
    const [w, h] = (r || "1 / 1").split("/").map((v) => parseFloat(v));
    return w / h > 8;
  };
  return (
    <section className="container-rb py-20 md:py-28">
      <ChapterHeading c={c} className="mb-10 md:mb-14" />
      <div className="grid gap-5 md:grid-cols-3">
        <div className="flex flex-col gap-5 md:col-span-2">
          {strips.map((s, i) => (
            <Reveal key={s.src} delay={i * 0.05}>
              <figure>
                <div className={`overflow-hidden bg-mist ${thin(s.ratio) ? "rounded-[8px]" : "rounded-[20px]"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt={t(s.alt)} loading="lazy" decoding="async" className="block h-auto w-full" style={{ aspectRatio: s.ratio }} />
                </div>
                {s.caption && <figcaption className="mt-2.5 px-1 text-[14px] text-muted">{t(s.caption)}</figcaption>}
              </figure>
            </Reveal>
          ))}
        </div>
        {tall && (
          <Reveal delay={0.08} className="md:h-full">
            {/* Sur ordinateur, le visuel vertical s'étire sur toute la hauteur de la colonne de détails */}
            <figure className="flex h-full flex-col">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-mist md:aspect-auto md:min-h-[360px] md:flex-1">
                <SafeImg src={tall.src} alt={t(tall.alt)} style={{ objectPosition: tall.position || "50% 45%" }} />
              </div>
              {tall.caption && <figcaption className="mt-2.5 px-1 text-[14px] text-muted">{t(tall.caption)}</figcaption>}
            </figure>
          </Reveal>
        )}
      </div>
      <Reveal delay={0.1} className="mt-5">
        <div className="relative h-28 overflow-hidden rounded-[24px] md:h-32">
          <BrandPalette p={p} />
        </div>
        <p className="mt-2.5 px-1 text-[14px] text-muted">{lang === "fr" ? "Palette de la saison" : "Season palette"}</p>
      </Reveal>
    </section>
  );
}
