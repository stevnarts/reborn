"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, ChevronDown, X, ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useTransitionNavigate } from "./motion/PageTransition";
import { QUICK, REPLIES, WELCOME, detectIntent, type BotReply } from "@/lib/bot";

type Msg = { id: number; from: "bot"; reply: BotReply; quick?: boolean } | { id: number; from: "user"; text: string };

let uid = 0;

export default function ChatBot() {
  const { t, lang } = useLang();
  const navigate = useTransitionNavigate();
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);

  const fr = lang === "fr";

  // Message d'accueil à la première ouverture
  useEffect(() => {
    if (!open) return;
    setSeen(true);
    if (msgs.length === 0) {
      setTyping(true);
      timers.current.push(
        window.setTimeout(() => {
          setTyping(false);
          setMsgs([{ id: ++uid, from: "bot", reply: WELCOME, quick: true }]);
        }, 650),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  // Plein écran mobile : bloque le défilement de la page derrière
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 639px)").matches;
    if (open && mobile) document.documentElement.style.overflow = "hidden";
    else document.documentElement.style.overflow = "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const reply = (intent: string) => {
    setTyping(true);
    const r = REPLIES[intent] || REPLIES.fallback;
    const delay = 700 + Math.min(1100, t(r.text).length * 6);
    timers.current.push(
      window.setTimeout(() => {
        setTyping(false);
        setMsgs((m) => [...m, { id: ++uid, from: "bot", reply: r }]);
      }, delay),
    );
  };

  const send = (text: string, intent?: string) => {
    const clean = text.trim();
    if (!clean || typing) return;
    setMsgs((m) => [...m, { id: ++uid, from: "user", text: clean }]);
    setInput("");
    reply(intent || detectIntent(clean));
  };

  const go = (href: string) => {
    if (window.matchMedia("(max-width: 639px)").matches) setOpen(false);
    navigate(href);
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    setTyping(false);
    setMsgs([]);
    setOpen(false);
  };

  return (
    <>
      {/* Bulle flottante */}
      <AnimatePresence>
        {!open && (
          <motion.button
            key="bubble"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 24, delay: 0.2 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setOpen(true)}
            aria-label={fr ? "Ouvrir le chat Mon copain Reborn" : "Open the Reborn Buddy chat"}
            className="animate-rb-pulse fixed z-[60] grid size-[60px] place-items-center rounded-full bg-azure text-white shadow-[0_10px_30px_rgba(0,150,255,0.45)]"
            style={{ right: "max(20px, env(safe-area-inset-right))", bottom: "max(20px, env(safe-area-inset-bottom))" }}
          >
            <span className="text-[26px] font-extrabold leading-none tracking-[-0.04em]">R</span>
            <svg viewBox="0 0 24 24" className="absolute bottom-[7px] right-[7px] size-[15px]" fill="currentColor" aria-hidden>
              <path d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.6 3.5 6L5 21l4.2-2.3c.9.2 1.8.3 2.8.3 5.5 0 10-3.6 10-8s-4.5-8-10-8Z" opacity=".35" />
            </svg>
            {!seen && (
              <span className="absolute -right-0.5 -top-0.5 grid size-[22px] place-items-center rounded-full border-2 border-white bg-[#FF3B30] text-[11px] font-bold">1</span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Fenêtre de chat */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat"
            role="dialog"
            aria-modal="false"
            aria-label="Mon copain Reborn"
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed inset-0 z-[70] flex flex-col overflow-hidden bg-[#F5F7FA] sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(640px,calc(100svh-120px))] sm:w-[390px] sm:rounded-[28px] sm:shadow-[0_24px_70px_rgba(10,10,10,0.22),0_0_0_1px_rgba(10,10,10,0.05)]"
          >
            {/* Header translucide */}
            <div className="glass relative z-10 flex items-center gap-3 border-b border-black/[0.06] px-4 pb-3 pt-[max(12px,env(safe-area-inset-top))]">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-azure text-[19px] font-extrabold text-white">R</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[16px] font-semibold leading-tight">Mon copain Reborn</p>
                <p className="flex items-center gap-1.5 text-[12.5px] text-muted">
                  <span className="size-2 rounded-full bg-[#34C759]" />
                  {fr ? "En ligne • Répond instantanément" : "Online • Replies instantly"}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label={fr ? "Réduire le chat" : "Minimise chat"}
                className="hidden size-9 place-items-center rounded-full bg-black/[0.05] text-ink transition hover:bg-black/10 active:scale-90 sm:grid"
              >
                <ChevronDown className="size-5" strokeWidth={2} />
              </button>
              <button
                onClick={reset}
                aria-label={fr ? "Fermer le chat" : "Close chat"}
                className="grid size-10 place-items-center rounded-full bg-black/[0.07] text-ink transition hover:bg-black/10 active:scale-90 sm:size-9"
              >
                <X className="size-5" strokeWidth={2.2} />
              </button>
            </div>

            {/* Messages */}
            <div ref={listRef} data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5" aria-live="polite">
              <p className="text-center text-[12px] font-medium text-muted">{fr ? "Aujourd'hui" : "Today"}</p>
              {msgs.map((m) =>
                m.from === "user" ? (
                  <motion.div key={m.id} initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="flex justify-end">
                    <p className="max-w-[80%] rounded-[20px] rounded-br-[6px] bg-azure px-4 py-2.5 text-[15px] leading-snug text-white">{m.text}</p>
                  </motion.div>
                ) : (
                  <motion.div key={m.id} initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 30 }} className="flex flex-col items-start gap-2">
                    <div className="flex max-w-[88%] items-end gap-2">
                      <span className="mb-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-azure text-[12px] font-extrabold text-white">R</span>
                      <p className="rounded-[20px] rounded-bl-[6px] bg-white px-4 py-2.5 text-[15px] leading-snug text-ink shadow-[0_1px_2px_rgba(0,0,0,0.05)]">{t(m.reply.text)}</p>
                    </div>
                    {m.reply.links && (
                      <div className="ml-9 flex flex-wrap gap-2">
                        {m.reply.links.map((l) => (
                          <button
                            key={l.href + l.label.fr}
                            onClick={() => go(l.href)}
                            className="inline-flex h-9 items-center gap-1 rounded-full bg-ink px-3.5 text-[13.5px] font-semibold text-white transition hover:bg-azure active:scale-95"
                          >
                            {t(l.label)}
                            <ArrowUpRight className="size-3.5" strokeWidth={2.2} />
                          </button>
                        ))}
                      </div>
                    )}
                    {m.quick && (
                      <div className="ml-9 flex flex-wrap gap-2">
                        {QUICK.map((q) => (
                          <button
                            key={q.intent}
                            onClick={() => send(t(q.label), q.intent)}
                            className="h-9 rounded-full border border-azure/30 bg-white px-3.5 text-[13.5px] font-semibold text-azure transition hover:bg-azure hover:text-white active:scale-95"
                          >
                            {t(q.label)}
                          </button>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ),
              )}
              <AnimatePresence>
                {typing && (
                  <motion.div key="typing" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-end gap-2">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-azure text-[12px] font-extrabold text-white">R</span>
                    <div className="flex items-center gap-2 rounded-[20px] rounded-bl-[6px] bg-white px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                      <span className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <span key={i} className="size-2 rounded-full bg-[#8e8e93]" style={{ animation: `rb-dot 1.2s ${i * 0.15}s infinite ease-in-out` }} />
                        ))}
                      </span>
                      <span className="text-[12.5px] text-muted">{fr ? "en train d'écrire…" : "typing…"}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Saisie */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="glass flex items-center gap-2 border-t border-black/[0.06] px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]"
            >
              <label htmlFor="rb-chat-input" className="sr-only">
                {fr ? "Ton message" : "Your message"}
              </label>
              <input
                id="rb-chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={fr ? "Écris ton message…" : "Type your message…"}
                autoComplete="off"
                className="h-11 min-w-0 flex-1 rounded-full border border-black/[0.08] bg-white px-4 text-[16px] outline-none transition focus:border-azure"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label={fr ? "Envoyer" : "Send"}
                className="grid size-11 shrink-0 place-items-center rounded-full bg-azure text-white transition active:scale-90 disabled:bg-[#c7c7cc]"
              >
                <ArrowUp className="size-5" strokeWidth={2.4} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
