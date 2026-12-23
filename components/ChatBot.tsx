"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { QUICK, REPLIES, WELCOME, detectIntent, type BotReply } from "@/lib/bot";

type Msg = { id: number; from: "bot"; reply: BotReply; quick?: boolean } | { id: number; from: "user"; text: string };

let uid = 0;

const chip = "inline-flex h-10 items-center rounded-full px-4 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-300";

/** « Mon copain Reborn » : répond à partir de mots-clés (lib/bot.ts) et oriente vers les pages du site. */
export default function ChatBot() {
  const { t, lang } = useLang();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bubbleRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const timers = useRef<number[]>([]);

  const fr = lang === "fr";

  // Rien sur le premier écran : le bot se présente quand la visite a commencé
  useEffect(() => {
    const check = () => setShown(window.scrollY > window.innerHeight * 0.6);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  // Message d'accueil à la première ouverture
  useEffect(() => {
    if (!open) return;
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
    // Au clavier : le champ de saisie à l'ouverture (pas au doigt, le clavier cacherait l'accueil), la bulle à la fermeture
    if (open && window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus({ preventScroll: true });
    if (!open && wasOpen.current) bubbleRef.current?.focus({ preventScroll: true });
    wasOpen.current = open;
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
    // On laisse la place à la page demandée, la conversation est gardée
    wasOpen.current = false;
    setOpen(false);
    router.push(href);
  };

  return (
    <div data-chrome>
      {/* Bouton du bot : discret, il n'arrive qu'après le premier écran */}
      <AnimatePresence>
        {!open && shown && (
          <motion.button
            key="bubble"
            ref={bubbleRef}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            onClick={() => setOpen(true)}
            aria-label={fr ? "Ouvrir le chat Mon copain Reborn" : "Open the Reborn Buddy chat"}
            className="fixed z-40 grid size-[52px] place-items-center rounded-full bg-azure text-white shadow-[0_4px_16px_rgba(10,10,10,0.16)] transition-colors duration-300 hover:bg-ink"
            style={{ right: "max(16px, env(safe-area-inset-right))", bottom: "max(16px, env(safe-area-inset-bottom))" }}
          >
            <MessageCircle className="size-6" strokeWidth={1.9} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Fenêtre de chat : tout l'écran sur mobile, un panneau sur ordinateur */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat"
            role="dialog"
            aria-label={fr ? "Mon copain Reborn" : "Reborn Buddy"}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-[70] flex flex-col overflow-hidden bg-mist sm:inset-auto sm:bottom-4 sm:right-4 sm:h-[min(620px,calc(100svh-96px))] sm:w-[390px] sm:rounded-[28px] sm:shadow-[0_20px_60px_rgba(10,10,10,0.2)]"
          >
            <div className="flex items-center gap-3 bg-white px-5 pb-4 pt-[max(16px,env(safe-area-inset-top))]">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[19px] font-medium leading-tight tracking-[-0.03em]">
                  {fr ? "Mon copain Reborn" : "Reborn Buddy"}
                  <span aria-hidden className="dot" />
                </p>
                <p className="mt-0.5 text-[14px] text-muted">{fr ? "Répond tout de suite" : "Replies right away"}</p>
              </div>
              <button onClick={() => setOpen(false)} aria-label={fr ? "Fermer le chat" : "Close chat"} className="-mr-2 grid size-11 place-items-center rounded-full transition-colors duration-300 hover:bg-mist">
                <X className="size-6" strokeWidth={1.8} />
              </button>
            </div>

            <div ref={listRef} data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5" aria-live="polite">
              {msgs.map((m) =>
                m.from === "user" ? (
                  <p key={m.id} className="page ml-auto w-fit max-w-[84%] rounded-[20px] rounded-br-[6px] bg-ink px-4 py-2.5 text-[16px] leading-[1.4] text-white">
                    {m.text}
                  </p>
                ) : (
                  <div key={m.id} className="page space-y-2.5">
                    <p className="w-fit max-w-[88%] rounded-[20px] rounded-bl-[6px] bg-white px-4 py-2.5 text-[16px] leading-[1.4]">{t(m.reply.text)}</p>
                    {(m.reply.links || m.quick) && (
                      <div className="flex flex-wrap gap-2">
                        {m.reply.links?.map((l) => (
                          <button key={l.href + l.label.fr} onClick={() => go(l.href)} className={`${chip} bg-azure hover:bg-[#33abff]`}>
                            {t(l.label)}
                          </button>
                        ))}
                        {m.quick &&
                          QUICK.map((q) => (
                            <button key={q.intent} onClick={() => send(t(q.label), q.intent)} className={`${chip} bg-azure hover:bg-[#33abff]`}>
                              {t(q.label)}
                            </button>
                          ))}
                      </div>
                    )}
                  </div>
                ),
              )}
              {typing && (
                <p className="page flex w-fit gap-1 rounded-[20px] rounded-bl-[6px] bg-white px-4 py-4">
                  <span className="sr-only">{fr ? "Mon copain Reborn écrit" : "Reborn Buddy is typing"}</span>
                  {[0, 1, 2].map((i) => (
                    <span key={i} aria-hidden className="size-2 rounded-full bg-faint" style={{ animation: `rb-dot 1.2s ${i * 0.15}s infinite ease-in-out` }} />
                  ))}
                </p>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 bg-white px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-3"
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
                className="h-12 min-w-0 flex-1 rounded-full border-2 border-transparent bg-mist px-4 text-[16px] outline-none transition-colors duration-300 placeholder:text-muted focus:border-azure focus:bg-white"
              />
              <button type="submit" disabled={!input.trim() || typing} aria-label={fr ? "Envoyer" : "Send"} className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-opacity duration-300 disabled:opacity-30">
                <ArrowUp className="size-5" strokeWidth={2.2} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
