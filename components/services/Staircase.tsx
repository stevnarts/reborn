"use client";

import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { SERVICES_PAGE as S } from "@/lib/content";
import { RevealText } from "../motion";
import DotFace from "../play/DotFace";

type Leg = { x0: number; y0: number; x1: number; y1: number; fall: boolean; step: number; len: number };

/**
 * Le process en escalier : à mesure qu'on défile, le point roule sur chaque marche et tombe sur la suivante.
 * Sur mobile, les marches se décalent à gauche puis à droite, comme un jeu de billes.
 */
export default function Staircase() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const ball = useRef<HTMLSpanElement>(null);
  const legs = useRef<Leg[]>([]);
  const [now, setNow] = useState(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spin = useMotionValue(0);

  const { scrollYProgress } = useScroll({ target: box, offset: ["start 0.62", "end 0.72"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 24, restDelta: 0.0005 });

  const place = useCallback(
    (v: number) => {
      const path = legs.current;
      if (!path.length || !ball.current) return;
      const r = ball.current.offsetWidth / 2;
      const total = path.reduce((s, l) => s + l.len, 0);
      let d = Math.max(0, Math.min(1, v)) * total;
      let rolled = 0;
      for (const [i, l] of path.entries()) {
        const k = Math.min(1, d / l.len);
        if (d <= l.len || i === path.length - 1) {
          // En roulant : ligne droite. En tombant : chute accélérée, puis un petit rebond.
          const h = l.y1 - l.y0;
          const drop = k < 0.72 ? (k / 0.72) ** 2 : 1 - Math.sin(((k - 0.72) / 0.28) * Math.PI) * 0.16;
          x.set(l.x0 + (l.x1 - l.x0) * k - r);
          y.set((l.fall ? l.y0 + h * drop : l.y0) - r * 2);
          spin.set(((rolled + (l.x1 - l.x0) * k) / r) * (180 / Math.PI));
          setNow(l.fall && k > 0.6 ? l.step + 1 : l.step);
          return;
        }
        rolled += l.x1 - l.x0;
        d -= l.len;
      }
    },
    [x, y, spin],
  );

  // Trajet mesuré sur les vraies marches, pour suivre toutes les tailles d'écran
  useEffect(() => {
    const root = box.current!;
    const measure = () => {
      const o = root.getBoundingClientRect();
      const r = (ball.current?.offsetWidth ?? 40) / 2;
      const steps = [...root.querySelectorAll<HTMLElement>("[data-step]")].map((el) => {
        const b = el.getBoundingClientRect();
        return { l: b.left - o.left, r: b.right - o.left, t: b.top - o.top };
      });
      const column = steps.length > 1 && steps[1].l < steps[0].r - 40;
      const path: Leg[] = [];
      const add = (step: number, fall: boolean, x0: number, y0: number, x1: number, y1: number) => path.push({ step, fall, x0, y0, x1, y1, len: Math.max(1, fall ? Math.abs(y1 - y0) * 0.75 + Math.abs(x1 - x0) : Math.abs(x1 - x0)) });
      steps.forEach((s, i) => {
        const next = steps[i + 1];
        if (!column) {
          const from = i ? s.l + r * 1.2 : s.l + r;
          const to = next ? s.r - r * 0.2 : s.r - r * 1.6;
          add(i, false, from, s.t, to, s.t);
          if (next) add(i, true, to, s.t, next.l + r * 1.2, next.t);
        } else {
          const right = i % 2 === 0;
          const from = right ? (i ? s.l + r * 1.3 : s.l + r) : s.r - r * 1.3;
          const edge = right ? s.r + r * 0.7 : s.l - r * 0.7;
          const to = next ? edge : right ? s.r - r * 1.6 : s.l + r * 1.6;
          add(i, false, from, s.t, to, s.t);
          if (next) add(i, true, to, s.t, right ? next.r - r * 1.3 : next.l + r * 1.3, next.t);
        }
      });
      legs.current = path;
      place(reduce ? 0 : p.get());
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, [place, p, reduce]);

  useMotionValueEvent(p, "change", (v) => !reduce && place(v));

  return (
    <section className="container-rb py-20 md:py-32" aria-labelledby="process">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
        <RevealText id="process" text={t(S.processTitle)} className="text-[clamp(40px,7vw,92px)] font-extrabold leading-[0.95] tracking-[-0.055em]" />
        <p className="max-w-sm text-[17px] leading-relaxed text-muted md:pb-2 md:text-[18px]">{t(S.processSub)}</p>
      </div>
      <div ref={box} className="relative mt-24 md:mt-32">
        <motion.span ref={ball} aria-hidden style={{ x, y }} className="absolute left-0 top-0 z-10 block size-12 md:size-[72px]">
          <motion.span style={{ rotate: spin }} className="block size-full">
            <DotFace mood={now === S.process.length - 1 ? "wow" : "calm"} className="size-full" />
          </motion.span>
        </motion.span>
        <ol className="grid gap-[72px] md:grid-cols-4 md:gap-0">
          {S.process.map((s, i) => {
            const on = reduce || now >= i;
            const current = !reduce && now === i;
            return (
              <li
                key={i}
                data-step
                className={`flex min-h-[230px] w-[84%] flex-col rounded-[24px] p-6 transition-colors duration-500 md:min-h-0 md:w-auto md:rounded-none md:p-4 lg:p-7 ${
                  i % 2 ? "ml-auto md:ml-0" : ""
                } ${["md:mt-0 md:rounded-l-[28px] md:!rounded-tr-none", "md:mt-[90px]", "md:mt-[180px]", "md:mt-[270px] md:!rounded-r-[28px]"][i]} ${
                  current ? "bg-azure text-ink" : on ? "bg-ink text-white" : "bg-mist text-ink"
                }`}
              >
                <span className="text-[clamp(56px,6vw,88px)] font-extrabold leading-none tracking-[-0.07em]">{i + 1}</span>
                <div className="mt-auto pt-10 md:mt-0 md:min-h-[250px] md:pt-8">
                  <h3 className="text-[25px] font-bold leading-tight tracking-[-0.035em] md:text-[20px] lg:text-[28px]">{t(s.title)}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed md:text-[15px] lg:text-[16px]">{t(s.text)}</p>
                  <p className="mt-4 text-[15px] font-semibold">{t(s.duration)}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
