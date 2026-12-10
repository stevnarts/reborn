"use client";

import { useLang } from "@/lib/i18n";
import { Pill } from "@/components/ui";

export default function NotFound() {
  const { t } = useLang();
  return (
    <section className="container-rb flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <p className="text-[clamp(96px,18vw,200px)] font-extrabold leading-none tracking-[-0.06em]">
        404<span className="text-azure">.</span>
      </p>
      <p className="mt-4 max-w-md text-[19px] text-muted">
        {t({ fr: "Cette page n'existe pas (encore). Elle attend peut-être sa renaissance.", en: "This page doesn't exist (yet). Maybe it's waiting to be reborn." })}
      </p>
      <Pill href="/" className="mt-8" icon>
        {t({ fr: "Retour à l'accueil", en: "Back to home" })}
      </Pill>
    </section>
  );
}
