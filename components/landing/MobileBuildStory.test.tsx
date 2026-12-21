import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import MobileBuildStory from "./MobileBuildStory";
import { templates } from "@/lib/config";

afterEach(() => vi.unstubAllGlobals());

it("acompaña los pasos en orden al bajar y al volver a subir", () => {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true })));
  let frame: FrameRequestCallback = () => {};
  vi.stubGlobal("requestAnimationFrame", vi.fn((callback: FrameRequestCallback) => { frame = callback; return 1; }));
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  const { container } = render(<MobileBuildStory />);
  const items = container.querySelectorAll<HTMLElement>("[data-step]");
  const preview = container.querySelector<HTMLElement>(".sticky")!;
  vi.spyOn(preview, "getBoundingClientRect").mockImplementation(() => ({ top: 100 } as DOMRect));
  let scroll = 0;
  items.forEach((item, index) => vi.spyOn(item, "getBoundingClientRect").mockImplementation(() => ({ top: 100 + index * 200 - scroll } as DOMRect)));
  const visit = (offset: number) => {
    scroll = offset;
    fireEvent.scroll(window);
    act(() => frame(0));
  };
  const image = container.querySelector("img")!;
  const check = container.querySelector("span.shadow-md")!;
  visit(0);
  expect(image.className).toContain("opacity-0");
  expect(container.textContent).not.toContain(templates.items[0].previewAddress);
  visit(199);
  expect(image.className).toContain("opacity-0");
  visit(200);
  expect(image.className).toContain("opacity-100");
  expect(check.className).toContain("opacity-0");
  visit(399);
  expect(check.className).toContain("opacity-0");
  visit(400);
  expect(check.className).toContain("opacity-100");
  expect(container.textContent).not.toContain(templates.items[0].previewAddress);
  visit(600);
  expect(check.className).toContain("opacity-0");
  expect(container.textContent).toContain(templates.items[0].previewAddress);
  visit(599);
  expect(check.className).toContain("opacity-100");
  expect(container.textContent).not.toContain(templates.items[0].previewAddress);
  visit(0);
  expect(image.className).toContain("opacity-0");
});

it("activa el seguimiento al pasar de escritorio a móvil", () => {
  let mobile = false;
  vi.stubGlobal("matchMedia", vi.fn(() => ({ get matches() { return mobile; } })));
  let frame: FrameRequestCallback = () => {};
  vi.stubGlobal("requestAnimationFrame", vi.fn((callback: FrameRequestCallback) => { frame = callback; return 1; }));
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  const { container } = render(<MobileBuildStory />);
  const items = container.querySelectorAll<HTMLElement>("[data-step]");
  vi.spyOn(container.querySelector<HTMLElement>(".sticky")!, "getBoundingClientRect").mockImplementation(() => ({ top: 100 } as DOMRect));
  items.forEach((item, index) => vi.spyOn(item, "getBoundingClientRect").mockImplementation(() => ({ top: index <= 2 ? 50 : 200 } as DOMRect)));
  mobile = true;
  fireEvent.resize(window);
  act(() => frame(0));
  expect(container.querySelector("span.shadow-md")?.className).toContain("opacity-100");
});
