"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { AGENCY, CLIENT_LOGOS } from "@/lib/content";
import { PROJECTS, type Project } from "@/lib/projects";
import { RevealText } from "../motion";
import { wordmarkClass } from "../ProjectVisuals";

/** Mur des marques : chaque case prend les couleurs de sa marque, depuis l'endroit où la souris est entrée. */
export default function NameWall() {
  const { t } = useLang();
  return (
    <section className="container-rb py-20 md:py-28" aria-labelledby="mur">
      <RevealText id="mur" text={t(AGENCY.wallTitle)} className="max-w-4xl text-[clamp(36px,6vw,76px)] font-extrabold leading-[1] tracking-[-0.045em]" />
      <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-black/10 ring-1 ring-black/10 md:mt-16 md:grid-cols-3 md:rounded-[32px]">
        {CLIENT_LOGOS.length
          ? CLIENT_LOGOS.map((c) => (
              <li key={c.src} className="grid aspect-[3/2] place-items-center bg-white p-8 md:p-14">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.src} alt={c.name} loading="lazy" className="max-h-full max-w-full object-contain" />
              </li>
            ))
          : PROJECTS.map((p, i) => (
              <li key={p.slug} className={`bg-white ${i === PROJECTS.length - 1 && PROJECTS.length % 2 ? "col-span-2 md:col-span-1" : ""}`}>
                <Cell p={p} />
              </li>
            ))}
      </ul>
    </section>
  );
}

function Cell({ p }: { p: Project }) {
  const reduce = useReducedMotion();
  const [s, setS] = useState({ on: false, x: 50, y: 50 });
  const at = (e: React.PointerEvent, on: boolean) => {
    const r = e.currentTarget.getBoundingClientRect();
    setS({ on, x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  const name = (
    <span className={`${wordmarkClass[p.wordmarkStyle || "lowercase"]} max-w-full text-center text-[clamp(20px,2.5vw,34px)] leading-[1.1]`}>{p.name}</span>
  );
  return (
    <Link
      href={`/projets/${p.slug}/`}
      className="relative grid h-[clamp(130px,19vw,250px)] place-items-center overflow-hidden px-4 focus-visible:z-10 focus-visible:outline-offset-[-6px]"
      onPointerEnter={(e) => at(e, true)}
      onPointerLeave={(e) => at(e, false)}
      onFocus={() => setS({ on: true, x: 50, y: 50 })}
      onBlur={() => setS((v) => ({ ...v, on: false }))}
    >
      {name}
      <motion.span
        aria-hidden
        className="absolute inset-0 grid place-items-center px-4"
        style={{ background: p.brand.bg, color: p.brand.fg }}
        initial={false}
        animate={{ clipPath: `circle(${s.on ? 150 : 0}% at ${s.x}% ${s.y}%)` }}
        transition={{ duration: reduce ? 0 : 0.6, ease: [0.65, 0, 0.35, 1] }}
      >
        {name}
      </motion.span>
    </Link>
  );
}
