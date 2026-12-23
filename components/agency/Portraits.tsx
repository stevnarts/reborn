"use client";

import { motion, useReducedMotion } from "motion/react";
import { forwardRef, useState } from "react";
import { useLang, type L } from "@/lib/i18n";

/** Portraits du media day du Racing Club Chambéry. `x` et `y` placent le visage dans le cadre, `open` quand il est agrandi. */
const PEOPLE: { src: string; alt: L; x: number; open: string }[] = [
  {
    src: "/projets/racing-club-chambery/hynsa.jpg",
    alt: { fr: "Joueur du Racing Club Chambéry, la main tendue vers l'objectif", en: "Racing Club Chambéry player reaching out to the lens" },
    x: 34,
    open: "40% 16%",
  },
  {
    src: "/projets/racing-club-chambery/corentin-jaune.jpg",
    alt: { fr: "Gardien en jaune et noir, les deux gants devant l'objectif", en: "Goalkeeper in yellow and black, both gloves in front of the lens" },
    x: 41,
    open: "50% 10%",
  },
  {
    src: "/projets/racing-club-chambery/abdoulaye.jpg",
    alt: { fr: "Joueur qui regarde à travers ses mains comme dans des jumelles", en: "Player looking through his hands like binoculars" },
    x: 50,
    open: "50% 22%",
  },
  {
    src: "/projets/racing-club-chambery/matheo-poing.jpg",
    alt: { fr: "Joueur souriant qui tend le poing vers l'objectif", en: "Smiling player holding his fist out to the lens" },
    x: 68,
    open: "50% 24%",
  },
  {
    src: "/projets/racing-club-chambery/romain.jpg",
    alt: { fr: "Joueur hilare, façon selfie", en: "Laughing player, selfie style" },
    x: 50,
    open: "50% 16%",
  },
];

/** Bande de portraits : celui qu'on survole, qu'on touche ou qu'on atteint au clavier prend la place des autres. */
const Portraits = forwardRef<HTMLDivElement, { label: string }>(function Portraits({ label }, ref) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(1);
  return (
    <div ref={ref} role="group" aria-label={label} className="flex h-[clamp(380px,58vh,620px)] gap-2 md:gap-3">
      {PEOPLE.map((p, i) => {
        const on = open === i;
        return (
          <motion.button
            key={p.src}
            type="button"
            aria-pressed={on}
            aria-label={t(p.alt)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
            onFocus={() => setOpen(i)}
            onClick={() => setOpen(i)}
            initial={reduce ? false : { y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1, flexGrow: on ? 5 : 1 }}
            transition={{
              y: { type: "spring", stiffness: 120, damping: 18, delay: 0.5 + i * 0.07 },
              opacity: { duration: 0.2, delay: 0.5 + i * 0.07 },
              flexGrow: reduce ? { duration: 0 } : { type: "spring", stiffness: 190, damping: 25 },
            }}
            className="relative min-w-0 basis-0 overflow-hidden rounded-[22px] bg-mist md:rounded-[28px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.src}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-[object-position] duration-700 ease-[var(--ease-ios)]"
              style={{ objectPosition: on ? p.open : `${p.x}% 20%` }}
            />
          </motion.button>
        );
      })}
    </div>
  );
});

export default Portraits;
