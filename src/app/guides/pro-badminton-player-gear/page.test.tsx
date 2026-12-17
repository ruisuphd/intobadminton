import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { catalogProductById } from "@/lib/catalog-products";
import Guide from "./page";

const html = renderToStaticMarkup(<Guide />);
const rows = html.match(/<tr\b[^>]*>.*?<\/tr>/g) ?? [];

function stripTags(markup: string) {
  let text = markup;
  let previous: string;
  do {
    previous = text;
    text = text.replace(/<[^>]*>/g, "");
  } while (text !== previous);
  return text;
}

function kit(player: string) {
  const row = rows.find((entry) => entry.includes(`>${player}</a>`));
  if (!row) throw new Error(`Missing kit for ${player}`);
  return Array.from(row.matchAll(/<td\b[^>]*>(.*?)<\/td>/g), (match) =>
    stripTags(match[1])
  );
}

describe("Yonex kit guide", () => {
  it("links every row to a distinct Yonex profile and every product to the catalogue", () => {
    const profiles = rows.flatMap((row) =>
      row.match(/https:\/\/www\.yonex\.com\/pages\/athlete\/[\w-]+/g) ?? []
    );
    expect(new Set(profiles).size).toBe(10);
    expect(rows).toHaveLength(profiles.length + 1);
    const products = [...html.matchAll(/href="\/product\/([^/"]+)\/?"[^>]*>([^<]+)<\/a>/g)];
    expect(products.length).toBeGreaterThan(0);
    for (const [, id, label] of products) {
      expect(catalogProductById(id)?.name.toLowerCase(), id).toBe(label.toLowerCase());
    }
  });

  it("preserves missing items and both shoe models in the December snapshot", () => {
    expect(html).toContain("17 December 2026");
    expect(kit("Shi Yu Qi")).toEqual(["Astrox 100ZZ", "Not listed", "Not listed", "Towel grip"]);
    expect(kit("Seo Seung Jae")[2]).toBe("Not listed");
    expect(kit("Viktor Axelsen")).toEqual(["Astrox 100ZZ", "BG80", "Not listed", "Not listed"]);
    expect(kit("Akane Yamaguchi")[0]).toBe("Astrox 100ZZ");
    expect(kit("Chen Yu Fei")[2]).toBe("Power Cushion 65 Z4 Women");
    expect(kit("An Se Young")[2]).toContain("2nd generation");
    const shoes = kit("Kunlavut Vitidsarn")[2];
    expect(shoes).toContain("Subaxia GT");
    expect(shoes).toContain("65 Z4 Wide");
  });
});
