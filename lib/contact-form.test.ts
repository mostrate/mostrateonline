import { describe, expect, it } from "vitest";
import { contacto } from "@/lib/config";
import { LIMITS, MIN_FILL_MS, MIN_MESSAGE, buildEmail, isSpam, parseContact } from "./contact-form";

const NOW = 1_800_000_000_000;

function formData(values: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(values)) fd.set(k, v);
  return fd;
}

describe("isSpam", () => {
  it("deja pasar un envío humano", () => {
    expect(isSpam(formData({ startedAt: String(NOW - MIN_FILL_MS) }), NOW)).toBe(false);
  });

  it("bloquea el campo trampa completo", () => {
    const fd = formData({ startedAt: String(NOW - 60_000), [contacto.form.honeypot]: "https://spam.example" });
    expect(isSpam(fd, NOW)).toBe(true);
  });

  it("bloquea envíos demasiado rápidos o sin marca de tiempo", () => {
    expect(isSpam(formData({ startedAt: String(NOW - 500) }), NOW)).toBe(true);
    expect(isSpam(formData({ startedAt: "0" }), NOW)).toBe(true);
    expect(isSpam(formData({}), NOW)).toBe(true);
  });
});

describe("parseContact", () => {
  it("acepta datos válidos y recorta espacios", () => {
    const result = parseContact(formData({ name: "  Ana  ", email: "ana@ejemplo.com", message: "  Quiero una web  " }));
    expect(result).toEqual({ ok: true, data: { name: "Ana", email: "ana@ejemplo.com", message: "Quiero una web" } });
  });

  it("exige el mensaje: vacío, solo espacios o muy corto no pasa", () => {
    for (const message of ["", "      ", "x".repeat(MIN_MESSAGE - 1)]) {
      const result = parseContact(formData({ name: "Ana", email: "ana@ejemplo.com", message }));
      expect(result).toEqual({ ok: false, fieldErrors: { message: contacto.form.errors.messageShort } });
    }
    expect(parseContact(formData({ name: "Ana", email: "ana@ejemplo.com", message: "x".repeat(MIN_MESSAGE) })).ok).toBe(true);
  });

  it("acepta un mensaje de exactamente 2000 caracteres", () => {
    expect(LIMITS.message).toBe(2000);
    const result = parseContact(formData({ name: "Ana", email: "ana@ejemplo.com", message: "x".repeat(2000) }));
    expect(result.ok).toBe(true);
  });

  it("marca nombre, email y mensaje inválidos", () => {
    const result = parseContact(formData({ name: "A", email: "no-es-mail", message: "x".repeat(LIMITS.message + 1) }));
    expect(result).toEqual({
      ok: false,
      fieldErrors: {
        name: contacto.form.errors.name,
        email: contacto.form.errors.email,
        message: contacto.form.errors.message,
      },
    });
  });
});

describe("buildEmail", () => {
  it("manda a info@mostrateonline.com con reply-to del visitante y HTML escapado", () => {
    const email = buildEmail({ name: "Ana", email: "ana@ejemplo.com", message: "<b>hola</b>\nchau" });
    expect(email.to).toEqual(["info@mostrateonline.com"]);
    expect(email.from).toContain("@notificaciones.mostrateonline.com.ar");
    expect(email.reply_to).toBe("ana@ejemplo.com");
    expect(email.subject).toContain("Ana");
    expect(email.html).toContain("&lt;b&gt;hola&lt;/b&gt;<br>chau");
    expect(email.text).toContain("Mensaje: <b>hola</b>\nchau");
  });
});
