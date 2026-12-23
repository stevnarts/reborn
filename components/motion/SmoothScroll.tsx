"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Défilement fluide à inertie (style Framer), uniquement à la souris / au trackpad.
 * Le tactile garde le défilement natif d'iOS. Désactivé si l'utilisateur réduit les animations.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      // Lenis tient déjà compte de la marge de défilement (scroll-mt) de chaque ancre
      anchors: true,
    });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Bloque le défilement de la page quand un panneau plein écran est ouvert
    const obs = new MutationObserver(() => {
      if (document.documentElement.style.overflow === "hidden" || document.body.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    obs.observe(document.body, { attributes: true, attributeFilter: ["style"] });

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  // Retour en haut à chaque changement de page
  useEffect(() => {
    const l = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (l && !window.location.hash) l.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
