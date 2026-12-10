"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import type Lenis from "lenis";
import { useLang } from "@/lib/i18n";
import { NAV, CTA_LABEL, FOOTER, CONTACT } from "@/lib/content";
import { SERVICES } from "@/lib/services";
import SocialIcons from "./SocialIcons";
import LangToggle from "./LangToggle";
import { Magnetic, RollText } from "./motion";

const WORD = "reborn".split("");

function ParisClock() {
  const { lang } = useLang();
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <p className="flex items-center gap-2 text-[14px] text-white/55">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#34C759] opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-[#34C759]" />
      </span>
      Paris · <span className="tabular-nums text-white/80">{now ?? "--:--:--"}</span>
      <span className="hidden sm:inline">{lang === "fr" ? "· On répond sous 48h" : "· We reply within 48h"}</span>
    </p>
  );
}

export default function Footer() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const year = new Date().getFullYear();
  const ref = useRef<HTMLElement>(null);
  const [fits, setFits] = useState(false);
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();

  // Le footer se « dévoile » sous la page seulement s'il tient dans l'écran
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setFits(el.offsetHeight <= window.innerHeight - 40);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    window.addEventListener("resize", check);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", check);
    };
  }, []);

  const update = (v: number) => {
    const el = ref.current;
    if (!el) return;
    const remaining = document.documentElement.scrollHeight - (v + window.innerHeight);
    setShow(remaining < el.offsetHeight * 0.45);
  };
  useMotionValueEvent(scrollY, "change", update);
  useEffect(() => update(window.scrollY));

  const toTop = () => {
    const l = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (l) l.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const link = "group inline-flex text-white/80 transition-colors hover:text-azure";

  return (
    <footer ref={ref} data-theme="dark" className={`${fits ? "sticky bottom-0" : "relative"} z-0 -mt-12 overflow-hidden bg-ink text-white md:-mt-16`}>
      <div className="container-rb pb-6 pt-28 md:pt-36">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="max-w-sm text-[clamp(26px,3vw,34px)] font-bold leading-[1.1] tracking-[-0.03em]">{t(FOOTER.tagline)}</p>
            <div className="mt-7">
              <SocialIcons tone="dark" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/40">{t(FOOTER.pages)}</h2>
              <ul className="space-y-2.5 text-[15px]">
                {[...NAV, { href: "/demarrer-un-projet/", label: CTA_LABEL }].map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className={link}>
                      <RollText text={t(n.label)} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/40">{t(FOOTER.services)}</h2>
              <ul className="space-y-2.5 text-[15px]">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <Link href={`/services/#${s.id}`} className={link}>
                      <RollText text={t(s.title)} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/40">{t(FOOTER.contact)}</h2>
              <ul className="space-y-2.5 text-[15px] text-white/80">
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="transition hover:text-azure [overflow-wrap:anywhere]">
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${CONTACT.phoneHref}`} className="transition hover:text-azure">
                    {CONTACT.phone}
                  </a>
                </li>
                <li className="text-white/60">{t(CONTACT.address)}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <ParisClock />
          <Magnetic strength={0.4}>
            <button
              onClick={toTop}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-white/10 pl-5 pr-2 text-[14.5px] font-semibold text-white transition-colors hover:bg-azure"
            >
              <RollText text={lang === "fr" ? "Haut de page" : "Back to top"} />
              <span className="grid size-8 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:-translate-y-0.5">
                <ArrowUp className="size-4" strokeWidth={2.2} />
              </span>
            </button>
          </Magnetic>
        </div>

        {/* Logo géant : les lettres remontent quand le footer apparaît */}
        <div aria-hidden className="mt-8 select-none overflow-hidden md:mt-10">
          <motion.p
            className="flex justify-between text-[25.5vw] font-extrabold leading-[0.8] tracking-[-0.065em] md:text-[24vw] xl:text-[290px]"
            initial={reduce ? false : "hidden"}
            animate={show || reduce ? "show" : "hidden"}
          >
            {WORD.map((c, i) => (
              <motion.span
                key={i}
                className="inline-block pb-[0.06em]"
                variants={{ hidden: { y: "100%" }, show: { y: "0%", transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 } } }}
              >
                {c}
              </motion.span>
            ))}
            <motion.span
              className="inline-block tracking-normal text-azure"
              variants={{ hidden: { y: "100%", scale: 0 }, show: { y: "0%", scale: 1, transition: { type: "spring", stiffness: 300, damping: 14, delay: WORD.length * 0.06 + 0.1 } } }}
            >
              .
            </motion.span>
          </motion.p>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-6 text-[13.5px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} Reborn. {t(FOOTER.rights)}
          </p>
          <div className="flex items-center gap-5">
            <span>{t(FOOTER.legal)}</span>
            <span>{t(FOOTER.privacy)}</span>
            <LangToggle tone="dark" />
          </div>
        </div>
      </div>
      <div className="h-20 md:h-0" />
    </footer>
  );
}
