"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { NAV, CTA_LABEL } from "@/lib/content";
import LangToggle from "./LangToggle";
import { RollText, useMagnetic } from "./motion";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`text-[22px] font-extrabold tracking-[-0.045em] ${className}`}>
      reborn<span className="text-azure">.</span>
    </span>
  );
}

const MotionLink = motion.create(Link);

export default function Header() {
  const { t, lang } = useLang();
  const magnetic = useMagnetic(0.25);
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkZone, setDark] = useState(false);

  // Le header passe en sombre quand il survole une section sombre (manifeste, footer).
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      setScrolled(window.scrollY > 8);
      const header = document.querySelector("header");
      const under = document.elementsFromPoint(window.innerWidth / 2, 36).find((el) => !header?.contains(el));
      const zone = under?.closest<HTMLElement>("[data-theme='dark']");
      let d = false;
      if (zone) {
        const m = getComputedStyle(zone).backgroundColor.match(/[\d.]+/g);
        if (m) {
          const [r, g, b, a = "1"] = m.map(Number) as unknown as [number, number, number, number?];
          d = Number(a) > 0.5 && (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.35;
        }
      }
      setDark(d);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const dark = darkZone && !open;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <>
      <a href="#page" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        {lang === "fr" ? "Aller au contenu" : "Skip to content"}
      </a>
      <header
        data-dark={dark || undefined}
        className={`glass fixed inset-x-0 top-0 z-50 border-b transition-[border-color,box-shadow,background-color,color] duration-500 ${
          dark ? "!bg-[rgba(10,10,10,0.6)] text-white" : "text-ink"
        } ${dark ? "border-white/10" : scrolled ? "border-black/[0.06] shadow-[0_1px_0_rgba(0,0,0,0.02)]" : "border-transparent"}`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="container-rb flex h-16 items-center justify-between gap-4 md:h-[72px]">
          <Link href="/" aria-label="Reborn, accueil" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`group relative rounded-full px-4 py-2 text-[15px] font-semibold transition-colors duration-300 ${
                  isActive(item.href) ? (dark ? "text-white" : "text-ink") : dark ? "text-white/60 hover:text-white" : "text-muted hover:text-ink"
                }`}
              >
                {isActive(item.href) && (
                  <motion.span
                    layoutId="nav-active"
                    className={`absolute inset-0 -z-10 rounded-full transition-colors duration-500 ${dark ? "bg-white/[0.12]" : "bg-black/[0.05]"}`}
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <RollText text={t(item.label)} />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <LangToggle className="hidden sm:flex" tone={dark ? "dark" : "light"} />
            <MotionLink
              href="/demarrer-un-projet/"
              {...magnetic}
              className={`group hidden h-10 items-center gap-1.5 rounded-full px-5 text-[14.5px] font-semibold transition-[background-color,color,scale] duration-300 hover:bg-azure hover:text-white active:scale-95 md:inline-flex ${
                dark ? "bg-white text-ink" : "bg-ink text-white"
              }`}
            >
              <RollText text={t(CTA_LABEL)} />
            </MotionLink>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? (lang === "fr" ? "Fermer le menu" : "Close menu") : lang === "fr" ? "Ouvrir le menu" : "Open menu"}
              className={`grid size-10 place-items-center rounded-full transition active:scale-90 lg:hidden ${dark ? "bg-white/[0.12] text-white" : "bg-black/[0.05] text-ink"}`}
            >
              {open ? <X className="size-5" strokeWidth={1.8} /> : <Menu className="size-5" strokeWidth={1.8} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            data-lenis-prevent
            className="fixed inset-0 z-40 bg-white/85 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Menu mobile" className="container-rb flex h-full flex-col pb-10 pt-28">
              <ul className="flex flex-col gap-1">
                {[...NAV, { href: "/demarrer-un-projet/", label: CTA_LABEL }].map((item, i) => (
                  <motion.li key={item.href} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, type: "spring", stiffness: 260, damping: 24 }}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-[32px] font-bold tracking-[-0.03em] transition active:bg-mist ${isActive(item.href) ? "text-azure" : "text-ink"}`}
                    >
                      {t(item.label)}
                      <ArrowUpRight className="size-6 text-muted" strokeWidth={1.6} />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto flex items-center justify-between rounded-3xl bg-mist p-4">
                <span className="text-[15px] font-semibold">{lang === "fr" ? "Langue" : "Language"}</span>
                <LangToggle />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
