"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lang = "fr" | "en";
export type L = { fr: string; en: string };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (l: L) => string };

/** Espaces insécables du français : « : ; ? ! » ne passent jamais seuls à la ligne. */
const french = (s: string) => s.replace(/ (?=[:;?!»€%])/g, "\u00a0").replace(/« /g, "«\u00a0");

const LangContext = createContext<Ctx>({ lang: "fr", setLang: () => {}, t: (l) => french(l.fr) });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("reborn-lang");
      if (saved === "en" || saved === "fr") setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("reborn-lang", l);
    } catch {}
  }, []);

  const t = useCallback((l: L) => (lang === "fr" ? french(l.fr) : l.en), [lang]);

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
