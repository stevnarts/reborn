"use client";

import { animate } from "motion/react";
import { useCallback, useRef } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { AGENCY } from "@/lib/content";
import { Pill, Reveal } from "../ui";
import { RevealText, RollText } from "../motion";
import CtaBlock from "../CtaBlock";
import { glideTo } from "../play/hop";
import FallingStatement, { type StatementHandle } from "../agency/FallingStatement";
import MottoBoard from "../agency/MottoBoard";
import NameWall from "../agency/NameWall";
import PhotoStrip from "../agency/PhotoStrip";
import Portraits from "../agency/Portraits";
import Team from "../agency/Team";
import Values from "../agency/Values";
import WhyList from "../agency/WhyList";

export default function AgencyView() {
  const { t } = useLang();
  const statement = useRef<StatementHandle>(null);
  const floor = useRef<HTMLDivElement>(null);

  // Le choc du point fait trembler les portraits, qui servent de sol aux lettres
  const shake = useCallback(() => {
    if (!floor.current) return;
    [...floor.current.children].forEach((el, i) => animate(el, { y: [0, 14, -5, 0] }, { duration: 0.6, delay: i * 0.03, ease: "easeOut" }));
  }, []);

  const restart = () => {
    const far = window.scrollY > 120;
    if (far) glideTo(0, 0.9);
    window.setTimeout(() => statement.current?.restart(), far ? 850 : 0);
  };

  return (
    <>
      <section className="container-rb pt-32 md:pt-44">
        <FallingStatement
          ref={statement}
          text={t(AGENCY.statement)}
          hint={t(AGENCY.dare)}
          floor={floor}
          onImpact={shake}
          className="-ml-[0.04em] text-[clamp(42px,7.7vw,104px)] font-extrabold leading-[1] tracking-[-0.058em]"
        />
        <div className="mt-10 md:mt-14">
          <Portraits ref={floor} label={t(AGENCY.portraitsLabel)} />
        </div>
        <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] text-muted">
          {t(AGENCY.portraits)}
          <Link href="/projets/racing-club-chambery/" className="group inline-flex items-center gap-1 font-semibold text-ink">
            <RollText text={t(AGENCY.portraitsLink)} />
            <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover:rotate-45" strokeWidth={2.2} />
          </Link>
        </p>
        <Reveal className="mt-12 flex flex-col items-start gap-7 md:mt-20 md:flex-row md:items-end md:justify-between md:gap-12">
          <p className="max-w-2xl text-[21px] font-medium leading-[1.45] tracking-[-0.015em] md:text-[28px]">{t(AGENCY.lead)}</p>
          <Pill onClick={restart} size="lg" className="shrink-0">
            <RotateCcw aria-hidden className="size-[18px]" strokeWidth={2} />
            {t(AGENCY.restart)}
          </Pill>
        </Reveal>
      </section>

      <section className="container-rb grid gap-8 pt-24 md:grid-cols-12 md:gap-10 md:pt-40">
        <RevealText text={t(AGENCY.storyTitle)} className="text-[clamp(32px,4.6vw,58px)] font-bold leading-[1.04] tracking-[-0.045em] md:col-span-6" />
        <div className="space-y-5 md:col-span-6 md:pt-2 lg:col-span-5 lg:col-start-8">
          {AGENCY.story.map((para, i) => (
            <p key={i} className="text-[17px] leading-relaxed text-graphite md:text-[18px]">
              {t(para)}
            </p>
          ))}
        </div>
      </section>

      <Team />
      <MottoBoard />
      <Values />
      <WhyList />
      <PhotoStrip />
      <NameWall />
      <CtaBlock title={AGENCY.cta} />
    </>
  );
}
