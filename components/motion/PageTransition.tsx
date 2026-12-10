"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

type Phase = "idle" | "cover" | "reveal";

const NavigateContext = createContext<(href: string) => void>(() => {});
export const useTransitionNavigate = () => useContext(NavigateContext);

const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Transition « rideau » entre les pages : un voile azur puis noir monte, la page change dessous,
 * puis le rideau repart vers le haut. Intercepte les liens internes du site.
 */
export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const target = useRef<string | null>(null);
  const pushed = useRef(false);
  const safety = useRef<number | undefined>(undefined);

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);
      if (reduce || url.pathname === window.location.pathname || phase !== "idle") {
        router.push(url.pathname + url.search + url.hash);
        return;
      }
      target.current = url.pathname + url.search + url.hash;
      pushed.current = false;
      setPhase("cover");
    },
    [router, reduce, phase],
  );

  // Interception des clics sur les liens internes (avant le composant Link de Next)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href) return;
      if ((a.target && a.target !== "_self") || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      if (reduce) return;
      e.preventDefault();
      navigate(a.href);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate, reduce]);

  // La nouvelle page est affichée : on lève le rideau
  useEffect(() => {
    if (phase === "cover" && pushed.current) {
      window.clearTimeout(safety.current);
      const id = window.setTimeout(() => setPhase("reveal"), 120);
      return () => window.clearTimeout(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const onCovered = () => {
    if (phase !== "cover" || !target.current) return;
    pushed.current = true;
    router.push(target.current);
    safety.current = window.setTimeout(() => setPhase("reveal"), 2500);
  };

  const layer = (delay: number) =>
    phase === "idle"
      ? { y: "100%", transition: { duration: 0 } }
      : phase === "cover"
        ? { y: "0%", transition: { duration: 0.6, ease: EASE, delay } }
        : { y: "-100%", transition: { duration: 0.7, ease: EASE, delay: 0.08 - delay } };

  return (
    <NavigateContext.Provider value={navigate}>
      {children}
      <div aria-hidden className={`fixed inset-0 z-[110] ${phase === "idle" ? "pointer-events-none" : ""}`} style={{ visibility: phase === "idle" ? "hidden" : "visible" }}>
        <motion.div
          className="absolute inset-0 bg-azure"
          initial={false}
          animate={layer(0)}
          onAnimationComplete={() => {
            if (phase === "reveal") setPhase("idle");
          }}
        />
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-ink"
          initial={false}
          animate={layer(0.08)}
          onAnimationComplete={() => {
            if (phase === "cover") onCovered();
          }}
        >
          <motion.span
            className="text-[clamp(56px,12vw,150px)] font-extrabold leading-none tracking-[-0.05em] text-white"
            animate={phase === "cover" ? { opacity: 1, y: 0 } : { opacity: 0, y: phase === "reveal" ? -30 : 30 }}
            transition={{ duration: 0.45, ease: EASE, delay: phase === "cover" ? 0.25 : 0 }}
          >
            reborn<span className="text-azure">.</span>
          </motion.span>
        </motion.div>
      </div>
    </NavigateContext.Provider>
  );
}
