"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ChevronDown, Mail, MapPin, Phone, Clock, Send } from "lucide-react";
import { useLang, type L } from "@/lib/i18n";
import { CONTACT, CONTACT_PAGE as C } from "@/lib/content";
import { PageHero, Pill, Reveal } from "../ui";
import SocialIcons from "../SocialIcons";

const SuccessAnimation = dynamic(() => import("../SuccessAnimation"), { ssr: false });

type Form = { name: string; email: string; company: string; type: string; budget: string; timeline: string; message: string };
const empty: Form = { name: "", email: "", company: "", type: "", budget: "", timeline: "", message: "" };
const typeFromService: Record<string, number> = { strategie: 0, identite: 1, naming: 2, "direction-artistique": 3, digital: 4, contenu: 5 };

export default function ContactView() {
  const { t } = useLang();
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("type");
    if (s && s in typeFromService) setForm((f) => ({ ...f, type: String(typeFromService[s]) }));
    // Nom de marque saisi dans les ateliers de la page Services
    try {
      const brand = sessionStorage.getItem("rb-brand");
      if (brand) setForm((f) => (f.company ? f : { ...f, company: brand }));
    } catch {}
  }, []);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: typeof errors = {};
    (["name", "email", "type", "budget", "message"] as (keyof Form)[]).forEach((k) => {
      if (!form[k].trim()) er[k] = t(C.required);
    });
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = t(C.invalidEmail);
    setErrors(er);
    if (Object.keys(er).length) {
      const first = Object.keys(er)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    // Envoi simulé : à brancher sur un service d'envoi (Formspree, Resend, API maison…)
    window.setTimeout(() => setStatus("sent"), 900);
  };

  return (
    <>
      <PageHero title={t(C.title)} sub={t(C.subtitle)} />
      <section className="container-rb grid gap-6 pb-24 lg:grid-cols-12 lg:gap-8 md:pb-32">
        <Reveal className="lg:col-span-8">
          <div className="rounded-[28px] bg-white p-6 shadow-soft ring-1 ring-black/[0.04] md:p-10">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 22 }}
                  className="flex min-h-[460px] flex-col items-center justify-center text-center"
                  role="status"
                  aria-live="polite"
                >
                  <SuccessAnimation />
                  <p className="mt-6 max-w-md text-[24px] font-bold leading-tight tracking-[-0.02em] md:text-[28px]">{t(C.success)}</p>
                  <Pill
                    variant="ghost"
                    className="mt-8"
                    onClick={() => {
                      setForm(empty);
                      setStatus("idle");
                    }}
                  >
                    {t(C.again)}
                  </Pill>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-5 md:grid-cols-2">
                  <Field id="name" label={C.fields.name} error={errors.name}>
                    <input id="f-name" autoComplete="name" value={form.name} onChange={set("name")} placeholder={t(C.placeholders.name)} className={inputCls(!!errors.name)} />
                  </Field>
                  <Field id="email" label={C.fields.email} error={errors.email}>
                    <input id="f-email" type="email" autoComplete="email" inputMode="email" value={form.email} onChange={set("email")} placeholder={t(C.placeholders.email)} className={inputCls(!!errors.email)} />
                  </Field>
                  <Field id="company" label={C.fields.company} optional>
                    <input id="f-company" autoComplete="organization" value={form.company} onChange={set("company")} placeholder={t(C.placeholders.company)} className={inputCls(false)} />
                  </Field>
                  <Field id="type" label={C.fields.type} error={errors.type}>
                    <Select id="f-type" value={form.type} onChange={set("type")} options={C.types} placeholder={t(C.placeholders.select)} error={!!errors.type} />
                  </Field>
                  <Field id="budget" label={C.fields.budget} error={errors.budget} full>
                    <div role="radiogroup" aria-labelledby="l-budget" id="f-budget" tabIndex={-1} className="grid grid-cols-2 gap-2 md:grid-cols-4">
                      {C.budgets.map((b, i) => {
                        const on = form.budget === String(i);
                        return (
                          <button
                            type="button"
                            role="radio"
                            aria-checked={on}
                            key={i}
                            onClick={() => {
                              setForm((f) => ({ ...f, budget: String(i) }));
                              setErrors((er) => ({ ...er, budget: undefined }));
                            }}
                            className={`h-14 whitespace-nowrap rounded-2xl px-2 text-[13.5px] font-semibold md:text-[14.5px] transition-all duration-300 active:scale-[0.97] ${
                              on ? "bg-azure text-white shadow-[0_6px_18px_rgba(0,150,255,0.3)]" : `bg-mist text-ink hover:bg-[#eceff3] ${errors.budget ? "ring-2 ring-red-400/60" : ""}`
                            }`}
                          >
                            {t(b)}
                          </button>
                        );
                      })}
                    </div>
                  </Field>
                  <Field id="timeline" label={C.fields.timeline} optional full>
                    <Select id="f-timeline" value={form.timeline} onChange={set("timeline")} options={C.timelines} placeholder={t(C.placeholders.select)} error={false} />
                  </Field>
                  <Field id="message" label={C.fields.message} error={errors.message} full>
                    <textarea id="f-message" rows={6} value={form.message} onChange={set("message")} placeholder={t(C.placeholders.message)} className={`${inputCls(!!errors.message)} h-auto resize-y py-4`} />
                  </Field>
                  <div className="md:col-span-2">
                    <Pill type="submit" variant="azure" size="lg" className="w-full md:w-auto" disabled={status === "sending"}>
                      {status === "sending" ? t(C.sending) : t(C.submit)}
                      <Send className="size-[18px]" strokeWidth={1.8} />
                    </Pill>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-4">
          <aside className="flex h-full flex-col gap-4">
            <div className="rounded-[28px] bg-mist p-7">
              <h2 className="text-[22px] font-bold tracking-[-0.02em]">{t(C.contactTitle)}</h2>
              <ul className="mt-6 space-y-5">
                <Info icon={<Mail className="size-5" strokeWidth={1.6} />} label="Email">
                  <a href={`mailto:${CONTACT.email}`} className="break-all font-semibold transition hover:text-azure">
                    {CONTACT.email}
                  </a>
                </Info>
                <Info icon={<Phone className="size-5" strokeWidth={1.6} />} label={t({ fr: "Téléphone", en: "Phone" })}>
                  <a href={`tel:${CONTACT.phoneHref}`} className="font-semibold transition hover:text-azure">
                    {CONTACT.phone}
                  </a>
                </Info>
                <Info icon={<MapPin className="size-5" strokeWidth={1.6} />} label={t({ fr: "Adresse", en: "Address" })}>
                  <span className="font-semibold">{t(CONTACT.address)}</span>
                </Info>
                <Info icon={<Clock className="size-5" strokeWidth={1.6} />} label={t({ fr: "Horaires", en: "Hours" })}>
                  <span className="font-semibold">{t(C.hours)}</span>
                </Info>
              </ul>
            </div>
            <div className="rounded-[28px] bg-ink p-7 text-white">
              <h2 className="text-[22px] font-bold tracking-[-0.02em]">{t(C.followUs)}</h2>
              <p className="mt-2 text-[15px] text-white/60">Instagram, LinkedIn, Behance, X</p>
              <div className="mt-5">
                <SocialIcons tone="dark" />
              </div>
            </div>
          </aside>
        </Reveal>
      </section>
    </>
  );
}

const inputCls = (err: boolean) =>
  `h-14 w-full rounded-2xl border-2 bg-mist px-5 text-[16px] text-ink placeholder:text-[#a1a1aa] outline-none transition-all duration-300 focus:border-azure focus:bg-white focus:shadow-[0_0_0_4px_rgba(0,150,255,0.12)] ${
    err ? "border-red-400/70" : "border-transparent"
  }`;

function Field({ id, label, error, optional, full, children }: { id: string; label: L; error?: string; optional?: boolean; full?: boolean; children: React.ReactNode }) {
  const { t, lang } = useLang();
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label id={`l-${id}`} htmlFor={`f-${id}`} className="mb-2 flex items-baseline justify-between px-1 text-[14.5px] font-semibold text-ink">
        {t(label)}
        {optional && <span className="text-[13px] font-normal text-muted">{lang === "fr" ? "Facultatif" : "Optional"}</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 px-1 text-[13.5px] font-medium text-red-500" role="alert">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Select({ id, value, onChange, options, placeholder, error }: { id: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; options: L[]; placeholder: string; error: boolean }) {
  const { t } = useLang();
  return (
    <div className="relative">
      <select id={id} value={value} onChange={onChange} className={`${inputCls(error)} cursor-pointer appearance-none pr-12 ${value === "" ? "text-[#a1a1aa]" : ""}`}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o, i) => (
          <option key={i} value={String(i)} className="text-ink">
            {t(o)}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-5 top-1/2 size-5 -translate-y-1/2 text-muted" strokeWidth={1.8} />
    </div>
  );
}

function Info({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-azure shadow-soft">{icon}</span>
      <span className="min-w-0 text-[15px] leading-snug">
        <span className="block text-[13px] text-muted">{label}</span>
        {children}
      </span>
    </li>
  );
}
