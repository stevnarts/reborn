"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { SERVICES_PAGE as S } from "@/lib/content";
import { SERVICES, type Service } from "@/lib/services";
import Faq from "../Faq";
import { Settle, Unfold, useCalm } from "../motion";
import { PageTitle, SafeImg, TextLink } from "../ui";

export default function ServicesView() {
  const { t } = useLang();
  return (
    <>
      <PageTitle title={t(S.title)} className="max-w-[12.5em]" />
      <Unfold>
        <SafeImg src="/projets/etape-rose/bannieres.jpg" alt={t(S.hero)} position="50% 42%" eager />
      </Unfold>
      <ServiceList />
      <Process />
      {/* Prix, délais et engagements à faire valider avant la mise en ligne */}
      <Faq title={S.faqTitle} items={S.faq} />
    </>
  );
}

/* ───────────── Les six services ───────────── */

/** À gauche, la liste reste à l'écran et le point azur se place après le service en cours de lecture. */
function ServiceList() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const blocks = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.index))), { rootMargin: "-44% 0px -55% 0px" });
    blocks.current?.querySelectorAll("[data-index]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="wrap section grid gap-x-6 lg:grid-cols-12">
      <nav aria-label={t(S.list)} className="hidden lg:col-span-5 lg:block">
        <ul className="sticky top-[clamp(112px,16svh,180px)] text-[clamp(32px,3.15vw,56px)] font-medium leading-[1.22] tracking-[-0.05em]">
          {SERVICES.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={active === i ? "true" : undefined} className={`transition-colors duration-500 hover:text-ink ${active === i ? "text-ink" : "text-[#a9aeb6]"}`}>
                {t(s.title)}
                {active === i && <span aria-hidden className="dot dot-pop" />}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div ref={blocks} className="space-y-[clamp(88px,9vw,160px)] lg:col-span-7">
        {SERVICES.map((s, i) => (
          <Block key={s.id} s={s} i={i} />
        ))}
      </div>
    </div>
  );
}

function Block({ s, i }: { s: Service; i: number }) {
  const { t } = useLang();
  return (
    <section id={s.id} data-index={i} aria-labelledby={`${s.id}-titre`} className="scroll-mt-[92px] lg:scroll-mt-[112px]">
      <h2 id={`${s.id}-titre`} className="mb-6 text-title lg:sr-only">
        {t(s.title)}
      </h2>
      <div className="relative aspect-[5/4] overflow-hidden rounded-[22px] bg-mist md:aspect-[3/2] md:rounded-[28px]">
        <Settle>
          <SafeImg src={s.image.src} alt={t(s.image.alt)} position={s.image.position} />
        </Settle>
      </div>
      <p className="mt-[clamp(24px,2.4vw,40px)] max-w-[20em] text-[clamp(25px,2.5vw,42px)] font-medium leading-[1.16] tracking-[-0.038em] text-balance">{t(s.problem)}</p>
      <div className="mt-6 grid gap-x-8 gap-y-7 text-body md:grid-cols-2 md:grid-rows-[auto_1fr]">
        <p className="text-graphite">{t(s.description)}</p>
        <div className="md:col-start-2 md:row-span-2 md:row-start-1">
          <h3 className="font-medium">{t(S.deliverables)}</h3>
          <ul className="mt-1 text-graphite">
            {s.deliverables.map((d, k) => (
              <li key={k} className="border-b border-line py-2.5 leading-[1.4] last:border-0">
                {t(d)}
              </li>
            ))}
          </ul>
        </div>
        <p>
          <TextLink href={`/demarrer-un-projet/?type=${s.id}`}>{t(S.talk)}</TextLink>
        </p>
      </div>
    </section>
  );
}

/* ───────────── La méthode ───────────── */

/** Quatre étapes reliées par un trait blanc, qui se remplit avec le défilement. */
function Process() {
  const { t } = useLang();
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 78%", "end 60%"] });
  return (
    <section data-theme="azure" className="bg-azure" aria-labelledby="methode">
      <div className="wrap section">
        <h2 id="methode" className="-ml-[0.04em] scroll-mt-[clamp(96px,12vw,200px)] text-display text-white">
          {t(S.processTitle)}
        </h2>
        <ol ref={list} className="mt-[clamp(52px,7vw,130px)] grid gap-x-6 gap-y-12 md:grid-cols-2 xl:grid-cols-4">
          {S.process.map((step, i) => (
            <Step key={i} i={i} n={S.process.length} progress={scrollYProgress} title={t(step.title)} text={t(step.text)} duration={t(step.duration)} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Step({ i, n, progress, title, text, duration }: { i: number; n: number; progress: MotionValue<number>; title: string; text: string; duration: string }) {
  const calm = useCalm();
  const scaleX = useTransform(progress, [i / n, (i + 1) / n], [0, 1]);
  return (
    <li>
      <div aria-hidden className="h-[3px] overflow-hidden rounded-full bg-ink/20">
        <motion.div style={{ scaleX: calm ? 1 : scaleX }} className="h-full origin-left bg-white" />
      </div>
      <h3 className="mt-6 text-[clamp(30px,2.9vw,50px)] font-medium leading-[1.1] tracking-[-0.045em] text-white">{title}</h3>
      <p className="mt-3 max-w-[24em] text-body leading-[1.5]">{text}</p>
      <p className="mt-3 text-body font-medium">{duration}</p>
    </li>
  );
}
