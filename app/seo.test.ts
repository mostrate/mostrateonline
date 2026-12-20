import { describe, expect, it } from "vitest";
import robots from "./robots";
import sitemap from "./sitemap";
import { site, templates } from "@/lib/config";
import { demoMetadata } from "@/lib/seo";

describe("base de búsqueda", () => {
  it("incluye las páginas públicas y las demos en el sitemap", () => {
    const urls = sitemap().map(({ url }) => url);
    expect(urls).toEqual([
      site.url,
      `${site.url}/biblioteca-templates`,
      ...templates.items.map(({ slug }) => `${site.url}/templates/${slug}`),
      `${site.url}/privacidad`,
    ]);
  });

  it("distingue los rastreadores de entrenamiento y búsqueda", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];
    const ruleFor = (bot: string) => rules.find((rule) => rule.userAgent === bot);

    expect(ruleFor("GPTBot")).toMatchObject({ disallow: "/" });
    expect(ruleFor("ClaudeBot")).toMatchObject({ disallow: "/" });
    expect(ruleFor("OAI-SearchBot")).toMatchObject({ allow: "/" });
    expect(ruleFor("Claude-SearchBot")).toMatchObject({ allow: "/" });
    expect(ruleFor("Claude-User")).toMatchObject({ allow: "/" });
    expect(ruleFor("Google-Extended")).toMatchObject({ allow: "/" });
    expect(result.sitemap).toBe(`${site.url}/sitemap.xml`);
  });

  it("identifica cada demo como modelo y consolida sus variantes de diseño", () => {
    const metadata = demoMetadata("comercios", "comercio");
    expect(metadata.title).toBe("Modelo de página web para comercios | Mostrate");
    expect(metadata.description).toContain("demostración");
    expect(metadata.alternates?.canonical).toBe("/templates/comercio");
    expect(metadata.openGraph).toMatchObject({
      url: "/templates/comercio",
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  });
});
