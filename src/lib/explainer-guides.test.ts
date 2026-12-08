import { describe, expect, it } from "vitest";
import explainerReviewSlugs from "@/data/explainer-review-slugs.json";
import { indexableExplainerGuides } from "./explainer-guides";
import { isThinContentNoindex } from "./thin-content";

describe("indexableExplainerGuides", () => {
  it("returns only indexable explainer slugs with titles from article data", () => {
    const cards = indexableExplainerGuides();
    expect(cards.length).toBeGreaterThan(0);

    const expected = (explainerReviewSlugs as string[]).filter(
      (slug) => !isThinContentNoindex(slug)
    );
    expect(cards.map((c) => c.slug).sort()).toEqual([...expected].sort());

    for (const card of cards) {
      expect(card.href).toBe(`/review/${card.slug}/`);
      expect(card.title.length).toBeGreaterThan(0);
      expect(card.dek.length).toBeGreaterThan(0);
      expect(isThinContentNoindex(card.slug)).toBe(false);
    }
  });

  it("sorts cards by title", () => {
    const titles = indexableExplainerGuides().map((c) => c.title);
    expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)));
  });
});
