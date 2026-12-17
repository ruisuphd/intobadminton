import { describe, expect, it } from "vitest";
import products from "@/data/products.json";
import { blogArticles } from "@/lib/blog";
import { computeEditorialRating } from "@/lib/editorial-rating";
import { buildPdpProductJsonLd } from "@/lib/pdp-baseline";
import { enrichmentForReviewArticle } from "@/lib/review-article-enrichment";
import {
  DATASET_DESCRIPTION_MIN,
  datasetJsonLd,
  normalizeDatasetDescription,
  productReviewJsonLd,
  type SourcedVisiblePrice,
} from "@/lib/structured-data";
import type { ProductRecord } from "@/lib/types/product";

const OFFER_DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Walk generated JSON-LD. Fail on an `availability` property, and on an
 * Offer that has no sourced date. Review prose can mention the word
 * "availability", so this checks keys, not the raw string.
 */
function offerPolicyFailures(value: unknown): string[] {
  const failures: string[] = [];

  const walk = (node: unknown) => {
    if (Array.isArray(node)) {
      for (const item of node) walk(item);
      return;
    }
    if (node == null || typeof node !== "object") return;

    const record = node as Record<string, unknown>;
    if ("availability" in record) {
      failures.push("availability");
    }
    const types = record["@type"];
    const typeList = Array.isArray(types) ? types : [types];
    if (typeList.includes("Offer")) {
      const dated =
        typeof record.priceValidUntil === "string" &&
        OFFER_DATE.test(record.priceValidUntil);
      const sourced =
        typeof record.url === "string" && /^https?:\/\//.test(record.url);
      if (!dated || !sourced) {
        failures.push("Offer without a sourced date");
      }
    }
    for (const child of Object.values(record)) walk(child);
  };

  walk(value);
  return failures;
}

const catalog = products as ProductRecord[];

describe("productReviewJsonLd", () => {
  it("emits Product with nested Review and editorial rating", () => {
    // Must be a verified product — unverified ones deliberately carry no star.
    const product = catalog.find(
      (p) => p.verificationStatus === "official_verified"
    );
    expect(product).toBeTruthy();

    const schema = productReviewJsonLd({
      product: product!,
      path: `/review/${product!.id}/`,
      description: "Tournament feather shuttle review.",
      reviewBody: "Hands-on AS-50 notes.",
      rating: computeEditorialRating(product),
    });

    expect(schema["@type"]).toBe("Product");
    const review = schema.review as Record<string, unknown>;
    expect(review["@type"]).toBe("Review");
    expect(review.reviewBody).toBe("Hands-on AS-50 notes.");
    expect(review.reviewRating).toBeTruthy();
  });

  it("never emits AggregateRating", () => {
    // One named critic's verdict is a Review. An AggregateRating would assert
    // we averaged ratings collected from other people, which we never did —
    // and self-generated aggregates are what draw a spammy-structured-markup
    // manual action.
    for (const product of catalog.slice(0, 40)) {
      const schema = productReviewJsonLd({
        product,
        path: `/review/${product.id}/`,
        description: "Editorial review.",
        reviewBody: "Body.",
        rating: computeEditorialRating(product),
      });
      expect(schema.aggregateRating).toBeUndefined();
    }
  });

  it("keeps Product schema even when the product has no rating", () => {
    // Brand and the nested Review stay. An unverified product loses only its
    // star. It does not gain an Offer.
    const unverified = catalog.find(
      (p) => p.verificationStatus === "needs_review"
    );
    expect(unverified).toBeTruthy();
    const schema = productReviewJsonLd({
      product: unverified!,
      path: `/review/${unverified!.id}/`,
      description: "Editorial review.",
      reviewBody: "Body.",
      rating: computeEditorialRating(unverified!),
    });
    expect(schema["@type"]).toBe("Product");
    expect(schema.offers).toBeUndefined();
    expect((schema.review as Record<string, unknown>).reviewRating).toBeUndefined();
  });

  it("does not emit availability or an undated Offer", () => {
    const article = blogArticles.en.find(
      (entry) => entry.slug === "yonex-astrox-77-pro-review"
    );
    expect(article).toBeTruthy();
    const enrichment = enrichmentForReviewArticle(article!.slug, article!);
    expect(enrichment?.productSchema["@type"]).toBe("Product");
    expect(
      (enrichment?.productSchema.review as Record<string, unknown>)["@type"]
    ).toBe("Review");
    expect(enrichment?.productSchema.offers).toBeUndefined();
    expect(offerPolicyFailures(enrichment?.productSchema)).toEqual([]);

    for (const product of catalog) {
      const reviewSchema = productReviewJsonLd({
        product,
        path: `/review/${product.id}/`,
        description: "Editorial review.",
        reviewBody: "Body.",
        rating: computeEditorialRating(product),
      });
      const productSchema = buildPdpProductJsonLd(
        product,
        `/product/${product.id}/`
      );
      expect(reviewSchema["@type"]).toBe("Product");
      expect((reviewSchema.review as Record<string, unknown>)["@type"]).toBe(
        "Review"
      );
      expect(reviewSchema.aggregateRating).toBeUndefined();
      expect(offerPolicyFailures(reviewSchema), product.id).toEqual([]);
      expect(offerPolicyFailures(productSchema), product.id).toEqual([]);
    }
  });

  it("keeps an Offer only when the price is dated, sourced, and shown", () => {
    const product = catalog[0];
    expect(product).toBeTruthy();
    const base = {
      product: product!,
      path: `/review/${product!.id}/`,
      description: "Editorial review.",
      reviewBody: "Body.",
      rating: null,
    };

    const incomplete: SourcedVisiblePrice = {
      price: 219,
      priceCurrency: "USD",
      checkedAt: "",
      sourceUrl: "https://example.com/racket",
      shownOnPage: true,
    };
    expect(
      productReviewJsonLd({ ...base, sourcedPrice: incomplete }).offers
    ).toBeUndefined();
    expect(
      productReviewJsonLd({
        ...base,
        sourcedPrice: { ...incomplete, checkedAt: "2026-06-04", shownOnPage: false },
      }).offers
    ).toBeUndefined();

    const schema = productReviewJsonLd({
      ...base,
      sourcedPrice: {
        price: 219,
        priceCurrency: "USD",
        checkedAt: "2026-06-04",
        sourceUrl: "https://example.com/racket",
        shownOnPage: true,
      },
    });
    const offer = schema.offers as Record<string, unknown>;
    expect(offer["@type"]).toBe("Offer");
    expect(offer.price).toBe(219);
    expect(offer.priceCurrency).toBe("USD");
    expect(offer.priceValidUntil).toBe("2026-06-04");
    expect(offer.url).toBe("https://example.com/racket");
    expect(offerPolicyFailures(schema)).toEqual([]);
    expect(JSON.stringify(schema)).not.toContain("InStock");
  });
});

describe("normalizeDatasetDescription", () => {
  it("pads short comparison captions to Google's minimum length", () => {
    const desc = normalizeDatasetDescription("Spec", "Yonex Astrox 88 Pro review");
    expect(desc.length).toBeGreaterThanOrEqual(DATASET_DESCRIPTION_MIN);
    expect(desc).toContain("Spec.");
    expect(desc).toContain("Yonex Astrox 88 Pro review");
  });

  it("leaves long descriptions unchanged", () => {
    const long =
      "Editorial specification and measurement data from Li-Ning Halbertec flagship lineup comparison.";
    expect(normalizeDatasetDescription(long, "context")).toBe(long);
  });
});

describe("datasetJsonLd", () => {
  it("emits Dataset with license and valid description length", () => {
    const schema = datasetJsonLd({
      path: "/review/yonex-astrox-88-pro-2024-review/",
      name: "Yonex Astrox 88 Pro 2024 — structured data",
      description: "Aspect",
      comparison: {
        caption: "Aspect",
        columns: ["Weight", "Balance"],
        rows: [{ label: "Tested", values: ["88 g", "295 mm"] }],
      },
    });

    expect(schema["@type"]).toBe("Dataset");
    expect((schema.description as string).length).toBeGreaterThanOrEqual(
      DATASET_DESCRIPTION_MIN
    );
    expect(schema.license).toBeTruthy();
  });
});
