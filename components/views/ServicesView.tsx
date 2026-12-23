"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { CTA_LABEL, HOME, SERVICES_PAGE as S } from "@/lib/content";
import { SERVICES, type Service } from "@/lib/services";
import { Pill, Reveal } from "../ui";
import { RevealText } from "../motion";
import CtaBlock from "../CtaBlock";
import Faq from "../Faq";
import LivingTitle, { type LivingDotHandle } from "../play/LivingTitle";
import { BrandName, BrandProvider, useBrand } from "../services/brand";
import BrowserDemo from "../services/BrowserDemo";
import IdentityLab from "../services/IdentityLab";
import MoodSlider from "../services/MoodSlider";
import NameMachine from "../services/NameMachine";
import Pit, { type PitHandle } from "../services/Pit";
import PositionMap from "../services/PositionMap";
import PostDemo from "../services/PostDemo";
import SectorDeck from "../services/SectorDeck";
import Staircase from "../services/Staircase";

/** Un atelier par service, dans l'ordre de lib/services.ts. */
const DEMOS = [PositionMap, IdentityLab, NameMachine, MoodSlider, BrowserDemo, PostDemo];

export default function ServicesView() {
  return (
    <BrandProvider>
      <Page />
    </BrandProvider>
  );
}

function Page() {
  const { t } = useLang();
  const { typed } = useBrand();
  const title = useRef<LivingDotHandle>(null);
  const pit = useRef<PitHandle>(null);

  // Le point du titre plonge dans le bac, un autre renaît à sa place
  const dive = () => {
    const el = title.current?.el();
    if (!el) return;
    pit.current?.drop(el.getBoundingClientRect());
    title.current?.leave(650);
  };

  const named = typed.trim();
  const cta = named ? { fr: S.ctaNamed.fr.replace("{name}", named), en: S.ctaNamed.en.replace("{name}", named) } : HOME.finalCta;

  return (
    <>
      <section className="container-rb pt-32 md:pt-44">
        <LivingTitle
          ref={title}
          text={t(S.statement)}
          hint={t(S.push)}
          onDot={dive}
          className="-ml-[0.04em] text-[clamp(42px,7.7vw,104px)] font-extrabold leading-[1] tracking-[-0.058em]"
        />
        <Reveal delay={0.3}>
          <p className="mt-7 max-w-2xl text-[18px] leading-relaxed text-graphite md:mt-9 md:text-[21px]">{t(S.lead)}</p>
        </Reveal>
        <div className="mt-9 md:mt-12">
          <Pit ref={pit} />
        </div>
      </section>

      <section className="container-rb pt-24 md:pt-40" aria-labelledby="ta-marque">
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-10">
          <RevealText id="ta-marque" text={t(S.brandTitle)} className="max-w-2xl text-[clamp(32px,4.6vw,58px)] font-bold leading-[1.04] tracking-[-0.045em]" />
          <p className="max-w-sm text-[17px] leading-relaxed text-muted md:pb-1.5 md:text-[18px]">{t(S.brandText)}</p>
        </div>
        <BrandName />
      </section>

      <div className="container-rb space-y-24 pt-24 md:space-y-40 md:pt-40">
        {SERVICES.map((s, i) => (
          <Block key={s.id} s={s} i={i} />
        ))}
      </div>

      <div className="pt-12 md:pt-20">
        <Staircase />
      </div>
      <SectorDeck />
      {/* Prix, délais et engagements à faire valider avant la mise en ligne */}
      <Faq title={S.faqTitle} sub={S.faqSub} items={S.faq} cta={{ label: CTA_LABEL, href: "/demarrer-un-projet/" }} />
      <CtaBlock title={cta} sub={HOME.finalCtaSub} />
    </>
  );
}

function Block({ s, i }: { s: Service; i: number }) {
  const { t } = useLang();
  const Demo = DEMOS[i];
  const flip = i % 2 === 1;
  return (
    <section id={s.id} aria-labelledby={`${s.id}-titre`} className="scroll-mt-24 md:scroll-mt-28">
      <div className="grid gap-9 md:grid-cols-12 md:gap-8 lg:gap-14">
        <div className={`md:col-span-5 ${flip ? "md:order-2" : ""}`}>
          <div className="md:sticky md:top-28">
            <h2 id={`${s.id}-titre`} className="text-[clamp(34px,4.6vw,60px)] font-extrabold leading-[0.98] tracking-[-0.05em]">
              {t(s.title)}
            </h2>
            <p className="mt-5 text-[21px] font-semibold leading-snug tracking-[-0.02em] md:text-[25px]">{t(s.problem)}</p>
            <p className="mt-4 text-[17px] leading-relaxed text-graphite">{t(s.description)}</p>
            <h3 className="mt-8 text-[17px] font-semibold">{t(S.deliverables)}</h3>
            <ul className="mt-3 space-y-2.5">
              {s.deliverables.map((d, k) => (
                <li key={k} className="flex gap-3 text-[16px] leading-snug text-graphite">
                  <span aria-hidden className="mt-[0.45em] size-2 shrink-0 rounded-full bg-azure" />
                  {t(d)}
                </li>
              ))}
            </ul>
            <Pill href={`/demarrer-un-projet/?type=${s.id}`} className="mt-8" icon>
              {t(S.talk)}
            </Pill>
          </div>
        </div>
        <div className={`min-w-0 md:col-span-7 ${flip ? "md:order-1" : ""}`}>
          <div className="rounded-[28px] bg-mist p-4 md:rounded-[36px] md:p-7">
            <p className="px-1 pb-4 text-[16px] font-medium leading-snug text-graphite md:pb-5 md:text-[17px]">{t(s.play)}</p>
            <Demo />
          </div>
        </div>
      </div>
    </section>
  );
}
