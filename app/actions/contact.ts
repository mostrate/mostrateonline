"use server";

import { contacto } from "@/lib/config";
import { buildEmail, isSpam, parseContact, type ContactState } from "@/lib/contact-form";

/**
 * Envía el formulario de contacto de la landing con la API de Resend.
 * Env var: RESEND_API_KEY. Destino y remitente están en `contact.form` (config.ts).
 * Sin la key, en desarrollo simula el envío; en un build de producción da error.
 */
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const { success, errors } = contacto.form;

  if (isSpam(formData)) return { status: "error", message: errors.spam };

  const parsed = parseContact(formData);
  if (!parsed.ok) return { status: "error", fieldErrors: parsed.fieldErrors };

  const email = buildEmail(parsed.data);
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      console.error("[contact] Falta RESEND_API_KEY.");
      return { status: "error", message: errors.send };
    }
    console.info("[contact] Envío simulado (falta RESEND_API_KEY):", email.text);
    return { status: "success", message: success };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(email),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return { status: "success", message: success };
  } catch (err) {
    console.error("[contact] Error al enviar:", err);
    return { status: "error", message: errors.send };
  }
}
