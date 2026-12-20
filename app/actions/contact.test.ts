import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { contacto } from "@/lib/config";
import { sendContact } from "./contact";

const idle = { status: "idle" as const };

function validForm(overrides: Record<string, string> = {}) {
  const fd = new FormData();
  const values = {
    name: "Ana",
    email: "ana@ejemplo.com",
    message: "Quiero una web",
    startedAt: String(Date.now() - 10_000),
    ...overrides,
  };
  for (const [k, v] of Object.entries(values)) fd.set(k, v);
  return fd;
}

describe("sendContact", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "info").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    fetchMock.mockReset();
  });

  it("envía con Resend a info@mostrateonline.com", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    fetchMock.mockResolvedValue(new Response("{}", { status: 200 }));

    const state = await sendContact(idle, validForm());

    expect(state).toEqual({ status: "success", message: contacto.form.success });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.headers.Authorization).toBe("Bearer re_test");
    const body = JSON.parse(init.body);
    expect(body.to).toEqual(["info@mostrateonline.com"]);
    expect(body.reply_to).toBe("ana@ejemplo.com");
  });

  it("no envía si el anti-spam lo bloquea", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    const state = await sendContact(idle, validForm({ [contacto.form.honeypot]: "bot" }));
    expect(state).toEqual({ status: "error", message: contacto.form.errors.spam });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("devuelve errores por campo sin enviar", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    const state = await sendContact(idle, validForm({ email: "mal" }));
    expect(state.fieldErrors).toEqual({ email: contacto.form.errors.email });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("informa el error si Resend falla", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    fetchMock.mockResolvedValue(new Response("bad", { status: 500 }));
    const state = await sendContact(idle, validForm());
    expect(state).toEqual({ status: "error", message: contacto.form.errors.send });
  });

  it("sin key: simula en desarrollo y falla en producción", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("NODE_ENV", "development");
    expect((await sendContact(idle, validForm())).status).toBe("success");

    vi.stubEnv("NODE_ENV", "production");
    expect(await sendContact(idle, validForm())).toEqual({
      status: "error",
      message: contacto.form.errors.send,
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
