import { describe, expect, it } from "vitest";
import type { BlogArticle } from "@/lib/blog";
import {
  filterReviewArticles,
  reviewEquipmentType,
  reviewHubKind,
  toReviewIndexItem,
} from "@/lib/review-hub-filters";

const sample = (slug: string, title: string): BlogArticle => ({
  slug: slug as BlogArticle["slug"],
  updatedAt: "2026-01-01",
  title,
  dek: "",
  verdict: "",
  sections: [],
  cta: "",
});

describe("review-hub-filters", () => {
  it("classifies catalog vs guide slugs", () => {
    expect(reviewHubKind("yonex-astrox-88d-pro-vs-88s-pro-2024")).toBe("catalog");
    expect(reviewHubKind("how-to-read-badminton-reviews")).toBe("guides");
  });

  it("infers equipment type from slug/title", () => {
    expect(
      reviewEquipmentType(
        "yonex-65z4-shoes-review",
        "Yonex 65Z4 shoes review"
      )
    ).toBe("shoes");
    expect(
      reviewEquipmentType("li-ning-l69-string-review", "Li-Ning L69 string")
    ).toBe("string");
  });

  it("maps full articles to index items without body fields", () => {
    const item = toReviewIndexItem(
      sample("yonex-astrox-88d-pro-vs-88s-pro-2024", "Astrox 88D vs 88S")
    );
    expect(item).toEqual({
      slug: "yonex-astrox-88d-pro-vs-88s-pro-2024",
      title: "Astrox 88D vs 88S",
      updatedAt: "2026-01-01",
      dek: "",
      kind: "catalog",
      equipment: "racket",
      publication: false,
    });
    expect(item).not.toHaveProperty("sections");
    expect(item).not.toHaveProperty("verdict");
  });

  it("filters by query and kind", () => {
    const articles = [
      toReviewIndexItem(
        sample("yonex-astrox-88d-pro-vs-88s-pro-2024", "Astrox 88D vs 88S")
      ),
      toReviewIndexItem(
        sample("how-to-read-badminton-reviews", "How to read reviews")
      ),
    ];
    const filtered = filterReviewArticles(articles, {
      query: "astrox",
      kind: "all",
      equipment: "all",
    });
    expect(filtered).toHaveLength(1);
    expect(filtered[0].slug).toContain("astrox");
  });

  it("can keep only publication pieces", () => {
    const articles = [
      toReviewIndexItem(
        sample("yonex-astrox-88d-pro-vs-88s-pro-2024", "Astrox 88D vs 88S"),
        true
      ),
      toReviewIndexItem(
        sample("how-to-read-badminton-reviews", "How to read reviews"),
        false
      ),
    ];
    const filtered = filterReviewArticles(articles, {
      query: "",
      kind: "all",
      equipment: "all",
      publicationOnly: true,
    });
    expect(filtered).toHaveLength(1);
    expect(filtered[0].publication).toBe(true);
  });
});
