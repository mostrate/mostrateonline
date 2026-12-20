import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Contacto from "./Contacto";

it("muestra el nuevo correo y los campos solicitados sin rubro ni ubicación", () => {
  render(<Contacto />);
  expect(screen.getByRole("link", { name: "info@mostrateonline.com" }).getAttribute("href")).toBe("mailto:info@mostrateonline.com");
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

it("envía los campos con nombre al servidor e incluye el anti-spam", () => {
  const { container } = render(<Contacto />);
  expect(screen.getByLabelText("Nombre").getAttribute("name")).toBe("name");
  expect(screen.getByLabelText("Email").getAttribute("name")).toBe("email");
  expect(screen.getByLabelText("Mensaje").getAttribute("name")).toBe("message");
  expect(screen.getByLabelText("Mensaje").getAttribute("maxlength")).toBe("2000");
  expect(container.querySelector('input[name="startedAt"]')).not.toBeNull();
  const honeypot = container.querySelector('input[name="website"]');
  expect(honeypot?.getAttribute("tabindex")).toBe("-1");
  expect(honeypot?.closest('[aria-hidden="true"]')).not.toBeNull();
});

it("avisa que al enviar se acepta el aviso de privacidad, sin casilla", () => {
  render(<Contacto />);
  const link = screen.getByRole("link", { name: "aviso de privacidad" });
  expect(link.getAttribute("href")).toBe("/privacidad");
  expect(link.getAttribute("target")).toBe("_blank");
  expect(screen.queryByRole("checkbox")).toBeNull();
});
