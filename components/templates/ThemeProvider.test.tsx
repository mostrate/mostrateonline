import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import ThemeProvider from "./ThemeProvider";
import {
  profesionalDesigns,
  profesionalFonts,
  profesionalPrimaries,
  profesionalThemes,
} from "@/lib/templates/profesional";

const replace = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
  usePathname: () => "/templates/profesional",
}));

it("mantiene abierto el panel al cambiar opciones y diseño", async () => {
  const user = userEvent.setup();
  const renderDesign = (index: number) => (
    <ThemeProvider
      primaries={profesionalPrimaries}
      themes={profesionalThemes}
      fonts={profesionalFonts}
      designs={profesionalDesigns}
      design={profesionalDesigns[index]}
    >
      <div>Vista del diseño {index + 1}</div>
    </ThemeProvider>
  );
  const { rerender } = render(renderDesign(0));

  await user.click(await screen.findByRole("button", { name: /personalizar demo/i }));
  const panel = () => screen.getByRole("button", { name: "Cerrar panel" }).parentElement!.parentElement!;

  await user.click(within(panel()).getByRole("button", { name: `Color primario ${profesionalPrimaries[1].name}` }));
  await user.click(within(panel()).getByRole("button", { name: `Color secundario ${profesionalThemes[1].name}` }));
  await user.click(within(panel()).getByRole("button", { name: `Tipografía ${profesionalFonts[1].name}` }));
  expect(screen.getByRole("button", { name: "Cerrar panel" })).toBeDefined();

  await user.click(within(panel()).getByRole("button", { name: /Técnico/i }));
  expect(replace).toHaveBeenCalledWith("/templates/profesional?diseno=2", { scroll: false });
  rerender(renderDesign(1));

  expect(screen.getByRole("button", { name: "Cerrar panel" })).toBeDefined();
  expect(within(panel()).getByRole("button", { name: /Técnico/i }).getAttribute("aria-pressed")).toBe("true");
  const selectedPrimary = profesionalPrimaries.find((item) => item.id === profesionalDesigns[1].primary)!;
  const selectedTheme = profesionalThemes.find((item) => item.id === profesionalDesigns[1].theme)!;
  const selectedFont = profesionalFonts.find((item) => item.id === profesionalDesigns[1].font)!;
  expect(within(panel()).getByRole("button", { name: `Color primario ${selectedPrimary.name}` }).getAttribute("aria-pressed")).toBe("true");
  expect(within(panel()).getByRole("button", { name: `Color secundario ${selectedTheme.name}` }).getAttribute("aria-pressed")).toBe("true");
  expect(within(panel()).getByRole("button", { name: `Tipografía ${selectedFont.name}` }).getAttribute("aria-pressed")).toBe("true");

  await user.click(within(panel()).getByRole("button", { name: "Cerrar panel" }));
  expect(screen.queryByRole("button", { name: "Cerrar panel" })).toBeNull();
});
