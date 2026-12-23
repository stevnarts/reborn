"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CONTACT, CTA_LABEL, NAV } from "@/lib/content";
import { getProject } from "@/lib/projects";
import LangToggle from "./LangToggle";
import { Pill } from "./ui";

/** Fond sur lequel le menu est posé : page blanche, image ou section sombre, aplat azur. */
type Tone = "light" | "dark" | "azure";

const bars: Record<Tone, string> = {
  light: "bg-white/85",
  dark: "bg-ink/75",
  azure: "bg-azure/85",
};

export function Logo({ tone = "light", className = "" }: { tone?: Tone; className?: string }) {
  return (
    <span className={`text-[24px] font-extrabold tracking-[-0.045em] ${className}`}>
      reborn<span className={`transition-colors duration-300 ${tone === "azure" ? "text-white" : "text-azure"}`}>.</span>
    </span>
  );
}

/**
 * Section qui passe sous le menu : la première qui porte un attribut data-theme, sinon la page blanche.
 * `data-still` signale une image figée sous le menu : rien n'y défile, le menu se passe de fond.
 */
const lookUnder = (): { tone: Tone; still: boolean } => {
  const under = document.elementsFromPoint(window.innerWidth / 2, 34).find((el) => !el.closest("[data-chrome]"));
  const section = under?.closest<HTMLElement>("[data-theme]");
  return { tone: (section?.dataset.theme as Tone | undefined) ?? "light", still: section?.dataset.still !== undefined };
};

/** Fond du menu à l'arrivée sur une page, avant tout défilement : une photo sur l'accueil et les études de cas. */
const toneAtTop = (path: string): Tone => {
  const slug = path.match(/^\/projets\/([^/]+)/)?.[1];
  if (slug) return getProject(slug)?.bright ? "light" : "dark";
  return path === "/" ? "dark" : "light";
};

/**
 * Menu : il s'efface quand on descend, pour laisser l'écran aux images, et revient dès qu'on remonte.
 */
export default function Header() {
  const { t, lang } = useLang();
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [bare, setBare] = useState(true);
  const [away, setAway] = useState(false);
  const [under, setUnder] = useState<Tone>(toneAtTop(pathname));
  const fr = lang === "fr";

  useEffect(() => {
    let raf = 0;
    let last = window.scrollY;
    const check = () => {
      raf = 0;
      const y = window.scrollY;
      const { tone, still } = lookUnder();
      setUnder(tone);
      setBare(still || y < 12);
      // Quelques pixels de marge : un doigt qui tremble ne fait pas clignoter le menu
      if (y < 120) setAway(false);
      else if (Math.abs(y - last) > 6) setAway(y > last);
      if (y < 120 || Math.abs(y - last) > 6) last = y;
    };
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
    setAway(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const tone: Tone = open ? "light" : under;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <div data-chrome>
      <a href="#page" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white">
        {fr ? "Aller au contenu" : "Skip to content"}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,color] duration-500 ease-[var(--ease-ios)] focus-within:translate-y-0 ${away && !open ? "-translate-y-full" : ""} ${tone === "dark" ? "text-white" : "text-ink"}`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div aria-hidden className={`absolute inset-0 backdrop-blur-xl backdrop-saturate-150 transition-[opacity,background-color] duration-300 ${bars[tone]} ${bare && !open ? "opacity-0" : ""}`} />
        <div className="wrap relative flex h-16 items-center justify-between gap-4 md:h-[76px]">
          <Link href="/" aria-label={fr ? "Reborn, accueil" : "Reborn, home"} className="shrink-0 lg:flex-1">
            <Logo tone={tone} />
          </Link>

          <nav aria-label={fr ? "Navigation principale" : "Main navigation"} className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) => {
              const on = isActive(item.href);
              return (
                <Link key={item.href} href={item.href} aria-current={on ? "page" : undefined} className="group relative py-3 text-[15.5px] font-medium tracking-[-0.01em]">
                  {t(item.label)}
                  <span
                    aria-hidden
                    className={`absolute bottom-0.5 left-1/2 size-[5px] -translate-x-1/2 rounded-full transition-[transform,background-color] duration-300 ${tone === "azure" ? "bg-white" : "bg-azure"} ${on ? "scale-100" : "scale-0 group-hover:scale-100"}`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-end gap-3 lg:flex-1">
            <LangToggle className="hidden sm:flex" tone={tone} />
            <Link
              href="/demarrer-un-projet/"
              className={`hidden h-11 items-center whitespace-nowrap rounded-full px-5 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-300 md:inline-flex ${tone === "dark" ? "bg-white text-ink hover:bg-[#e8ebef]" : "bg-ink text-white hover:bg-[#2b2b2d]"}`}
            >
              {t(CTA_LABEL)}
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? (fr ? "Fermer le menu" : "Close menu") : fr ? "Ouvrir le menu" : "Open menu"}
              className="-mr-2.5 grid size-11 place-items-center rounded-full lg:hidden"
            >
              {open ? <X className="size-6" strokeWidth={1.8} /> : <Menu className="size-6" strokeWidth={1.8} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            data-lenis-prevent
            className="fixed inset-0 z-[45] overflow-y-auto bg-white lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="wrap flex min-h-full flex-col justify-between gap-12 pb-[max(20px,env(safe-area-inset-bottom))] pt-[112px]">
              <nav aria-label={fr ? "Navigation principale" : "Main navigation"}>
                <ul className="text-[clamp(44px,14vw,84px)] font-medium leading-[1.14] tracking-[-0.055em]">
                  {NAV.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
                        {t(item.label)}
                        {isActive(item.href) && <span aria-hidden className="dot" />}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div>
                <div className="mb-6 flex flex-wrap items-end justify-between gap-x-3 gap-y-5 text-body leading-[1.7]">
                  <p>
                    <a href={`mailto:${CONTACT.email}`} className="whitespace-nowrap">
                      {CONTACT.email}
                    </a>
                    <br />
                    <a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
                  </p>
                  <LangToggle />
                </div>
                <Pill href="/demarrer-un-projet/" tone="azure" className="w-full">
                  {t(CTA_LABEL)}
                </Pill>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
