"use client";

import { useActionState, useEffect, useState } from "react";
import { contacto, contact, privacidad, whatsappUrl } from "@/lib/config";
import { sendContact } from "@/app/actions/contact";
import { LIMITS, type ContactField, type ContactState } from "@/lib/contact-form";
import SectionHeader from "./SectionHeader";
import Button from "./Button";

const emptyForm = { name: "", email: "", message: "" };
const initialState: ContactState = { status: "idle" };

const inputClass =
  "w-full rounded-none border-0 border-b border-line bg-transparent px-0 py-3 text-[1.05rem] text-content outline-none transition-colors placeholder:text-muted/60 focus:border-accent";

const fieldLabelClass =
  "text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted";

const fieldErrorClass = "mt-1 text-sm text-red-400";

const infoLabelClass =
  "mb-1 block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted";

export default function Contacto() {
  const [form, setForm] = useState(emptyForm);
  const [state, formAction, pending] = useActionState(sendContact, initialState);
  // Momento en que se mostró el formulario (anti-spam). Se fija en el cliente
  // porque la landing se prerenderiza.
  const [startedAt, setStartedAt] = useState(0);

  useEffect(() => setStartedAt(Date.now()), []);
  useEffect(() => {
    if (state.status === "success") setForm(emptyForm);
  }, [state]);

  const fieldError = (field: ContactField) => state.fieldErrors?.[field];
  const describedBy = (field: ContactField) =>
    fieldError(field) ? `${field}-error` : undefined;

  return (
    <section id="contacto" className="overflow-hidden border-t border-line">
      <div className="mx-auto max-w-shell px-[clamp(20px,4vw,60px)] pt-[clamp(64px,8vw,112px)] pb-[clamp(28px,3.5vw,44px)]">
        <SectionHeader label={contacto.label} title={contacto.title} />

        <div className="mt-[clamp(36px,5vw,64px)] grid gap-[clamp(40px,5vw,72px)] border-t border-line pt-[clamp(32px,4vw,48px)] md:grid-cols-[5fr_7fr]">
          {/* Info */}
          <div>
            <p className="max-w-[380px] text-[clamp(1rem,1.3vw,1.15rem)] leading-[1.7] text-muted">
              {contacto.subtitle}
            </p>
            <dl className="mt-10 flex flex-col gap-6">
              <div>
                <dt className={infoLabelClass}>{contacto.infoLabels.email}</dt>
                <dd>
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-syne text-[clamp(1.2rem,1.8vw,1.5rem)] font-bold tracking-[-0.02em] transition-colors hover:text-accent"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
              {contact.whatsapp.number && (
              <div>
                <dt className={infoLabelClass}>{contacto.infoLabels.whatsapp}</dt>
                <dd>
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-syne text-[clamp(1.2rem,1.8vw,1.5rem)] font-bold tracking-[-0.02em] transition-colors hover:text-accent"
                  >
                    {contact.whatsapp.display}
                  </a>
                </dd>
              </div>
              )}
            </dl>
          </div>

          {/* Formulario */}
        <form action={formAction} className="flex flex-col gap-8">
          <input type="hidden" name="startedAt" value={startedAt} />
          {/* Campo trampa: fuera de pantalla y sin foco; solo lo completan los bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={contacto.form.honeypot}>No completar</label>
            <input
              id={contacto.form.honeypot}
              name={contacto.form.honeypot}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              defaultValue=""
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="name" className={fieldLabelClass}>
              {contacto.form.name.label}
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              maxLength={LIMITS.name}
              autoComplete="name"
              placeholder={contacto.form.name.placeholder}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              aria-invalid={fieldError("name") ? true : undefined}
              aria-describedby={describedBy("name")}
              className={inputClass}
            />
            {fieldError("name") && (
              <p id="name-error" className={fieldErrorClass}>{fieldError("name")}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="email" className={fieldLabelClass}>
              {contacto.form.email.label}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              maxLength={LIMITS.email}
              autoComplete="email"
              placeholder={contacto.form.email.placeholder}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={fieldError("email") ? true : undefined}
              aria-describedby={describedBy("email")}
              className={inputClass}
            />
            {fieldError("email") && (
              <p id="email-error" className={fieldErrorClass}>{fieldError("email")}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="message" className={fieldLabelClass}>
              {contacto.form.message.label}
            </label>
            <textarea
              id="message"
              name="message"
              maxLength={LIMITS.message}
              placeholder={contacto.form.message.placeholder}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              aria-invalid={fieldError("message") ? true : undefined}
              aria-describedby={describedBy("message")}
              className={`${inputClass} min-h-[120px] resize-y`}
            />
            {fieldError("message") && (
              <p id="message-error" className={fieldErrorClass}>{fieldError("message")}</p>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <Button type="submit" disabled={pending} className="self-start max-sm:self-stretch">
              {pending ? contacto.form.sending : contacto.form.submit}
            </Button>
            <p className="text-[0.85rem] leading-[1.6] text-muted">
              {contacto.form.privacyNotice.before}{" "}
              {/* Pestaña nueva para no perder lo que ya se escribió. */}
              <a
                href={privacidad.path}
                target="_blank"
                rel="noopener noreferrer"
                className="text-content underline underline-offset-4 transition-colors hover:text-accent"
              >
                {contacto.form.privacyNotice.link}
              </a>
              .
            </p>
            <p
              role="status"
              aria-live="polite"
              className={`text-[0.95rem] leading-[1.6] ${
                state.status === "error" ? "text-red-400" : "text-content"
              }`}
            >
              {state.message}
            </p>
          </div>
        </form>
        </div>
      </div>
    </section>
  );
}
