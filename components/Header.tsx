"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { NAV, CTA_LABEL } from "@/lib/content";
import LangToggle from "./LangToggle";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`text-[22px] font-extrabold tracking-[-0.045em] ${className}`}>
      reborn<span className="text-azure">.</span>
    </span>
  );
}

export default function Header() {
  const { t, lang } = useLang();
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        {lang === "fr" ? "Aller au contenu" : "Skip to content"}
      </a>
      <header
        className={`glass fixed inset-x-0 top-0 z-50 border-b transition-[border-color,box-shadow] duration-500 ${
          scrolled ? "border-black/[0.06] shadow-[0_1px_0_rgba(0,0,0,0.02)]" : "border-transparent"
        }`}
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
                className={`relative rounded-full px-4 py-2 text-[15px] font-semibold transition-colors duration-300 ${
                  isActive(item.href) ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {isActive(item.href) && (
                  <motion.span layoutId="nav-active" className="absolute inset-0 -z-10 rounded-full bg-black/[0.05]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                )}
                {t(item.label)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <LangToggle className="hidden sm:flex" />
            <Link
              href="/demarrer-un-projet/"
              className="hidden h-10 items-center gap-1.5 rounded-full bg-ink px-5 text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-azure active:scale-95 md:inline-flex"
            >
              {t(CTA_LABEL)}
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? (lang === "fr" ? "Fermer le menu" : "Close menu") : lang === "fr" ? "Ouvrir le menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-full bg-black/[0.05] text-ink transition active:scale-90 lg:hidden"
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
