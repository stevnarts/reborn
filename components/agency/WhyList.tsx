"use client";

import { AnimatePresence, arc, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { useLang } from "@/lib/i18n";
import { AGENCY } from "@/lib/content";
import { RevealText } from "../motion";
import DotFace from "../play/DotFace";

const jump = arc({ strength: 0.9, peak: 0.45 });

/** Raisons de nous choisir : le point saute devant la ligne active, qui déplie son explication. */
export default function WhyList() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const uid = useId();
  const [open, setOpen] = useState(0);
  return (
    <section className="container-rb py-20 md:py-32" aria-labelledby={`${uid}-title`}>
      <RevealText id={`${uid}-title`} text={t(AGENCY.whyTitle)} className="text-[clamp(36px,6vw,76px)] font-extrabold leading-[1] tracking-[-0.045em]" />
      <ul className="mt-10 border-t border-black/10 md:mt-16">
        {AGENCY.why.map((w, i) => {
          const on = open === i;
          return (
            <li key={i} className="border-b border-black/10">
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`${uid}-${i}`}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
                  onClick={() => setOpen(i)}
                  className="flex w-full items-center py-5 text-left text-[clamp(24px,4.2vw,54px)] font-bold leading-[1.1] tracking-[-0.04em] md:py-7"
                >
                  <span aria-hidden className={`relative mr-[0.35em] block size-[0.72em] shrink-0 transition-[margin] duration-500 ease-[var(--ease-ios)] ${on ? "" : "-ml-[1.07em]"}`}>
                    {on && (
                      <motion.span
                        layoutId={`${uid}-dot`}
                        className="absolute inset-0"
                        transition={reduce ? { duration: 0 } : { layout: { type: "spring", stiffness: 260, damping: 20, path: jump } }}
                      >
                        <DotFace mood="happy" className="size-full" />
                      </motion.span>
                    )}
                  </span>
                  <span className={`transition-colors duration-300 ${on ? "text-ink" : "text-black/40"}`}>{t(w.title)}</span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    id={`${uid}-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-8 text-[17px] leading-relaxed text-graphite md:pb-10 md:pl-[clamp(26px,4.5vw,58px)] md:text-[20px]">{t(w.text)}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
