"use client";

import { useLang, type L } from "@/lib/i18n";
import { CTA_LABEL } from "@/lib/content";
import { Pill, Reveal } from "./ui";

export default function CtaBlock({ title, sub }: { title: L; sub?: L }) {
  const { t } = useLang();
  return (
    <section className="container-rb py-20 md:py-28">
      <Reveal className="relative overflow-hidden rounded-[32px] bg-ink px-7 py-16 text-white md:px-16 md:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full bg-azure/40 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 left-10 size-[300px] rounded-full bg-azure/20 blur-[90px]" />
        <div className="relative max-w-3xl">
          <h2 className="text-[clamp(38px,6vw,76px)] font-extrabold leading-[1] tracking-[-0.045em]">{t(title)}</h2>
          {sub && <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/70 md:text-[19px]">{t(sub)}</p>}
          <div className="mt-9">
            <Pill href="/demarrer-un-projet/" variant="azure" size="lg" icon>
              {t(CTA_LABEL)}
            </Pill>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
