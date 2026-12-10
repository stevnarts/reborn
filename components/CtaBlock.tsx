"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useLang, type L } from "@/lib/i18n";
import { CTA_LABEL } from "@/lib/content";
import { Pill } from "./ui";
import { RevealText } from "./motion";

export default function CtaBlock({ title, sub }: { title: L; sub?: L }) {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.35"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [64, 32]);
  const glow = useTransform(scrollYProgress, [0, 1], [-120, 0]);
  return (
    <section className="container-rb py-20 md:py-28">
      <motion.div
        ref={ref}
        style={reduce ? { borderRadius: 32 } : { scale, borderRadius: radius }}
        className="relative overflow-hidden bg-ink px-7 py-16 text-white will-change-transform md:px-16 md:py-24"
      >
        <motion.div style={reduce ? undefined : { x: glow }} className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full bg-azure/40 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 left-10 size-[300px] rounded-full bg-azure/20 blur-[90px]" />
        <div className="relative max-w-3xl">
          <RevealText text={t(title)} className="text-[clamp(38px,6vw,76px)] font-extrabold leading-[1] tracking-[-0.045em]" />
          {sub && <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/70 md:text-[19px]">{t(sub)}</p>}
          <div className="mt-9">
            <Pill href="/demarrer-un-projet/" variant="azure" size="lg" icon>
              {t(CTA_LABEL)}
            </Pill>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
