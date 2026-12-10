"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { NAV, CTA_LABEL, FOOTER, CONTACT } from "@/lib/content";
import { SERVICES } from "@/lib/services";
import SocialIcons from "./SocialIcons";
import { Logo } from "./Header";
import LangToggle from "./LangToggle";

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white">
      <div className="container-rb pb-28 pt-16 md:pb-12 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo className="text-[34px] text-white" />
            <p className="mt-4 max-w-sm text-[15.5px] leading-relaxed text-white/60">{t(FOOTER.tagline)}</p>
            <div className="mt-6">
              <SocialIcons tone="dark" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/40">{t(FOOTER.pages)}</h2>
              <ul className="space-y-2.5 text-[15px]">
                {[...NAV, { href: "/demarrer-un-projet/", label: CTA_LABEL }].map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="text-white/80 transition hover:text-azure">
                      {t(n.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/40">{t(FOOTER.services)}</h2>
              <ul className="space-y-2.5 text-[15px]">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <Link href={`/services/#${s.id}`} className="text-white/80 transition hover:text-azure">
                      {t(s.title)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/40">{t(FOOTER.contact)}</h2>
              <ul className="space-y-2.5 text-[15px] text-white/80">
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="break-all transition hover:text-azure">
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${CONTACT.phoneHref}`} className="transition hover:text-azure">
                    {CONTACT.phone}
                  </a>
                </li>
                <li className="text-white/60">{t(CONTACT.address)}</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-6 text-[13.5px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} Reborn. {t(FOOTER.rights)}
          </p>
          <div className="flex items-center gap-5">
            <span>{t(FOOTER.legal)}</span>
            <span>{t(FOOTER.privacy)}</span>
            <LangToggle className="!bg-white/15 [&_button]:!text-white/70 [&_button[aria-checked=true]]:!text-ink" />
          </div>
        </div>
      </div>
    </footer>
  );
}
