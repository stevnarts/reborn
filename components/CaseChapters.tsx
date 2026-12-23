"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Bookmark, CircleUserRound, Clapperboard, Grid3x3, Heart, House, MessageCircle, Search, Send, SquarePlus } from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { Chapter, Project, Shot } from "@/lib/projects";
import { useCalm } from "./motion";
import { BrandPalette } from "./ProjectVisuals";
import { SafeImg } from "./ui";

/** Chapitres d'une étude de cas (affiches, portraits, réseaux sociaux, système graphique), de `from` à `to` non compris. */
export default function CaseChapters({ p, from = 0, to }: { p: Project; from?: number; to?: number }) {
  return p.chapters?.slice(from, to).map((c) => {
    if (c.kind === "posters") return <Posters key={c.kind} c={c} />;
    if (c.kind === "portraits") return <Portraits key={c.kind} c={c} />;
    if (c.kind === "feed") return <Feed key={c.kind} c={c} p={p} />;
    return <Details key={c.kind} c={c} p={p} />;
  });
}

function Heading({ c, dark = false }: { c: Chapter; dark?: boolean }) {
  const { t } = useLang();
  return (
    <>
      <h2 className="text-title text-balance">{t(c.title)}</h2>
      <p className={`mt-5 max-w-[34em] text-lead ${dark ? "text-white/70" : "text-graphite"}`}>{t(c.text)}</p>
    </>
  );
}

/* ───────────── Affiches ───────────── */

function Posters({ c }: { c: Chapter }) {
  const { t } = useLang();
  const calm = useCalm();
  return (
    <section data-theme="dark" className="bg-ink text-white" aria-label={t(c.title)}>
      <div className="wrap pt-[clamp(96px,12vw,200px)]">
        <Heading c={c} dark />
      </div>
      {!calm && <PinnedPosters c={c} />}
      {/* Mobile, ou mouvements réduits : la rangée se fait glisser au doigt */}
      <div className={`no-scrollbar snap-x snap-mandatory scroll-px-5 overflow-x-auto pb-[clamp(96px,12vw,200px)] pt-12 md:scroll-px-[2.8vw] ${calm ? "" : "md:hidden"}`} tabIndex={0} role="group" aria-label={t(c.title)}>
        <div className="flex w-max gap-3 px-5 md:px-[2.8vw]">
          {c.items.map((s) => (
            <Poster key={s.src} s={s} className="w-[78vw] max-w-[420px] snap-start" />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Ordinateur : l'écran se fige, et les affiches passent en grand pendant que la page défile. */
function PinnedPosters({ c }: { c: Chapter }) {
  const section = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const measure = () => row.current && setRun(Math.max(0, row.current.scrollWidth - document.documentElement.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    if (row.current) ro.observe(row.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -run * v);

  return (
    <div ref={section} className="hidden md:block" style={{ height: `calc(100svh + ${run}px)` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pt-14">
        <motion.div ref={row} style={{ x }} className="flex w-max gap-3 px-[clamp(20px,2.8vw,48px)]">
          {c.items.map((s) => (
            <Poster key={s.src} s={s} className="w-[min(58svh,40vw)]" />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function Poster({ s, className }: { s: Shot; className: string }) {
  const { t } = useLang();
  return (
    <figure className={`shrink-0 ${className}`}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-white/[0.06]">
        <SafeImg src={s.src} alt={t(s.alt)} />
      </div>
      {s.caption && (
        <figcaption className="mt-4 leading-[1.45]">
          <span className="block text-body font-medium">{t(s.caption)}</span>
          {s.sub && <span className="block text-small text-white/65">{t(s.sub)}</span>}
        </figcaption>
      )}
    </figure>
  );
}

/* ───────────── Portraits ───────────── */

function Portraits({ c }: { c: Chapter }) {
  const { t } = useLang();
  return (
    <section className="wrap section" aria-label={t(c.title)}>
      <Heading c={c} />
      <ul className="mt-[clamp(32px,4vw,72px)] grid grid-flow-dense grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {c.items.map((s) => (
          <li key={s.src} className={`relative overflow-hidden rounded-[18px] bg-[#2a2a2c] md:rounded-[22px] ${s.big ? "col-span-2 row-span-2 aspect-[4/5] md:aspect-auto" : "aspect-[4/5]"}`}>
            <SafeImg src={s.src} alt={t(s.alt)} position={s.position || "50% 28%"} />
            {s.caption && (
              <p className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(10,10,10,0.62),transparent)] px-4 pb-3.5 pt-10 text-body font-medium leading-tight text-white md:px-5 md:pb-4" aria-hidden>
                {t(s.caption)}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────────── Mise en situation sur téléphone ───────────── */

function Feed({ c, p }: { c: Chapter; p: Project }) {
  const { t } = useLang();
  return (
    <section className="overflow-hidden bg-mist" aria-label={t(c.title)}>
      <div className="wrap section grid items-center gap-x-6 gap-y-16 lg:grid-cols-2">
        <div>
          <Heading c={c} />
        </div>
        <div className="flex items-start justify-center gap-4 md:gap-7">
          <Phone>
            <ProfileScreen c={c} p={p} />
          </Phone>
          <Phone className="hidden sm:block sm:mt-20">
            <PostScreen c={c} s={c.post ?? c.items[0]} p={p} />
          </Phone>
        </div>
      </div>
    </section>
  );
}

function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative w-[min(78vw,292px)] rounded-[48px] bg-ink p-[10px] ${className}`}>
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[38px] bg-white">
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
        <img src={c.avatar} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" decoding="async" draggable={false} />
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
        <p className="text-[14px] font-medium">{p.name}</p>
      </div>
      <div aria-hidden className="flex shrink-0 justify-center border-b border-black/[0.06] pb-2">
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
        <p className="truncate text-[13.5px] font-medium">{p.name}</p>
      </div>
      <div className="relative aspect-[4/5] shrink-0 bg-mist">
        <SafeImg src={s.src} alt={t(s.alt)} />
      </div>
      <div className="flex shrink-0 items-center gap-4 px-3.5 pb-1.5 pt-3" aria-hidden>
        <Heart className="size-[22px]" strokeWidth={1.8} />
        <MessageCircle className="size-[22px]" strokeWidth={1.8} />
        <Send className="size-[22px]" strokeWidth={1.8} />
        <Bookmark className="ml-auto size-[22px]" strokeWidth={1.8} />
      </div>
      {s.caption && <p className="shrink-0 px-3.5 text-[13px] leading-snug">{t(s.caption)}</p>}
      <TabBar />
    </div>
  );
}

/* ───────────── Détails du système graphique ───────────── */

/** Un bandeau très étroit garde des angles presque droits. */
const isThin = (ratio = "1 / 1") => {
  const [w, h] = ratio.split("/").map(parseFloat);
  return w / h > 8;
};

function Details({ c, p }: { c: Chapter; p: Project }) {
  const { t, lang } = useLang();
  const strips = c.items.filter((s) => !s.big);
  const tall = c.items.find((s) => s.big);
  return (
    <section className="wrap section" aria-label={t(c.title)}>
      <Heading c={c} />
      <div className="mt-[clamp(32px,4vw,72px)] grid gap-x-3 gap-y-8 md:grid-cols-3">
        <div className="flex flex-col gap-8 md:col-span-2">
          {strips.map((s) => (
            <figure key={s.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={t(s.alt)} loading="lazy" decoding="async" draggable={false} className={`block h-auto w-full bg-mist ${isThin(s.ratio) ? "rounded-[6px]" : "rounded-[18px] md:rounded-[22px]"}`} style={{ aspectRatio: s.ratio }} />
              {s.caption && <figcaption className="mt-3 text-small text-muted">{t(s.caption)}</figcaption>}
            </figure>
          ))}
        </div>
        {tall && (
          /* Sur ordinateur, le visuel vertical s'étire sur toute la hauteur de la colonne de détails */
          <figure className="flex h-full flex-col">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-mist md:aspect-auto md:min-h-[360px] md:flex-1 md:rounded-[22px]">
              <SafeImg src={tall.src} alt={t(tall.alt)} position={tall.position || "50% 45%"} />
            </div>
            {tall.caption && <figcaption className="mt-3 text-small text-muted">{t(tall.caption)}</figcaption>}
          </figure>
        )}
      </div>
      <figure className="mt-8">
        <div className="relative h-32 overflow-hidden rounded-[18px] md:h-44 md:rounded-[22px]">
          <BrandPalette p={p} />
        </div>
        <figcaption className="mt-3 text-small text-muted">{lang === "fr" ? "Palette de la saison" : "Season palette"}</figcaption>
      </figure>
    </section>
  );
}
