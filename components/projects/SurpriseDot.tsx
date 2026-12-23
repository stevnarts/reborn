"use client";

import Link from "next/link";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState, type RefObject } from "react";
import { ArrowUpRight, Shuffle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { PROJECTS_PAGE as P } from "@/lib/content";
import { getProject } from "@/lib/projects";
import DotFace, { type Mood } from "../play/DotFace";
import { glideTo, hop, onWidthChange } from "../play/hop";

export type SurpriseHandle = { play: (from: HTMLElement | null) => void };

const card = (stage: HTMLElement, slug: string) => stage.querySelector<HTMLElement>(`[data-work="${slug}"] > a`);

/**
 * « Surprends-moi » : le point quitte le titre, rebondit de carte en carte, la page le suit,
 * et il se pose sur un projet choisi au hasard. Le focus passe sur le lien du projet.
 */
const SurpriseDot = forwardRef<SurpriseHandle, { stage: RefObject<HTMLElement | null>; slugs: string[] }>(function SurpriseDot({ stage, slugs }, ref) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useMotionValue(1);
  const sy = useMotionValue(1);
  const [shown, setShown] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [mood, setMood] = useState<Mood>("wow");
  const [size, setSize] = useState(56);
  const run = useRef(0);
  const last = useRef<string | null>(null);
  const link = useRef<HTMLAnchorElement>(null);
  const root = useRef<HTMLDivElement>(null);

  const play = useCallback(
    async (from: HTMLElement | null) => {
      const el = stage.current;
      if (!el || slugs.length === 0) return;
      const id = ++run.current;
      const small = window.innerWidth < 768;
      const s = small ? 46 : 60;
      setSize(s);
      setPicked(null);
      setMood("wow");
      // Pendant la course, les cartes ne réagissent plus à la souris : tous les regards sur le point
      el.dataset.playing = "";

      const pool = slugs.length > 1 ? slugs.filter((v) => v !== last.current) : slugs;
      const target = pool[Math.floor(Math.random() * pool.length)];
      last.current = target;

      const origin = () => el.getBoundingClientRect();
      /** Point de pose sur le bord haut d'une carte, dans le repère de la page */
      const spot = (slug: string, where: number) => {
        const c = card(el, slug);
        if (!c) return null;
        const r = c.getBoundingClientRect();
        const o = origin();
        return { c, x: r.left - o.left + r.width * where - s / 2, y: r.top - o.top - s, top: r.top + window.scrollY };
      };
      // Au-dessus de la carte, il faut la place du point, de sa bulle et de l'en-tête, même sur un écran bas
      const above = Math.max(s + 214, window.innerHeight * (small ? 0.34 : 0.3));
      const follow = (top: number, d: number) => glideTo(Math.max(0, top - above), d);

      const end = spot(target, small ? 0.82 : 0.86);
      if (!end) return;

      if (reduce) {
        x.set(end.x);
        y.set(end.y);
        follow(end.top, 0);
        setShown(true);
        setMood("happy");
        setPicked(target);
        delete el.dataset.playing;
        return;
      }

      // Départ : depuis le titre ou depuis la carte où il était posé
      if (from) {
        const r = from.getBoundingClientRect();
        const o = origin();
        x.set(r.left - o.left + r.width / 2 - s / 2);
        y.set(r.bottom - o.top - s);
        sx.set(Math.max(0.3, r.width / s));
        sy.set(Math.max(0.3, r.height / s));
      }
      setShown(true);

      // Étapes : quelques cartes entre la première et la carte tirée
      const goal = slugs.indexOf(target);
      const steps = slugs.length < 2 ? [] : goal === 0 ? [slugs[1]] : slugs.slice(Math.max(0, goal - 3), goal);
      for (const [i, slug] of steps.entries()) {
        const p = spot(slug, i % 2 ? 0.35 : 0.6);
        if (!p) continue;
        const d = i === 0 && from ? 0.72 : 0.5;
        follow(p.top, d + 0.15);
        await hop({ x, y, sx, sy }, p, { height: i === 0 && from ? 190 : 130, duration: d });
        if (run.current !== id) return;
        animate(p.c, { y: [0, 12, 0] }, { duration: 0.45, ease: [0.22, 1, 0.36, 1] });
      }
      const p = spot(target, small ? 0.82 : 0.86);
      if (!p) return;
      follow(p.top, 0.75);
      await hop({ x, y, sx, sy }, p, { height: 170, duration: 0.6 });
      if (run.current !== id) return;
      animate(p.c, { y: [0, 16, 0] }, { duration: 0.6, ease: [0.22, 1, 0.36, 1] });
      setMood("happy");
      setPicked(target);
      delete el.dataset.playing;
    },
    [stage, slugs, reduce, x, y, sx, sy],
  );
  useImperativeHandle(ref, () => ({ play }), [play]);

  const dismiss = useCallback(() => {
    run.current++;
    if (stage.current) delete stage.current.dataset.playing;
    setPicked(null);
    setShown(false);
  }, [stage]);

  // Le focus arrive sur le projet choisi : Entrée l'ouvre, Échap ou un appui ailleurs referme
  useEffect(() => {
    if (!picked) return;
    link.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
    const outside = (e: PointerEvent) => !root.current?.contains(e.target as Node) && dismiss();
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", outside);
    const off = onWidthChange(dismiss);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", outside);
      off();
    };
  }, [picked, dismiss]);

  // Changer de filtre fait partir le point : les cartes bougent sous lui
  const list = slugs.join();
  useEffect(() => dismiss, [list, dismiss]);

  const project = picked ? getProject(picked) : undefined;

  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          key="dot"
          ref={root}
          className="absolute left-0 top-0 z-30"
          style={{ x, y, width: size, height: size }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          <motion.span className="absolute inset-0 block origin-bottom" style={{ scaleX: sx, scaleY: sy }}>
            <DotFace mood={mood} className="size-full drop-shadow-[0_10px_14px_rgba(0,110,190,0.35)]" />
          </motion.span>
          <AnimatePresence>
            {project && (
              <motion.div
                key={project.slug}
                role="status"
                initial={{ opacity: 0, scale: 0.6, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 420, damping: 26 }}
                className="absolute bottom-[calc(100%+14px)] right-0 w-max origin-bottom-right rounded-[22px] rounded-br-md bg-ink p-4 text-white shadow-lift"
              >
                <p className="text-[15px] text-white/75">
                  {t(P.picked)} <span className="font-semibold text-white">{project.name}</span>
                </p>
                <div className="mt-3 flex gap-2">
                  <Link
                    ref={link}
                    href={`/projets/${project.slug}/`}
                    className="inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-azure px-4 text-[15px] font-semibold text-ink transition-colors hover:bg-white focus-visible:outline-white"
                  >
                    {t(P.open)}
                    <ArrowUpRight aria-hidden className="size-4" strokeWidth={2.2} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => play(null)}
                    className="inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/[0.14] px-4 text-[15px] font-semibold text-white transition-colors hover:bg-white/25 focus-visible:outline-white"
                  >
                    <Shuffle aria-hidden className="hidden size-4 sm:block" strokeWidth={2.2} />
                    {t(P.another)}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

export default SurpriseDot;
