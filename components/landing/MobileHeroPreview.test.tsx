import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import MobileHeroPreview from "./MobileHeroPreview";

it("incluye dos capturas de escritorio para móvil y tablet sin cargarlas en escritorio", () => {
  const html = renderToStaticMarkup(<MobileHeroPreview />);
  expect(html.match(/media="\(max-width: 1023px\)"/g)).toHaveLength(2);
  expect(html).toContain("profesional.webp");
  expect(html).toContain("comercio.webp");
  expect(html).not.toContain("profesional-mobile.webp");
  expect(html.match(/src="data:image\/gif/g)).toHaveLength(2);
  expect(html).toContain("min(78vw, 343px)");
  expect(html).toContain("min(62vw, 273px)");
  expect(html.match(/loading="lazy"/g)).toHaveLength(1);
});
