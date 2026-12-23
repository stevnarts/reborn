"use client";

import { LayoutGroup, arc, motion } from "motion/react";
import { useId } from "react";
import { X } from "lucide-react";
import { useLang, type L } from "@/lib/i18n";
import { PROJECTS_PAGE as P } from "@/lib/content";
import { CATEGORIES, PROJECTS, SECTORS, type Category, type Project, type Sector } from "@/lib/projects";
import RollingNumber from "../play/RollingNumber";

export type Filter = { craft: Category | null; sector: Sector | null };
export const NO_FILTER: Filter = { craft: null, sector: null };

export const matches = (p: Project, f: Filter) => (!f.craft || p.category === f.craft) && (!f.sector || p.sectorId === f.sector);

const CRAFTS = CATEGORIES.filter((c): c is { id: Category; label: L } => c.id !== "all");

/**
 * Filtres par métier et par secteur, avec le nombre de projets de chaque case.
 * Un point bleu par groupe saute de case en case ; sans choix, il rentre près du titre du groupe.
 */
export default function Filters({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  const { t, lang } = useLang();
  const found = PROJECTS.filter((p) => matches(p, value)).length;
  const active = value.craft !== null || value.sector !== null;

  return (
    <div role="group" aria-label={t(P.filters)} className="relative grid gap-6 rounded-[28px] bg-mist p-6 md:gap-8 md:p-8 lg:grid-cols-[1fr_1fr_auto] lg:gap-10">
      <Group
        label={P.craft}
        items={CRAFTS.map((c) => ({ ...c, count: PROJECTS.filter((p) => matches(p, { ...value, craft: c.id })).length }))}
        selected={value.craft}
        onSelect={(craft) => onChange({ ...value, craft })}
      />
      <Group
        label={P.sector}
        items={SECTORS.map((s) => ({ id: s.id, label: s.label, count: PROJECTS.filter((p) => matches(p, { ...value, sector: s.id })).length }))}
        selected={value.sector}
        onSelect={(sector) => onChange({ ...value, sector })}
      />
      <div className="flex items-end justify-between gap-6 border-t border-black/[0.08] pt-6 lg:w-36 lg:flex-col lg:items-end lg:justify-between lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        <p aria-live="polite" className="flex items-baseline gap-2 lg:flex-col lg:items-end lg:gap-0">
          <RollingNumber value={found} className="text-[56px] font-extrabold leading-none tracking-[-0.05em] lg:text-[72px]" />
          <span className="text-[15px] font-medium text-graphite">{t(found === 1 || (found === 0 && lang === "fr") ? P.one : P.many)}</span>
        </p>
        <button
          type="button"
          onClick={() => onChange(NO_FILTER)}
          disabled={!active}
          className="inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-4 text-[14.5px] font-semibold text-white transition duration-300 hover:bg-[#262626] active:scale-95 disabled:pointer-events-none disabled:opacity-0"
        >
          <X aria-hidden className="size-4" strokeWidth={2.2} />
          {t(P.showAll)}
        </button>
      </div>
    </div>
  );
}

const jump = arc({ strength: 0.5 });

function Group<T extends string>({
  label,
  items,
  selected,
  onSelect,
}: {
  label: L;
  items: { id: T; label: L; count: number }[];
  selected: T | null;
  onSelect: (id: T | null) => void;
}) {
  const { t } = useLang();
  const uid = useId();

  const ball = (
    <motion.span
      layoutId={`${uid}-ball`}
      className="absolute inset-0 rounded-full bg-azure"
      transition={{ layout: { type: "spring", stiffness: 260, damping: 21, path: jump } }}
    />
  );
  const socket = (on: boolean, tone: string) => (
    <span aria-hidden className={`relative size-3 shrink-0 rounded-full ring-1 ring-inset transition-colors duration-300 ${tone}`}>
      {on && ball}
    </span>
  );

  return (
    <LayoutGroup id={uid}>
      <div role="group" aria-labelledby={`${uid}-label`} className="min-w-0">
        <p id={`${uid}-label`} className="mb-3 flex items-center gap-2.5 text-[17px] font-semibold md:mb-4">
          {socket(selected === null, "ring-black/15")}
          {t(label)}
        </p>
        {/* Mobile : une ligne qui défile. La marge haute laisse voir le point sauter depuis le titre du groupe. */}
        <div className="no-scrollbar -mx-6 -mt-14 flex gap-2 overflow-x-auto px-6 pt-14 md:mx-0 md:mt-0 md:flex-wrap md:overflow-visible md:p-0">
          {items.map((it) => {
            const on = selected === it.id;
            return (
              <button
                key={it.id}
                type="button"
                aria-pressed={on}
                onClick={() => onSelect(on ? null : it.id)}
                className={`inline-flex h-11 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full pl-3.5 pr-4 text-[15px] font-medium transition-[background-color,color,opacity,scale] duration-300 active:scale-95 ${
                  on ? "bg-ink text-white" : "bg-white text-ink hover:bg-[#e6eaf0]"
                } ${it.count === 0 && !on ? "opacity-45" : ""}`}
              >
                {socket(on, on ? "ring-white/40" : "ring-black/20")}
                {t(it.label)}
                <RollingNumber value={it.count} className={`text-[13px] font-semibold ${on ? "text-white/70" : "text-muted"}`} />
              </button>
            );
          })}
        </div>
      </div>
    </LayoutGroup>
  );
}
