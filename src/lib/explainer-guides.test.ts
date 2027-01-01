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

  it("pins the 3×15, rules, and ALCS explainers ahead of the alphabetical list", () => {
    const cards = indexableExplainerGuides();
    expect(cards[0]?.slug).toBe("badminton-3x15-scoring-explained");
    expect(cards[1]?.slug).toBe("badminton-rules-explained");
    expect(cards[2]?.slug).toBe("badminton-automated-line-call-system-explained");
    const rest = cards.slice(3).map((c) => c.title);
    expect(rest).toEqual([...rest].sort((a, b) => a.localeCompare(b)));
  });
});
