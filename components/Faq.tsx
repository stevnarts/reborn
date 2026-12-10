"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { useLang, type L } from "@/lib/i18n";
import { Pill, Reveal } from "./ui";
import { RevealText } from "./motion";

/** FAQ en accordéon : une question ouverte à la fois, réponse qui se déplie en douceur. */
export default function Faq({ title, sub, items, cta }: { title: L; sub: L; items: { q: L; a: L }[]; cta: { label: L; href: string } }) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section className="container-rb py-16 md:py-28" aria-labelledby={`${uid}-title`}>
      <div className="grid gap-10 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <RevealText id={`${uid}-title`} text={t(title)} className="text-[clamp(34px,4.4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em]" />
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-sm text-[17px] leading-relaxed text-muted">{t(sub)}</p>
              <Pill href={cta.href} variant="dark" className="mt-7" icon>
                {t(cta.label)}
              </Pill>
            </Reveal>
          </div>
        </div>

        <div className="md:col-span-8">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 0.05} className="group relative border-b border-black/[0.08] first:border-t">
                <span
                  aria-hidden
                  className={`absolute -bottom-px left-0 h-px w-full origin-left bg-azure transition-transform duration-700 ease-[var(--ease-ios)] ${
                    isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
                <h3>
                  <button
                    type="button"
                    id={`${uid}-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-5 py-6 text-left md:gap-8 md:py-8"
                  >
                    <span className="flex items-baseline gap-4 md:gap-6">
                      <span className="w-6 shrink-0 text-[14px] font-semibold tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                      <span
                        className={`text-[clamp(19px,2.2vw,28px)] font-semibold leading-snug tracking-[-0.02em] transition-colors duration-300 ${
                          isOpen ? "text-azure" : "text-ink group-hover:text-azure"
                        }`}
                      >
                        {t(item.q)}
                      </span>
                    </span>
                    <motion.span
                      aria-hidden
                      initial={false}
                      animate={{ rotate: isOpen ? 135 : 0, backgroundColor: isOpen ? "#0096FF" : "#F5F7FA", color: isOpen ? "#FFFFFF" : "#0A0A0A" }}
                      transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="grid size-11 shrink-0 place-items-center rounded-full md:size-12"
                    >
                      <Plus className="size-5" strokeWidth={2} />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${uid}-a-${i}`}
                      role="region"
                      aria-labelledby={`${uid}-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.p
                        initial={{ y: reduce ? 0 : 14 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
                        className="max-w-2xl pb-8 pl-10 text-[16.5px] leading-relaxed text-graphite md:pb-10 md:pl-12 md:text-[18px]"
                      >
                        {t(item.a)}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
