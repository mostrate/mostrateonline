import { render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import PrivacidadPage, { metadata } from "./page";

afterEach(() => vi.unstubAllGlobals());

it("publica el aviso de privacidad con responsable, contacto y leyendas de la Ley 25.326", () => {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
  render(<PrivacidadPage />);

  expect(screen.getByRole("heading", { level: 1, name: "Aviso de privacidad" })).toBeDefined();
  expect(screen.getByText(/responsable de los datos personales .* es Mostrate/)).toBeDefined();
  expect(screen.getAllByText(/info@mostrateonline\.com/).length).toBeGreaterThan(0);
  expect(screen.getByText(/artículo 14, inciso 3 de la Ley N° 25\.326/)).toBeDefined();
  expect(screen.getByText(/AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA/)).toBeDefined();
  expect(screen.getByRole("link", { name: "Aviso de privacidad" }).getAttribute("href")).toBe("/privacidad");
  expect(metadata.alternates?.canonical).toBe("/privacidad");
});
