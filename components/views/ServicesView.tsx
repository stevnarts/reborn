"use client";

import { Check } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SERVICES_PAGE, CTA_LABEL, HOME } from "@/lib/content";
import { SERVICES } from "@/lib/services";
import { PageHero, Pill, Reveal, SectionHeading } from "../ui";
import ServiceIcon from "../ServiceIcon";
import CtaBlock from "../CtaBlock";
import ServicesWheel from "../ServicesWheel";
import Faq from "../Faq";

export default function ServicesView() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t(SERVICES_PAGE.title)} sub={t(SERVICES_PAGE.subtitle)}>
        <nav aria-label="Services" className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          {SERVICES.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-mist px-4 text-[14.5px] font-semibold text-ink transition hover:bg-azure hover:text-white active:scale-95">
              <ServiceIcon name={s.icon} className="size-4" />
              {t(s.title)}
            </a>
          ))}
        </nav>
      </PageHero>

      <ServicesWheel />

      <section className="container-rb space-y-6 pb-24 pt-10 md:space-y-8 md:pt-16">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id}>
            <article id={s.id} className="scroll-mt-28 overflow-hidden rounded-[28px] bg-mist p-7 md:p-12">
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <span className="grid size-14 place-items-center rounded-2xl bg-white text-azure shadow-soft">
                      <ServiceIcon name={s.icon} className="size-7" />
                    </span>
                    <span className="text-[14px] font-semibold text-muted">0{i + 1}</span>
                  </div>
                  <h2 className="mt-7 text-[clamp(32px,4vw,46px)] font-bold leading-[1.05] tracking-[-0.035em]">{t(s.title)}</h2>
                  <p className="mt-4 text-[17px] leading-relaxed text-graphite">{t(s.description)}</p>
                  <div className="mt-6">
                    <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">{t(SERVICES_PAGE.examples)}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {s.examples.map((e, j) => (
                        <li key={j} className="rounded-full bg-white px-3.5 py-1.5 text-[13.5px] font-medium text-graphite">
                          {t(e)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="grid gap-4 lg:col-span-7 md:grid-cols-2">
                  <div className="rounded-[22px] bg-white p-6 shadow-soft">
                    <h3 className="text-[17px] font-semibold">{t(SERVICES_PAGE.deliverables)}</h3>
                    <ul className="mt-4 space-y-3">
                      {s.deliverables.map((d, j) => (
                        <li key={j} className="flex gap-3 text-[15px] leading-snug text-graphite">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-azure/10 text-azure">
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                          {t(d)}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col rounded-[22px] bg-ink p-6 text-white">
                    <h3 className="text-[17px] font-semibold">{t(SERVICES_PAGE.youGet)}</h3>
                    <p className="mt-4 flex-1 text-[15.5px] leading-relaxed text-white/75">{t(s.outcome)}</p>
                    <Pill href={`/demarrer-un-projet/?type=${s.id}`} variant="azure" className="mt-6 self-start" icon>
                      {t(CTA_LABEL)}
                    </Pill>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="container-rb py-16 md:py-24">
        <SectionHeading title={t(SERVICES_PAGE.processTitle)} sub={t(SERVICES_PAGE.processSub)} />
        <div role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES_PAGE.process.map((step, i) => (
            <Reveal key={i} delay={i * 0.07} className="relative rounded-[24px] bg-white p-7 shadow-soft ring-1 ring-black/[0.04]">
              <div role="listitem">
                <span className="text-[56px] font-extrabold leading-none tracking-[-0.05em] text-azure">0{i + 1}</span>
                <h3 className="mt-6 text-[22px] font-semibold tracking-[-0.02em]">{t(step.title)}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{t(step.text)}</p>
                <p className="mt-5 inline-flex rounded-full bg-mist px-3 py-1 text-[13px] font-medium text-graphite">{t(step.duration)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Faq
        title={SERVICES_PAGE.faqTitle}
        sub={SERVICES_PAGE.faqSub}
        items={SERVICES_PAGE.faq}
        cta={{ label: { fr: "Nous écrire", en: "Write to us" }, href: "/demarrer-un-projet/" }}
      />

      <CtaBlock title={HOME.finalCta} sub={HOME.finalCtaSub} />
    </>
  );
}
