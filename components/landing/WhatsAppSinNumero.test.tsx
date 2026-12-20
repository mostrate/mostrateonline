import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import Contacto from "./Contacto";
import WhatsAppFloat from "./WhatsAppFloat";

vi.mock("@/lib/config", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/config")>();
  return {
    ...actual,
    contact: { ...actual.contact, whatsapp: { ...actual.contact.whatsapp, number: "" } },
  };
});

it("sin número oculta el botón flotante", () => {
  const { container } = render(<WhatsAppFloat />);
  expect(container.innerHTML).toBe("");
});

it("sin número oculta el WhatsApp de la sección Contacto", () => {
  render(<Contacto />);
  expect(screen.queryByText("WhatsApp")).toBeNull();
  expect(screen.queryByRole("link", { name: /\+54/ })).toBeNull();
});
