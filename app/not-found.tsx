"use client";

import { useLang } from "@/lib/i18n";
import { PageTitle, Pill } from "@/components/ui";

export default function NotFound() {
  const { t } = useLang();
  return (
    <PageTitle
      title="404"
      lead={t({ fr: "Cette page n'existe pas (encore). Elle attend peut-être sa renaissance.", en: "This page doesn't exist (yet). Maybe it's waiting to be reborn." })}
    >
      <Pill href="/" className="mt-9">
        {t({ fr: "Retour à l'accueil", en: "Back to home" })}
      </Pill>
    </PageTitle>
  );
}
