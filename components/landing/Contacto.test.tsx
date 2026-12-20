import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import Contacto from "./Contacto";

it("muestra el nuevo correo y los campos solicitados sin rubro ni ubicación", () => {
  render(<Contacto />);
  expect(screen.getByRole("link", { name: "info@mostrateonline.com" }).getAttribute("href")).toBe("mailto:info@mostrateonline.com");
  expect(screen.getByLabelText("Nombre")).toBeDefined();
  expect(screen.getByLabelText("Email")).toBeDefined();
  // Los tres campos son obligatorios.
  expect(screen.getByLabelText("Nombre").hasAttribute("required")).toBe(true);
  expect(screen.getByLabelText("Email").hasAttribute("required")).toBe(true);
  expect(screen.getByLabelText("Mensaje").hasAttribute("required")).toBe(true);
  expect(screen.getByLabelText("Mensaje").getAttribute("minlength")).toBe("10");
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

it("avisa que al enviar se acepta el aviso de privacidad, sin casilla, y lo abre en un modal", async () => {
  // jsdom no implementa showModal/close de <dialog>.
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.setAttribute("open", ""); };
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.removeAttribute("open"); };
  render(<Contacto />);
  expect(screen.queryByRole("checkbox")).toBeNull();

  const trigger = screen.getByRole("button", { name: "aviso de privacidad" });
  expect(trigger.getAttribute("type")).toBe("button"); // no envía el formulario
  await userEvent.click(trigger);

  const dialog = screen.getByRole("dialog", { name: "Aviso de privacidad" });
  expect(dialog.textContent).toContain("es Mostrate");
  expect(dialog.textContent).toContain("artículo 14, inciso 3 de la Ley N° 25.326");
  expect(dialog.textContent).toContain("AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA");

  await userEvent.click(screen.getByRole("button", { name: "Cerrar aviso de privacidad" }));
  expect(dialog.hasAttribute("open")).toBe(false);
});
