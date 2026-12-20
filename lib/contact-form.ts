/**
 * Validación y armado del mail del formulario de contacto de la landing.
 * Funciones puras: el envío vive en `app/actions/contact.ts`.
 */
import { contact, contacto } from "@/lib/config";

export type ContactField = "name" | "email" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
};

export type ContactData = { name: string; email: string; message: string };

/** Tiempo mínimo entre que se muestra el formulario y se envía. */
export const MIN_FILL_MS = 2500;

/** Largo máximo de cada campo; el formulario usa los mismos valores en `maxLength`. */
export const LIMITS = { name: 120, email: 200, message: 2000 };
/** Largo mínimo del mensaje: obligatorio y con algo de contenido. */
export const MIN_MESSAGE = 10;
const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

const text = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
};

/**
 * Anti-spam: el campo trampa (invisible para personas) tiene que llegar vacío y
 * el formulario no puede completarse en menos de `MIN_FILL_MS`.
 */
export function isSpam(formData: FormData, now = Date.now()): boolean {
  const startedAt = Number(formData.get("startedAt"));
  return (
    text(formData, contacto.form.honeypot) !== "" ||
    !Number.isFinite(startedAt) ||
    startedAt <= 0 ||
    now - startedAt < MIN_FILL_MS
  );
}

export function parseContact(
  formData: FormData
): { ok: true; data: ContactData } | { ok: false; fieldErrors: ContactState["fieldErrors"] } {
  const data = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    message: text(formData, "message"),
  };
  const { errors } = contacto.form;
  const fieldErrors: ContactState["fieldErrors"] = {};

  if (data.name.length < 2 || data.name.length > LIMITS.name) fieldErrors.name = errors.name;
  if (!EMAIL_RE.test(data.email) || data.email.length > LIMITS.email) fieldErrors.email = errors.email;
  if (data.message.length < MIN_MESSAGE) fieldErrors.message = errors.messageShort;
  else if (data.message.length > LIMITS.message) fieldErrors.message = errors.message;

  return Object.keys(fieldErrors).length ? { ok: false, fieldErrors } : { ok: true, data };
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Cuerpo para la API de Resend. Las respuestas van directo al visitante (reply-to). */
export function buildEmail(data: ContactData) {
  const lines = [
    ["Nombre", data.name],
    ["Email", data.email],
    ["Mensaje", data.message],
  ] as const;

  return {
    from: contact.form.from,
    to: [contact.form.to],
    reply_to: data.email,
    subject: `Consulta de ${data.name} desde la web`,
    text: lines.map(([k, v]) => `${k}: ${v}`).join("\n\n"),
    html: lines
      .map(([k, v]) => `<p><strong>${k}:</strong><br>${escapeHtml(v).replace(/\n/g, "<br>")}</p>`)
      .join(""),
  };
}
