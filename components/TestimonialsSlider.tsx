"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { HOME } from "@/lib/content";
import { Magnetic, RevealText } from "./motion";

const DURATION = 7; // secondes par avis

/** Slider d'avis façon dejongm.com / offthehook.fr : compteur 01/03, flèches, glisser, lecture automatique. */
export default function TestimonialsSlider() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const items = HOME.testimonials;
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [hover, setHover] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const playing = inView && !hover && !reduce;

  const go = (d: number) => {
    setDir(d);
    setI((v) => (v + d + items.length) % items.length);
  };

  const item = items[i];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section ref={ref} className="bg-mist py-24 md:py-36" aria-roledescription="carousel" aria-label={t(HOME.testimonialsTitle)}>
      <div className="container-rb grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="flex flex-col md:col-span-4">
          <RevealText text={t(HOME.testimonialsTitle)} className="text-[clamp(34px,4.4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em]" />
          <p className="mt-8 text-[clamp(56px,7vw,88px)] font-extrabold leading-none tracking-[-0.05em] tabular-nums" aria-live="polite">
            <span className="relative inline-block overflow-hidden align-bottom">
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.span
                  key={i}
                  custom={dir}
                  className="inline-block"
                  initial={{ y: dir > 0 ? "100%" : "-100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: dir > 0 ? "-100%" : "100%" }}
                  transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                >
                  {pad(i + 1)}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="text-[0.4em] text-muted">/{pad(items.length)}</span>
          </p>
          <div className="mt-6 flex gap-2" aria-hidden>
            {items.map((_, k) => (
              <span key={k} className="h-[3px] flex-1 overflow-hidden rounded-full bg-black/10">
                {k < i && <span className="block h-full w-full bg-ink" />}
                {k === i && (
                  <span
                    key={`${i}-${lang}`}
                    className="block h-full w-full origin-left bg-azure"
                    style={{
                      animation: reduce ? "none" : `rb-fill ${DURATION}s linear forwards`,
                      animationPlayState: playing ? "running" : "paused",
                      transform: reduce ? "scaleX(1)" : undefined,
                    }}
                    onAnimationEnd={() => go(1)}
                  />
                )}
              </span>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            <Magnetic>
              <button onClick={() => go(-1)} aria-label={lang === "fr" ? "Avis précédent" : "Previous review"} className="grid size-14 place-items-center rounded-full bg-white text-ink shadow-soft transition-colors hover:bg-ink hover:text-white active:scale-90">
                <ArrowLeft className="size-5" strokeWidth={1.8} />
              </button>
            </Magnetic>
            <Magnetic>
              <button onClick={() => go(1)} aria-label={lang === "fr" ? "Avis suivant" : "Next review"} className="grid size-14 place-items-center rounded-full bg-ink text-white shadow-soft transition-colors hover:bg-azure active:scale-90">
                <ArrowRight className="size-5" strokeWidth={1.8} />
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="md:col-span-8" onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
          <motion.figure
            data-cursor="drag"
            drag={reduce ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) go(1);
              else if (info.offset.x > 70) go(-1);
            }}
            className="relative flex min-h-[420px] cursor-grab touch-pan-y flex-col justify-between overflow-hidden rounded-[28px] bg-white p-8 shadow-soft active:cursor-grabbing md:min-h-[460px] md:p-12"
          >
            <Quote className="size-10 text-azure" strokeWidth={1.4} />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={`${i}-${lang}`} className="flex flex-1 flex-col justify-between">
                <blockquote className="mt-6 text-[clamp(22px,2.6vw,34px)] font-semibold leading-[1.3] tracking-[-0.02em]">
                  {t(item.quote)
                    .split(" ")
                    .map((w, k) => (
                      <span key={k} className="inline-block overflow-hidden align-top">
                        <motion.span
                          className="inline-block"
                          initial={{ y: "105%" }}
                          animate={{ y: "0%" }}
                          exit={{ y: "-105%" }}
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: k * 0.012 }}
                        >
                          {w}&nbsp;
                        </motion.span>
                      </span>
                    ))}
                </blockquote>
                <motion.figcaption
                  className="mt-10 flex items-center gap-4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                >
                  <span className="grid size-14 place-items-center rounded-full bg-ink text-[16px] font-semibold text-white">
                    {item.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block text-[17px] font-semibold">{item.name}</span>
                    <span className="block text-[15px] text-muted">{t(item.role)}</span>
                  </span>
                </motion.figcaption>
              </motion.div>
            </AnimatePresence>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
