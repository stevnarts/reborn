"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import type Lenis from "lenis";
import { ArrowDown } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SERVICES } from "@/lib/services";
import ServiceIcon from "./ServiceIcon";
import { RevealText } from "./motion";

const N = SERVICES.length;
const STEP = 360 / N;
/** Demi-largeur du palier : la roue marque une pause sur chaque service avant de tourner. */
const HOLD = 0.3;

const T = {
  eyebrow: { fr: "Un tour d'horizon", en: "The full picture" },
  title: { fr: "Six expertises, une seule marque", en: "Six areas of expertise, one brand" },
  hint: { fr: "Fais défiler", en: "Keep scrolling" },
  detail: { fr: "Voir le détail", en: "See the details" },
  go: { fr: "Aller au service", en: "Go to service" },
};

function stepped(k: number) {
  const f = Math.floor(k);
  const x = Math.min(1, Math.max(0, (k - f - HOLD) / (1 - 2 * HOLD)));
  return Math.min(N - 1, Math.max(0, f + x * x * (3 - 2 * x)));
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Roue des services (inspirée de dejongm.com) : épinglée pendant le scroll,
 * elle tourne d'un cran par service et met en avant l'expertise active.
 */
export default function ServicesWheel() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const raw = useTransform(scrollYProgress, (p) => p * (N - 1 + 2 * HOLD) - HOLD);
  const k = useTransform(raw, stepped);
  const smooth = useSpring(k, { stiffness: 90, damping: 22, mass: 0.6 });
  const kv = reduce ? k : smooth;
  const rotate = useTransform(kv, (v) => (reduce ? 0 : -v * STEP));
  const arc = useTransform(kv, (v) => Math.max(0.0001, v / (N - 1)));

  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  useMotionValueEvent(raw, "change", (v) => {
    const next = Math.min(N - 1, Math.max(0, Math.round(v)));
    if (next !== active) {
      setDir(next > active ? 1 : -1);
      setActive(next);
    }
  });

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    const y = top + ((i + HOLD) / (N - 1 + 2 * HOLD)) * range;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  };

  const s = SERVICES[active];

  return (
    <section aria-labelledby="wheel-title" className="relative">
      <div ref={ref} className="relative -mt-10 md:-mt-16" style={{ height: `calc(100svh + ${Math.round((N - 1 + 2 * HOLD) * 48)}svh)` }}>
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
          <div className="container-rb grid w-full items-center gap-7 pt-14 md:grid-cols-12 md:gap-10 md:pt-[72px]">
            {/* Panneau : service actif */}
            <div className="order-2 md:order-1 md:col-span-5">
              <p className="mb-4 hidden items-center gap-2 text-[14px] font-semibold text-azure md:inline-flex">
                <span className="size-1.5 rounded-full bg-azure" />
                {t(T.eyebrow)}
              </p>
              <RevealText
                as="h2"
                id="wheel-title"
                accent
                text={t(T.title)}
                className="hidden text-[clamp(34px,4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em] md:block"
              />
              <div className="relative min-h-[178px] md:mt-12 md:min-h-[420px] md:[@media(max-height:820px)]:min-h-[300px]">
                <AnimatePresence mode="wait" initial={false} custom={dir}>
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: dir * 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: dir * -18 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="text-[14px] font-semibold tabular-nums text-muted">
                      <span className="text-ink">{pad(active + 1)}</span> / {pad(N)}
                    </p>
                    <h3 className="mt-2 text-[clamp(28px,3.4vw,44px)] font-bold leading-[1.05] tracking-[-0.035em]">{t(s.title)}</h3>
                    <p className="mt-3 line-clamp-3 text-[16px] leading-relaxed text-graphite md:line-clamp-none md:text-[17px]">{t(s.description)}</p>
                    <ul className="mt-5 hidden flex-wrap gap-2 md:flex [@media(max-height:820px)]:!hidden">
                      {s.deliverables.slice(0, 3).map((d, j) => (
                        <motion.li
                          key={j}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.12 + j * 0.05, duration: 0.3 }}
                          className="rounded-full bg-mist px-3.5 py-1.5 text-[13.5px] font-medium text-graphite"
                        >
                          {t(d)}
                        </motion.li>
                      ))}
                    </ul>
                    <a href={`#${s.id}`} className="group mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-ink transition-colors hover:text-azure md:mt-7">
                      <span className="grid size-9 place-items-center rounded-full bg-ink text-white transition-colors group-hover:bg-azure">
                        <ArrowDown className="size-4 transition-transform duration-500 group-hover:translate-y-0.5" strokeWidth={2} />
                      </span>
                      {t(T.detail)}
                    </a>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-6 hidden gap-1.5 md:flex" role="group" aria-label={t(T.go)}>
                {SERVICES.map((x, i) => (
                  <button
                    key={x.id}
                    onClick={() => jump(i)}
                    aria-label={`${t(T.go)} ${t(x.title)}`}
                    aria-current={i === active ? "true" : undefined}
                    className={`h-9 rounded-full px-3 text-[13px] font-semibold tabular-nums transition-colors duration-300 ${
                      i === active ? "bg-ink text-white" : "bg-mist text-muted hover:text-ink"
                    }`}
                  >
                    {pad(i + 1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Roue */}
            <div className="order-1 md:order-2 md:col-span-7">
              <p className="mb-5 inline-flex items-center gap-2 text-[14px] font-semibold text-azure md:hidden">
                <span className="size-1.5 rounded-full bg-azure" />
                {t(T.eyebrow)}
              </p>
              <div className="relative mx-auto aspect-square w-[min(80vw,38svh)] md:w-[min(40vw,62svh,600px)]">
                <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90 overflow-visible">
                  <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(10,10,10,0.08)" strokeWidth="0.5" />
                  <motion.circle cx="50" cy="50" r="46" fill="none" stroke="#0096FF" strokeWidth="0.9" strokeLinecap="round" style={{ pathLength: arc }} />
                </svg>

                <motion.div className="absolute inset-0" style={{ rotate }}>
                  <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
                    {Array.from({ length: 72 }).map((_, i) => (
                      <line
                        key={i}
                        x1="50"
                        y1="12.5"
                        x2="50"
                        y2={i % 3 === 0 ? 15 : 13.8}
                        stroke={i % 3 === 0 ? "rgba(10,10,10,0.22)" : "rgba(10,10,10,0.12)"}
                        strokeWidth="0.35"
                        transform={`rotate(${i * 5} 50 50)`}
                      />
                    ))}
                  </svg>
                  {SERVICES.map((x, i) => (
                    <Node key={x.id} i={i} k={kv} wheel={rotate} label={t(x.title)} onClick={() => jump(i)}>
                      <ServiceIcon name={x.icon} className="size-[42%]" />
                    </Node>
                  ))}
                </motion.div>

                {/* Centre */}
                <div className="absolute inset-[24%] grid place-items-center rounded-full bg-mist">
                  <div className="text-center">
                    <p className="text-[clamp(40px,7vw,96px)] font-extrabold leading-none tracking-[-0.05em] tabular-nums md:text-[clamp(56px,6vw,96px)]">
                      <span className="relative inline-block overflow-hidden align-bottom">
                        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                          <motion.span
                            key={active}
                            className="inline-block"
                            initial={{ y: dir > 0 ? "100%" : "-100%" }}
                            animate={{ y: "0%" }}
                            exit={{ y: dir > 0 ? "-100%" : "100%" }}
                            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                          >
                            {pad(active + 1)}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                    </p>
                    <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-muted md:text-[13px]">{t(T.hint)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Node({
  i,
  k,
  wheel,
  label,
  onClick,
  children,
}: {
  i: number;
  k: MotionValue<number>;
  wheel: MotionValue<number>;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const d = useTransform(k, (v) => Math.min(1, Math.abs(v - i)));
  const bg = useTransform(d, [0, 1], ["#0096FF", "#ffffff"]);
  const fg = useTransform(d, [0, 1], ["#ffffff", "#0A0A0A"]);
  const scale = useTransform(d, [0, 1], [1.22, 0.92]);
  const rotate = useTransform(wheel, (r) => -(i * STEP) - r);
  return (
    <div className="pointer-events-none absolute inset-0" style={{ transform: `rotate(${i * STEP}deg)` }}>
      <motion.button
        type="button"
        onClick={onClick}
        aria-label={label}
        title={label}
        style={{ rotate, scale, backgroundColor: bg, color: fg }}
        className="pointer-events-auto absolute left-1/2 top-[4%] grid size-[17%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-soft ring-1 ring-black/[0.05]"
      >
        {children}
      </motion.button>
    </div>
  );
}
