"use client";

import { useRef } from "react";
import { RotateCcw } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { AGENCY } from "@/lib/content";
import { RevealText } from "../motion";
import DotScreen, { type ScreenHandle } from "./DotScreen";
import { SCENES } from "./scenes";

/** Les quatre valeurs, chacune racontée par une expression que le point joue sur un écran lumineux. */
export default function Values() {
  const { t } = useLang();
  return (
    <section className="container-rb py-20 md:py-32" aria-labelledby="valeurs">
      <RevealText id="valeurs" text={t(AGENCY.valuesTitle)} className="text-[clamp(44px,7vw,92px)] font-extrabold leading-[0.95] tracking-[-0.055em]" />
      <ul className="mt-10 grid gap-x-6 gap-y-12 md:mt-16 md:grid-cols-2 md:gap-y-20">
        {AGENCY.values.map((v, i) => (
          <Value key={i} i={i} />
        ))}
      </ul>
    </section>
  );
}

function Value({ i }: { i: number }) {
  const { t, lang } = useLang();
  const v = AGENCY.values[i];
  const screen = useRef<ScreenHandle>(null);
  return (
    <li className={i % 2 ? "md:mt-24 md:-mb-24" : ""}>
      <button
        type="button"
        aria-label={`${t(AGENCY.replay)} : ${t(v.idiom)}`}
        onClick={() => screen.current?.play()}
        onPointerEnter={(e) => e.pointerType === "mouse" && screen.current?.hold(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && screen.current?.hold(false)}
        className="group relative block w-full overflow-hidden rounded-[24px] bg-ink p-4 md:rounded-[32px] md:p-6"
      >
        <DotScreen ref={screen} make={SCENES[i]} word={lang === "fr" ? "CHAT" : "CAT"} />
        <span
          aria-hidden
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/[0.14] text-white backdrop-blur-md transition-[background-color,rotate] duration-500 group-hover:-rotate-180 group-hover:bg-azure group-hover:text-ink md:right-5 md:top-5"
        >
          <RotateCcw className="size-[18px]" strokeWidth={2.2} />
        </span>
      </button>
      <h3 className="mt-6 text-[clamp(28px,3.4vw,46px)] font-bold leading-[1.05] tracking-[-0.045em]">{t(v.idiom)}</h3>
      <p className="mt-3 max-w-md text-[17px] leading-relaxed text-muted md:text-[18px]">
        <strong className="font-semibold text-ink">{t(v.title)}.</strong> {t(v.text)}
      </p>
    </li>
  );
}
