"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lang = "fr" | "en";
export type L = { fr: string; en: string };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (l: L) => string };

const LangContext = createContext<Ctx>({ lang: "fr", setLang: () => {}, t: (l) => l.fr });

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

  const t = useCallback((l: L) => l[lang], [lang]);

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
