"use client";

import { Flame, Eye, Gem, Sparkles, Users, Target, ListChecks, Infinity as InfinityIcon } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { AGENCY } from "@/lib/content";
import { PageHero, Reveal, SectionHeading, Eyebrow, SafeImg } from "../ui";
import CtaBlock from "../CtaBlock";
import { ScrollScale } from "../motion";

const valueIcons = [Flame, Eye, Gem, Sparkles];
const whyIcons = [Users, Target, ListChecks, InfinityIcon];

export default function AgencyView() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t(AGENCY.title)} sub={t(AGENCY.subtitle)} />

      <section className="container-rb grid gap-10 pb-24 md:grid-cols-12 md:gap-16 md:pb-36">
        <Reveal className="md:col-span-5">
          <Eyebrow>{t(AGENCY.storyLabel)}</Eyebrow>
          <h2 className="text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em]">{t(AGENCY.storyTitle)}</h2>
        </Reveal>
        <div className="space-y-5 md:col-span-7">
          {AGENCY.story.map((para, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p className="text-[18px] leading-relaxed text-graphite">{t(para)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mist py-24 md:py-36">
        <div className="container-rb">
          <SectionHeading title={t(AGENCY.valuesTitle)} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AGENCY.values.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <Reveal key={i} delay={i * 0.06} className="rounded-[24px] bg-white p-7 shadow-soft">
                  <span className="grid size-12 place-items-center rounded-2xl bg-azure/10 text-azure">
                    <Icon className="size-6" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-7 text-[26px] font-bold tracking-[-0.03em]">{t(v.title)}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{t(v.text)}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-rb py-24 md:py-36">
        <SectionHeading title={t(AGENCY.teamTitle)} sub={t(AGENCY.teamSub)} />
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {AGENCY.team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.06}>
              <ScrollScale className="aspect-square bg-mist" from={0.88} radius={[56, 28]} innerZoom={1.15}>
                <SafeImg
                  src={m.photo}
                  alt={m.name}
                  className="grayscale-[20%] transition duration-700 hover:scale-[1.03] hover:grayscale-0"
                  fallback={
                    <span className="grid h-full w-full place-items-center bg-gradient-to-br from-azure/20 to-mist text-[56px] font-extrabold tracking-[-0.05em] text-azure">
                      {m.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  }
                />
              </ScrollScale>
              <h3 className="mt-5 text-[21px] font-bold tracking-[-0.02em]">{m.name}</h3>
              <p className="text-[15px] font-semibold text-azure">{t(m.role)}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{t(m.bio)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mist py-24 md:py-36">
        <div className="container-rb">
          <SectionHeading title={t(AGENCY.whyTitle)} />
          <div className="grid gap-4 md:grid-cols-2">
            {AGENCY.why.map((w, i) => {
              const Icon = whyIcons[i];
              return (
                <Reveal key={i} delay={i * 0.06} className="flex gap-5 rounded-[24px] bg-white p-7 shadow-soft md:p-9">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <div>
                    <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{t(w.title)}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{t(w.text)}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBlock title={AGENCY.cta} />
    </>
  );
}
