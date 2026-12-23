"use client";

import Link from "next/link";
import { motion, useScroll, type MotionStyle } from "motion/react";
import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { CLIENT_LOGOS, HOME } from "@/lib/content";
import { PROJECTS } from "@/lib/projects";
import { SERVICES } from "@/lib/services";
import Opening from "../home/Opening";
import { Glide, useCalm } from "../motion";
import { Pill } from "../ui";

export default function HomeView() {
  return (
    <>
      <Opening />
      <Services />
      <Trust />
    </>
  );
}

/** Les six services en très grand, qui s'allument l'un après l'autre. */
function Services() {
  const { t } = useLang();
  const list = useRef<HTMLUListElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 82%", "end 55%"] });
  return (
    <section className="wrap section" aria-labelledby="services">
      <h2 id="services" className="text-lead font-medium">
        {t(HOME.servicesTitle)}
      </h2>
      <motion.ul
        ref={list}
        style={{ "--p": calm ? 1 : scrollYProgress } as MotionStyle}
        className="light -ml-[0.04em] mt-[clamp(24px,3vw,48px)] text-[clamp(38px,7.1vw,132px)] font-medium leading-[1.06] tracking-[-0.055em]"
      >
        {SERVICES.map((s, i) => (
          <li key={s.id} style={{ "--i": i / SERVICES.length } as React.CSSProperties}>
            <Link href={`/services/#${s.id}`} className="transition-colors duration-300 hover:text-azure">
              {t(s.title)}
            </Link>
          </li>
        ))}
      </motion.ul>
      <Pill href="/services/" className="mt-[clamp(40px,4.4vw,72px)]">
        {t(HOME.allServices)}
      </Pill>
    </section>
  );
}

/** « Ils nous font confiance » : les logos (ou, en attendant, les noms) avancent avec la page. */
function Trust() {
  const { t } = useLang();
  return (
    <section className="overflow-x-clip pb-[clamp(96px,12vw,200px)]" aria-labelledby="confiance">
      <h2 id="confiance" className="wrap text-lead font-medium">
        {t(HOME.trust)}
      </h2>
      <div className="mt-[clamp(28px,3vw,52px)]">
        <Glide className="items-center gap-[clamp(36px,5vw,96px)] px-[clamp(20px,2.8vw,48px)]">
          {CLIENT_LOGOS.length > 0
            ? CLIENT_LOGOS.map((l) => (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img key={l.src} src={l.src} alt={l.name} loading="lazy" decoding="async" className="h-10 w-auto max-w-[200px] object-contain md:h-14 md:max-w-[260px]" />
              ))
            : PROJECTS.map((p) => (
                <span key={p.slug} className="whitespace-nowrap text-[clamp(30px,3.6vw,64px)] font-medium tracking-[-0.045em] text-faint">
                  {p.name}
                </span>
              ))}
        </Glide>
      </div>
    </section>
  );
}
