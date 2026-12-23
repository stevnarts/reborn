"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLang, type L } from "@/lib/i18n";
import { CONTACT, CONTACT_PAGE as C } from "@/lib/content";
import { PageTitle, Pill } from "../ui";

const SuccessAnimation = dynamic(() => import("../SuccessAnimation"), { ssr: false });

type Form = { name: string; email: string; company: string; type: string; budget: string; timeline: string; message: string };
const empty: Form = { name: "", email: "", company: "", type: "", budget: "", timeline: "", message: "" };
const typeFromService: Record<string, number> = { strategie: 0, identite: 1, naming: 2, "direction-artistique": 3, digital: 4, contenu: 5 };
const required: (keyof Form)[] = ["name", "email", "type", "budget", "message"];

export default function ContactView() {
  const { t } = useLang();
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, L>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  // Lien « Parler de ce service » : le type de projet est déjà choisi
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("type");
    if (s && s in typeFromService) setForm((f) => ({ ...f, type: String(typeFromService[s]) }));
  }, []);

  const put = (k: keyof Form, value: string) => {
    setForm((f) => ({ ...f, [k]: value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => put(k, e.target.value);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: typeof errors = {};
    required.forEach((k) => {
      if (!form[k].trim()) er[k] = C.required;
    });
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = C.invalidEmail;
    setErrors(er);
    const first = required.find((k) => er[k]);
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    // Envoi simulé : à brancher sur un service d'envoi (Formspree, Resend, API maison…)
    window.setTimeout(() => setStatus("sent"), 900);
  };

  /** Attributs communs à un champ : identifiant, valeur, style et lien avec son message d'erreur. */
  const field = (k: keyof Form) => ({
    id: `f-${k}`,
    value: form[k],
    onChange: set(k),
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
    className: `${inputCls} ${errors[k] ? "border-[#d33]" : "border-transparent"}`,
  });

  return (
    <>
      <PageTitle title={t(C.title)} lead={t(C.subtitle)} />
      <div className="wrap grid gap-x-6 gap-y-20 pb-[clamp(96px,12vw,200px)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          {status === "sent" ? (
            <div className="page flex min-h-[460px] flex-col items-start justify-center" role="status" aria-live="polite">
              <SuccessAnimation />
              <p className="mt-8 max-w-[18em] text-statement">{t(C.success)}</p>
              <Pill
                tone="mist"
                className="mt-9"
                onClick={() => {
                  setForm(empty);
                  setStatus("idle");
                }}
              >
                {t(C.again)}
              </Pill>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="appear grid gap-x-3 gap-y-7 md:grid-cols-2" style={{ "--d": "0.6s" } as React.CSSProperties}>
              <Field k="name" label={C.fields.name} error={errors.name}>
                <input {...field("name")} autoComplete="name" placeholder={t(C.placeholders.name)} />
              </Field>
              <Field k="email" label={C.fields.email} error={errors.email}>
                <input {...field("email")} type="email" autoComplete="email" inputMode="email" placeholder={t(C.placeholders.email)} />
              </Field>
              <Field k="company" label={C.fields.company} optional>
                <input {...field("company")} autoComplete="organization" placeholder={t(C.placeholders.company)} />
              </Field>
              <Field k="type" label={C.fields.type} error={errors.type}>
                <Select {...field("type")} options={C.types} placeholder={t(C.placeholders.select)} />
              </Field>
              <fieldset className="min-w-0 md:col-span-2" aria-describedby={errors.budget ? "e-budget" : undefined}>
                <legend className={labelCls}>{t(C.fields.budget)}</legend>
                <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
                  {C.budgets.map((b, i) => (
                    <label key={i} className="cursor-pointer">
                      <input type="radio" name="budget" id={i === 0 ? "f-budget" : undefined} value={i} checked={form.budget === String(i)} onChange={set("budget")} className="peer sr-only" />
                      <span
                        className={`grid h-15 place-items-center whitespace-nowrap rounded-full border-2 bg-mist px-2 text-small font-medium transition-colors duration-300 hover:bg-[#e9ecf1] peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-azure ${errors.budget ? "border-[#d33]" : "border-transparent"}`}
                      >
                        {t(b)}
                      </span>
                    </label>
                  ))}
                </div>
                <ErrorText k="budget" error={errors.budget} />
              </fieldset>
              <Field k="timeline" label={C.fields.timeline} optional full>
                <Select {...field("timeline")} options={C.timelines} placeholder={t(C.placeholders.select)} />
              </Field>
              <Field k="message" label={C.fields.message} error={errors.message} full>
                <textarea {...field("message")} rows={6} placeholder={t(C.placeholders.message)} className={`${field("message").className} h-auto resize-y py-4.5 leading-[1.5]`} />
              </Field>
              <div className="md:col-span-2">
                <Pill type="submit" className="w-full sm:w-auto" disabled={status === "sending"}>
                  {status === "sending" ? t(C.sending) : t(C.submit)}
                </Pill>
              </div>
            </form>
          )}
        </div>

        <aside className="appear lg:col-span-4 lg:col-start-9" style={{ "--d": "0.6s" } as React.CSSProperties} aria-label={t(C.contactTitle)}>
          <p className="text-heading">
            <a href={`mailto:${CONTACT.email}`} className="transition-colors duration-300 hover:text-azure">
              {CONTACT.email}
            </a>
            <br />
            <a href={`tel:${CONTACT.phoneHref}`} className="transition-colors duration-300 hover:text-azure">
              {CONTACT.phone}
            </a>
          </p>
          <p className="mt-7 max-w-[22em] text-body text-graphite">
            {t(CONTACT.address)}
            <br />
            {t(C.hours)}
          </p>
          <ul className="mt-7 text-body font-medium leading-[2.1]" aria-label={t(C.followUs)}>
            {CONTACT.socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline decoration-[1.5px] underline-offset-[0.28em] transition-colors duration-300 hover:text-azure">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}

const labelCls = "mb-2.5 flex w-full items-baseline justify-between text-body font-medium leading-tight";
const inputCls = "h-15 w-full rounded-[18px] border-2 bg-mist px-5 text-body text-ink outline-none transition-colors duration-300 placeholder:text-muted focus:border-azure focus:bg-white";

function Field({ k, label, error, optional, full, children }: { k: keyof Form; label: L; error?: L; optional?: boolean; full?: boolean; children: React.ReactNode }) {
  const { t, lang } = useLang();
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label htmlFor={`f-${k}`} className={labelCls}>
        {t(label)}
        {optional && <span className="text-small font-normal text-muted">{lang === "fr" ? "Facultatif" : "Optional"}</span>}
      </label>
      {children}
      <ErrorText k={k} error={error} />
    </div>
  );
}

function ErrorText({ k, error }: { k: keyof Form; error?: L }) {
  const { t } = useLang();
  if (!error) return null;
  return (
    <p id={`e-${k}`} className="page mt-2 text-small font-medium text-[#c22]">
      {t(error)}
    </p>
  );
}

function Select({ options, placeholder, className, ...rest }: React.ComponentProps<"select"> & { options: L[]; placeholder: string }) {
  const { t } = useLang();
  return (
    <div className="relative">
      <select {...rest} className={`${className} cursor-pointer appearance-none truncate pr-12 ${rest.value === "" ? "text-muted" : ""}`}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o, i) => (
          <option key={i} value={String(i)} className="text-ink">
            {t(o)}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-5 top-1/2 size-5 -translate-y-1/2 text-muted" strokeWidth={1.8} />
    </div>
  );
}
