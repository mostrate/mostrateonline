import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import WhatsAppFloat from "./WhatsAppFloat";

it("muestra el botón flotante de WhatsApp con el mensaje precargado", () => {
  render(<WhatsAppFloat />);
  const link = screen.getByRole("link", { name: "Escribinos por WhatsApp" });
  expect(link.getAttribute("href")).toBe(
    "https://wa.me/5491173133205?text=Hola%20Mostrate%2C%20quiero%20hacer%20una%20consulta."
  );
  expect(link.className).toContain("fixed");
  expect(link.className).toContain("right-");
  // Se oculta (y sale del foco) con el menú mobile abierto.
  expect(link.className).toContain("[body[data-menu=abierto]_&]:invisible");
});
