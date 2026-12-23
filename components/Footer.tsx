"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { CLOSING, CONTACT, CTA_LABEL, FOOTER, NAV } from "@/lib/content";
import { SERVICES } from "@/lib/services";
import { LightText, useCalm } from "./motion";
import { Dot, Pill } from "./ui";

/** Fin de toutes les pages : l'invitation à démarrer un projet, les liens utiles, puis le nom en grand. */
export default function Footer({ year }: { year: number }) {
  const { t } = useLang();
  const pathname = usePathname() || "/";
  // La page de contact est déjà l'invitation : on ne la répète pas dessous
  const invite = !pathname.startsWith("/demarrer-un-projet");

  return (
    <footer data-theme="dark" className="overflow-hidden bg-ink text-white">
      {invite && (
        <div className="wrap pt-[clamp(110px,13vw,220px)]">
          <LightText as="h2" text={t(CLOSING.title)} dim={0.24} className="-ml-[0.04em] max-w-[10.5em] text-display text-balance" />
          <div className="mt-[clamp(32px,3.6vw,60px)] flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
            <Pill href="/demarrer-un-projet/" tone="azure">
              {t(CTA_LABEL)}
            </Pill>
            <p className="text-body text-white/75">{t(CLOSING.sub)}</p>
          </div>
        </div>
      )}

      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-12 pt-[clamp(96px,11vw,190px)] text-body md:grid-cols-4">
        <Column title={t(FOOTER.pages)}>
          {NAV.map((n) => (
            <FooterLink key={n.href} href={n.href}>
              {t(n.label)}
            </FooterLink>
          ))}
        </Column>
        <Column title={t(FOOTER.services)} className="max-md:row-span-2">
          {SERVICES.map((s) => (
            <FooterLink key={s.id} href={`/services/#${s.id}`}>
              {t(s.title)}
            </FooterLink>
          ))}
        </Column>
        <Column title={t(FOOTER.follow)}>
          {CONTACT.socials.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                {s.name}
              </a>
            </li>
          ))}
        </Column>
        {/* Sur mobile, le contact passe en premier, sur toute la largeur */}
        <Column title={t(FOOTER.contact)} className="max-md:order-first max-md:col-span-2">
          <li>
            <a href={`mailto:${CONTACT.email}`} className={link}>
              {mailbox}@<wbr />
              <span className="whitespace-nowrap">{domain}</span>
            </a>
          </li>
          <li>
            <a href={`tel:${CONTACT.phoneHref}`} className={link}>
              {CONTACT.phone}
            </a>
          </li>
          <li className="pt-1.5 text-white/75">{t(CONTACT.address)}</li>
        </Column>
      </div>

      <BigName />

      <div className="wrap flex flex-wrap gap-x-8 gap-y-2 pb-[max(24px,env(safe-area-inset-bottom))] pt-6 text-small text-white/60">
        <p>
          © {year} Reborn. {t(FOOTER.rights)}
        </p>
        <p className="flex gap-6">
          <span>{t(FOOTER.legal)}</span>
          <span>{t(FOOTER.privacy)}</span>
        </p>
      </div>
    </footer>
  );
}

// Sur une colonne étroite, l'adresse passe à la ligne après l'arobase, jamais au milieu du nom
const [mailbox, domain] = CONTACT.email.split("@");

const link = "inline-block py-1 transition-colors duration-300 hover:text-azure";

function Column({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h2 className="text-white/60">{title}</h2>
      <ul className="mt-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className={link}>
        {children}
      </Link>
    </li>
  );
}

/** « reborn. » sur toute la largeur, qui se lève avec la fin du défilement. */
function BigName() {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 96%"] });
  const y = useTransform(scrollYProgress, [0, 1], ["58%", "0%"]);
  return (
    <div ref={ref} aria-hidden className="wrap mt-[clamp(64px,7vw,120px)] select-none">
      <div className="@container overflow-hidden">
        <motion.p style={{ y: calm ? 0 : y }} className="-ml-[0.05em] whitespace-nowrap text-[29.6cqw] font-extrabold leading-[0.86] tracking-[-0.055em]">
          reborn
          <Dot className="!ml-[0.03em]" />
        </motion.p>
      </div>
    </div>
  );
}
