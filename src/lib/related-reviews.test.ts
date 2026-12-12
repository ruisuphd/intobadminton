import { describe, expect, it } from "vitest";
import { blogArticles, blogSlugs } from "./blog";
import {
  RELATED_REVIEW_GRID_SIZE,
  buildRelatedReviewGrid,
  relatedPublicationReviews,
  relatednessScore,
  reviewProfile,
} from "./related-reviews";
import {
  adsAllowedOnReview,
  indexableReviewSlugs,
  noindexReviewSlugs,
} from "./thin-content";

const indexable = indexableReviewSlugs(blogSlugs);

describe("related reviews grid", () => {
  it("links every indexable review from at least one other indexable review", () => {
    const inbound = new Map<string, number>(indexable.map((slug) => [slug, 0]));
    for (const slug of indexable) {
      for (const article of relatedPublicationReviews("en", slug)) {
        inbound.set(article.slug, (inbound.get(article.slug) ?? 0) + 1);
      }
    }
    const orphans = [...inbound].filter(([, count]) => count === 0);
    expect(orphans.map(([slug]) => slug)).toEqual([]);
  });

  it("fills a full grid with indexable siblings only, never itself", () => {
    for (const slug of indexable) {
      const related = relatedPublicationReviews("en", slug);
      expect(related, slug).toHaveLength(RELATED_REVIEW_GRID_SIZE);
      expect(new Set(related.map((a) => a.slug)).size, slug).toBe(
        related.length
      );
      for (const article of related) {
        expect(article.slug, slug).not.toBe(slug);
        expect(adsAllowedOnReview(article.slug), article.slug).toBe(true);
      }
    }
  });

  it("keeps noindexed court notes without a grid", () => {
    for (const slug of noindexReviewSlugs) {
      expect(relatedPublicationReviews("en", slug), slug).toEqual([]);
    }
  });

  it("is deterministic across builds", () => {
    const first = buildRelatedReviewGrid(indexable);
    const second = buildRelatedReviewGrid(indexable);
    expect([...first]).toEqual([...second]);
  });

  it("ranks same-family reviews above same-topic and same-brand ones", () => {
    const current = reviewProfile("yonex-astrox-77-pro-review");
    const family = reviewProfile("yonex-astrox-88-pro-2024-review");
    const topicOnly = reviewProfile("racket-balance-vs-swing-speed");
    const unrelated = reviewProfile("badminton-rules-explained");
    expect(relatednessScore(current, family)).toBeGreaterThan(
      relatednessScore(current, topicOnly)
    );
    expect(relatednessScore(current, topicOnly)).toBeGreaterThan(
      relatednessScore(current, unrelated)
    );
  });

  it("covers the corpus it was built from", () => {
    expect(indexable.length).toBeGreaterThan(0);
    expect(
      indexable.every((slug) =>
        blogArticles.en.some((article) => article.slug === slug)
      )
    ).toBe(true);
  });
});
