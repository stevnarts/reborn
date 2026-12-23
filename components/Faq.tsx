"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { useLang, type L } from "@/lib/i18n";

/** Questions fréquentes : une réponse ouverte à la fois. */
export default function Faq({ title, items }: { title: L; items: { q: L; a: L }[] }) {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section className="wrap section grid gap-x-6 gap-y-10 lg:grid-cols-12" aria-labelledby={`${uid}-title`}>
      <h2 id={`${uid}-title`} className="text-title text-balance lg:col-span-5">
        {t(title)}
      </h2>
      <div className="border-b border-line lg:col-span-7">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="border-t border-line">
              <h3>
                <button
                  type="button"
                  id={`${uid}-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${uid}-a-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left text-heading transition-colors duration-300 hover:text-azure md:py-8"
                >
                  {t(item.q)}
                  <Plus aria-hidden className={`mt-[0.1em] size-7 shrink-0 transition-transform duration-500 ease-[var(--ease-ios)] ${isOpen ? "rotate-45" : ""}`} strokeWidth={1.6} />
                </button>
              </h3>
              <div
                id={`${uid}-a-${i}`}
                role="region"
                aria-labelledby={`${uid}-q-${i}`}
                className={`grid transition-[grid-template-rows,visibility] duration-500 ease-[var(--ease-ios)] ${isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[40em] pb-8 pr-10 text-body text-graphite md:pb-10">{t(item.a)}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
