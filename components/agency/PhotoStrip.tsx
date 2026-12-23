"use client";

import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { useCallback, useEffect, useRef } from "react";
import { useLang, type L } from "@/lib/i18n";
import { AGENCY } from "@/lib/content";
import { RevealText } from "../motion";

/** Vraies images de projets. `ratio` = largeur / hauteur, `drop` = longueur du fil. */
const PRINTS: { src: string; alt: L; ratio: number; drop: number }[] = [
  { src: "/projets/etape-rose/maillot.jpg", alt: { fr: "Maillot de L'étape Rose tenu par des dizaines de mains", en: "L'étape Rose jersey held by many hands" }, ratio: 1, drop: 26 },
  { src: "/projets/racing-club-chambery/ibra-joshua.jpg", alt: { fr: "Deux joueurs du Racing Club Chambéry jouent à la bagarre", en: "Two Racing Club Chambéry players play-fighting" }, ratio: 2 / 3, drop: 44 },
  { src: "/projets/etape-rose/magazine.jpg", alt: { fr: "Magazine de L'étape Rose ouvert sur un fond rose", en: "L'étape Rose magazine open on a pink background" }, ratio: 1.5, drop: 18 },
  { src: "/projets/racing-club-chambery/affiche-classico.jpg", alt: { fr: "Affiche du Classico villenavais", en: "Classico villenavais poster" }, ratio: 0.8, drop: 36 },
  { src: "/projets/racing-club-chambery/neil.jpg", alt: { fr: "Joueur souriant, ballon sur l'épaule", en: "Smiling player with a ball on his shoulder" }, ratio: 2 / 3, drop: 22 },
  { src: "/projets/etape-rose/tote.jpg", alt: { fr: "Sacs en toile L'étape Rose en vrac", en: "A pile of L'étape Rose tote bags" }, ratio: 0.75, drop: 48 },
  { src: "/projets/racing-club-chambery/affiche-biscarrosse.jpg", alt: { fr: "Affiche de match en lettres gothiques vertes", en: "Match poster in green blackletter" }, ratio: 0.8, drop: 28 },
  { src: "/projets/etape-rose/bannieres.jpg", alt: { fr: "Bannières L'étape Rose suspendues", en: "Hanging L'étape Rose banners" }, ratio: 1.2, drop: 20 },
  { src: "/projets/racing-club-chambery/detail-etendard.jpg", alt: { fr: "Étendard du Racing Club Chambéry", en: "Racing Club Chambéry standard" }, ratio: 0.8, drop: 40 },
  { src: "/projets/racing-club-chambery/matheo-selfie.jpg", alt: { fr: "Joueur souriant en selfie", en: "Smiling player taking a selfie" }, ratio: 2 / 3, drop: 24 },
];

const wrap = (size: number, v: number) => (size ? ((v % size) - size) % size : 0);

/**
 * Tirages suspendus à un fil. On les fait glisser, le défilement de la page les pousse aussi,
 * et ils se balancent selon la vitesse. Rien ne bouge tout seul.
 */
export default function PhotoStrip() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const zone = useRef<HTMLDivElement>(null);
  const set = useRef<HTMLUListElement>(null);
  const size = useRef(0);
  const near = useInView(zone, { margin: "200px 0px" });

  const x = useMotionValue(0);
  const looped = useTransform(x, (v) => wrap(size.current, v));
  const velocity = useVelocity(x);
  const swing = useSpring(useTransform(velocity, [-2200, 0, 2200], [11, 0, -11], { clamp: true }), { stiffness: 90, damping: 5, mass: 0.9 });

  useEffect(() => {
    const measure = () => (size.current = set.current?.getBoundingClientRect().width ?? 0);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Le défilement de la page entraîne le fil
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => {
    const d = v - (scrollY.getPrevious() ?? v);
    if (near && !reduce && !drag.current && Math.abs(d) < 400) x.set(x.get() - d * 0.55);
  });

  const drag = useRef<{ id: number; from: number; at: number } | null>(null);
  const throwIt = useCallback(() => {
    drag.current = null;
    animate(x, x.get(), { type: "inertia", velocity: velocity.get(), power: 0.7, timeConstant: 380 });
  }, [x, velocity]);

  const nudge = (d: number) => animate(x, x.get() + d, { type: "spring", stiffness: 120, damping: 20 });

  return (
    <section className="overflow-hidden py-20 md:py-28" aria-labelledby="terrain">
      <div className="container-rb flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
        <RevealText id="terrain" text={t(AGENCY.fieldTitle)} className="text-[clamp(36px,6vw,76px)] font-extrabold leading-[1] tracking-[-0.045em]" />
        <p className="max-w-sm text-[17px] leading-relaxed text-muted md:pb-2">{t(AGENCY.fieldText)}</p>
      </div>
      <div
        ref={zone}
        role="group"
        tabIndex={0}
        aria-label={t(AGENCY.fieldText)}
        data-cursor="drag"
        className="relative mt-12 cursor-grab touch-pan-y select-none pb-4 active:cursor-grabbing md:mt-16"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") nudge(-320);
          if (e.key === "ArrowLeft") nudge(320);
        }}
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && e.button !== 0) return;
          x.stop();
          drag.current = { id: e.pointerId, from: x.get(), at: e.clientX };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current?.id === e.pointerId) x.set(drag.current.from + e.clientX - drag.current.at);
        }}
        onPointerUp={throwIt}
        onPointerCancel={throwIt}
      >
        <span aria-hidden className="absolute inset-x-0 top-[5px] h-px bg-black/20" />
        <motion.div style={{ x: looped }} className="flex w-max will-change-transform">
          {[0, 1].map((k) => (
            <ul key={k} ref={k ? undefined : set} aria-hidden={k === 1} className="flex shrink-0">
              {PRINTS.map((p) => (
                <li key={p.src} className="px-2.5 md:px-4">
                  <motion.div style={{ rotate: reduce ? 0 : swing }} className="origin-top">
                    <span aria-hidden className="mx-auto block size-[11px] rounded-full bg-azure" />
                    <span aria-hidden className="mx-auto block w-px bg-black/25" style={{ height: p.drop }} />
                    <span className="relative block h-[clamp(210px,30vw,400px)] overflow-hidden rounded-[18px] bg-mist md:rounded-[24px]" style={{ aspectRatio: p.ratio }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.src} alt={k ? "" : t(p.alt)} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                    </span>
                  </motion.div>
                </li>
              ))}
            </ul>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
