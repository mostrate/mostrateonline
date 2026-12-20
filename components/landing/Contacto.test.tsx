import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Contacto from "./Contacto";

it("muestra el nuevo correo y los campos solicitados sin rubro ni ubicación", () => {
  render(<Contacto />);
  expect(screen.getByRole("link", { name: "info@mostrate.com.ar" }).getAttribute("href")).toBe("mailto:info@mostrate.com.ar");
  expect(screen.getByLabelText("Nombre")).toBeDefined();
  expect(screen.getByLabelText("Email")).toBeDefined();
  expect(screen.getByLabelText("Mensaje").hasAttribute("required")).toBe(false);
  expect(screen.queryByLabelText("Rubro")).toBeNull();
  expect(screen.queryByText("Ubicación")).toBeNull();
});

it("muestra el número de WhatsApp con enlace a wa.me", () => {
  render(<Contacto />);
  const link = screen.getByRole("link", { name: "+54 9 11 7313-3205" });
  expect(link.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/5491173133205\?text=/);
  expect(link.getAttribute("target")).toBe("_blank");
});
