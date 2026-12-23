"use client";

import { motion, useScroll, type MotionStyle } from "motion/react";
import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { AGENCY as A } from "@/lib/content";
import { Glide, LightText, Settle, Unfold, useCalm } from "../motion";
import { PageTitle, SafeImg, TextLink } from "../ui";

/** Cinq joueurs du Racing Club Chambéry, côte à côte ; les trois du milieu sur mobile. */
const PORTRAITS = [
  { src: "/projets/racing-club-chambery/aymane.jpg", position: "50% 24%" },
  { src: "/projets/racing-club-chambery/romain.jpg", position: "50% 26%" },
  { src: "/projets/racing-club-chambery/corentin-vert.jpg", position: "50% 26%" },
  { src: "/projets/racing-club-chambery/cire.jpg", position: "50% 26%" },
  { src: "/projets/racing-club-chambery/matheo-poing.jpg", position: "50% 26%" },
];

/** Photos de la rangée « sur le terrain », avec leurs proportions. */
const FIELD = [
  { src: "/projets/etape-rose/magazine.jpg", ratio: 1.5, alt: { fr: "Magazine L'étape Rose", en: "L'étape Rose magazine" } },
  { src: "/projets/racing-club-chambery/affiche-classico.jpg", ratio: 0.8, alt: { fr: "Affiche Classico Villenavais du Racing Club Chambéry", en: "Racing Club Chambéry's Classico Villenavais poster" } },
  { src: "/projets/etape-rose/tote.jpg", ratio: 0.75, alt: { fr: "Tote bags L'étape Rose", en: "L'étape Rose tote bags" } },
  { src: "/projets/racing-club-chambery/ibra-joshua.jpg", ratio: 0.8, alt: { fr: "Ibra et Joshua pendant le media day du Racing Club Chambéry", en: "Ibra and Joshua during Racing Club Chambéry's media day" } },
  { src: "/projets/etape-rose/maillot.jpg", ratio: 1, alt: { fr: "Maillot L'étape Rose tenu par plusieurs mains", en: "L'étape Rose jersey held by several hands" } },
  { src: "/projets/racing-club-chambery/affiche-chamois-niortais.jpg", ratio: 0.8, alt: { fr: "Affiche Jour de coupe du Racing Club Chambéry", en: "Racing Club Chambéry's Cup day poster" } },
  { src: "/projets/etape-rose/drapeau.jpg", ratio: 0.8, alt: { fr: "Cycliste portant un drapeau L'étape Rose", en: "Rider carrying an L'étape Rose flag" } },
];

export default function AgencyView() {
  const { t } = useLang();
  return (
    <>
      <PageTitle title={t(A.title)} className="max-w-[12em]" />

      <figure>
        <Unfold className="h-[min(86svh,56vw)] min-h-[420px]">
          <div className="absolute inset-0 grid grid-cols-3 bg-[#2a2a2c] md:grid-cols-5">
            {PORTRAITS.map((p, i) => (
              <div key={p.src} className={`relative ${i === 0 || i === PORTRAITS.length - 1 ? "hidden md:block" : ""}`}>
                <SafeImg src={p.src} alt="" position={p.position} eager />
              </div>
            ))}
          </div>
        </Unfold>
        <figcaption className="wrap mt-5 text-body text-muted">
          {t(A.portraits)}.{" "}
          <TextLink href="/projets/racing-club-chambery/" className="text-ink">
            {t(A.portraitsLink)}
          </TextLink>
        </figcaption>
      </figure>

      <section className="wrap section">
        <LightText text={t(A.manifesto)} className="-ml-[0.03em] max-w-[25em] text-statement" />
        <div className="mt-[clamp(48px,6vw,110px)] grid gap-x-6 gap-y-6 text-body text-graphite md:grid-cols-2 lg:grid-cols-12">
          {A.story.map((para, i) => (
            <p key={i} className={`max-w-[34em] lg:col-span-4 ${i === 0 ? "lg:col-start-5" : ""}`}>
              {t(para)}
            </p>
          ))}
        </div>
      </section>

      <Motto />
      <Values />
      <Team />

      <section className="pb-[clamp(96px,12vw,200px)]" aria-labelledby="terrain">
        <h2 id="terrain" className="wrap text-title">
          {t(A.fieldTitle)}
        </h2>
        <div className="mt-[clamp(28px,3.4vw,60px)]">
          <Glide className="gap-3 px-[clamp(20px,2.8vw,48px)]" label={t(A.fieldTitle)}>
            {FIELD.map((f) => (
              <div key={f.src} className="relative h-[clamp(300px,36vw,620px)] shrink-0 overflow-hidden rounded-[22px] bg-mist md:rounded-[28px]" style={{ aspectRatio: f.ratio }}>
                <SafeImg src={f.src} alt={t(f.alt)} />
              </div>
            ))}
          </Glide>
        </div>
      </section>
    </>
  );
}

/** Notre devise, trois lignes qui remplissent l'écran azur. */
function Motto() {
  const { t } = useLang();
  const ref = useRef<HTMLParagraphElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 62%"] });
  return (
    <section data-theme="azure" className="bg-azure text-white" aria-labelledby="devise">
      <h2 id="devise" className="sr-only">
        {t(A.mottoTitle)}
      </h2>
      <motion.p
        ref={ref}
        style={{ "--p": calm ? 1 : scrollYProgress, "--dim": 0.3 } as MotionStyle}
        className="light wrap flex min-h-[100svh] flex-col justify-center py-[clamp(110px,12vw,200px)] text-[clamp(47px,11.2vw,208px)] font-medium leading-[0.98] tracking-[-0.06em]"
      >
        {A.motto.map((line, i) => (
          <span key={i} className="-ml-[0.04em] block" style={{ "--i": i / A.motto.length } as React.CSSProperties}>
            {t(line)}
          </span>
        ))}
      </motion.p>
    </section>
  );
}

function Values() {
  const { t } = useLang();
  return (
    <section className="wrap section" aria-labelledby="valeurs">
      <h2 id="valeurs" className="text-title">
        {t(A.valuesTitle)}
      </h2>
      <ul className="mt-[clamp(32px,4vw,72px)] grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
        {A.values.map((v, i) => (
          <li key={i} className="border-t border-line pt-5">
            <h3 className="text-[clamp(26px,2.5vw,42px)] font-medium leading-[1.12] tracking-[-0.04em]">{t(v.title)}</h3>
            <p className="mt-3 max-w-[22em] text-body leading-[1.5] text-graphite">{t(v.text)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Team() {
  const { t } = useLang();
  return (
    <section className="wrap pb-[clamp(96px,12vw,200px)]" aria-labelledby="equipe">
      <h2 id="equipe" className="text-title">
        {t(A.teamTitle)}
      </h2>
      <ul className="mt-[clamp(28px,3.4vw,60px)] grid grid-cols-2 gap-x-3 gap-y-9 lg:grid-cols-4">
        {A.team.map((m) => (
          <li key={m.name}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-mist md:rounded-[28px]">
              <Settle>
                <SafeImg src={m.photo} alt={m.name} fallback={<Initials name={m.name} />} />
              </Settle>
            </div>
            <h3 className="mt-4 text-heading">{m.name}</h3>
            <p className="mt-0.5 text-small text-muted md:text-body md:leading-[1.45]">{t(m.role)}</p>
          </li>
        ))}
      </ul>
      <p className="mt-[clamp(48px,5.4vw,96px)] text-heading">
        {t(A.join)} <TextLink href="/demarrer-un-projet/">{t(A.joinLink)}</TextLink>
      </p>
    </section>
  );
}

const Initials = ({ name }: { name: string }) => (
  <span className="absolute inset-0 grid place-items-center bg-mist text-[clamp(40px,6vw,96px)] font-medium tracking-[-0.05em] text-faint">
    {name
      .split(" ")
      .map((w) => w[0])
      .join("")}
  </span>
);
