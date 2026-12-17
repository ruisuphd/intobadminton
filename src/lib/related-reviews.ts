import productsCatalog from "@/data/products.json";
import reviewProductMap from "@/data/blog-review-product-map.json";
import { blogArticles, type BlogArticle } from "@/lib/blog";
import type { SiteLocale } from "@/lib/locale";
import { adsAllowedOnReview } from "@/lib/thin-content";
import type { ProductRecord } from "@/lib/types/product";

/**
 * "Related reviews" grid at the foot of each indexable review.
 *
 * The older grid (`relatedArticles` in `blog.ts`) matched on slug prefix only,
 * so editorials such as `racket-balance-vs-swing-speed` or
 * `li-ning-thunder-100-gen-2-vs-gen-1` had no siblings at all, and 14 of the
 * indexable reviews were linked from no other review's grid. This grid scores
 * siblings by family, topic and brand, spreads ties with a stable hash, then
 * runs a coverage pass so every indexable review is linked from at least one
 * other indexable review.
 *
 * It only adds links between pages that are already indexable. It never
 * links to a noindexed court note and never changes review text.
 */

export const RELATED_REVIEW_GRID_SIZE = 3;

export type ReviewTopic =
  | "racket"
  | "shoes"
  | "string"
  | "grip"
  | "shuttle"
  | "play"
  | "gear";

/** First match wins, so the narrower equipment topics come before `racket`. */
const TOPIC_PATTERNS: ReadonlyArray<readonly [ReviewTopic, RegExp]> = [
  ["string", /string/],
  ["shoes", /shoe|feet/],
  ["grip", /grip/],
  ["shuttle", /shuttle/],
  [
    "racket",
    /racket|balance|astrox|nanoflare|arcsaber|thunder|drivex|tour-series|halbertec|axforce|bladex|auraspeed/,
  ],
  ["play", /rules|footwork|glossary|world-tour|scoring/],
  ["gear", /bag|equipment|depreciation|reviews/],
];

const CATEGORY_TOPIC: Readonly<Record<string, ReviewTopic>> = {
  racket: "racket",
  shoes: "shoes",
  string: "string",
  grip: "grip",
  shuttle: "shuttle",
  bag: "gear",
};

/** Topics a reader of one is likely to want next (one-way weights). */
const ADJACENT_TOPICS: Readonly<Record<ReviewTopic, readonly ReviewTopic[]>> = {
  racket: ["string", "grip"],
  string: ["racket"],
  grip: ["racket"],
  shuttle: ["play", "gear"],
  shoes: ["play"],
  play: ["shoes", "shuttle"],
  gear: ["racket"],
};

const SLUG_BRANDS: ReadonlySet<string> = new Set(["yonex", "victor", "li-ning"]);

const CATALOG = productsCatalog as ProductRecord[];
const PRODUCTS_BY_ID = new Map(CATALOG.map((product) => [product.id, product]));
const REVIEW_MAP = reviewProductMap as Record<string, string>;

export type ReviewProfile = {
  slug: string;
  family: string;
  brand?: string;
  topic: ReviewTopic;
};

function slugFamilyAndBrand(slug: string): { family: string; brand: string } {
  const parts = slug.split("-");
  const brand =
    parts[0] === "li" && parts[1] === "ning" ? "li-ning" : parts[0];
  const tail = brand === "li-ning" ? parts[2] : parts[1];
  return { family: tail ? `${brand}-${tail}` : brand, brand };
}

export function reviewProfile(slug: string): ReviewProfile {
  const { family, brand: slugBrand } = slugFamilyAndBrand(slug);
  const product = PRODUCTS_BY_ID.get(REVIEW_MAP[slug] ?? "");
  if (product) {
    return {
      slug,
      family,
      brand: product.brand.toLowerCase().replace(/\s+/g, "-"),
      topic: CATEGORY_TOPIC[product.category] ?? "gear",
    };
  }
  const topic =
    TOPIC_PATTERNS.find(([, pattern]) => pattern.test(slug))?.[0] ?? "gear";
  return {
    slug,
    family,
    brand: SLUG_BRANDS.has(slugBrand) ? slugBrand : undefined,
    topic,
  };
}

/** How strongly `candidate` belongs in `current`'s grid. */
export function relatednessScore(
  current: ReviewProfile,
  candidate: ReviewProfile
): number {
  let score = 0;
  if (current.family === candidate.family) score += 4;
  if (current.topic === candidate.topic) score += 2;
  else if (ADJACENT_TOPICS[current.topic].includes(candidate.topic)) score += 1;
  if (current.brand && current.brand === candidate.brand) score += 1;
  return score;
}

/** FNV-1a, 32-bit. Deterministic across builds; spreads ties between pages. */
function stableHash(text: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash;
}

function rankCandidates(
  current: ReviewProfile,
  pool: readonly ReviewProfile[]
): ReviewProfile[] {
  return pool
    .filter((candidate) => candidate.slug !== current.slug)
    .map((candidate) => ({
      candidate,
      score: relatednessScore(current, candidate),
      tie: stableHash(`${current.slug}|${candidate.slug}`),
    }))
    .sort((a, b) => b.score - a.score || a.tie - b.tie)
    .map((row) => row.candidate);
}

/**
 * Build the grid for a set of indexable slugs. Exported for tests.
 *
 * Coverage pass: a slug that no grid links to takes the last slot of the
 * most related grid whose last entry is linked from somewhere else too, so
 * the fix never orphans another page.
 */
export function buildRelatedReviewGrid(
  slugs: readonly string[],
  size = RELATED_REVIEW_GRID_SIZE
): Map<string, string[]> {
  const profiles = slugs.map(reviewProfile);
  const grid = new Map<string, string[]>();
  const inbound = new Map<string, number>(slugs.map((slug) => [slug, 0]));

  for (const profile of profiles) {
    const picks = rankCandidates(profile, profiles)
      .slice(0, size)
      .map((candidate) => candidate.slug);
    grid.set(profile.slug, picks);
    for (const pick of picks) inbound.set(pick, (inbound.get(pick) ?? 0) + 1);
  }

  for (const orphan of profiles) {
    if ((inbound.get(orphan.slug) ?? 0) > 0) continue;
    for (const host of rankCandidates(orphan, profiles)) {
      const picks = grid.get(host.slug) ?? [];
      if (picks.includes(orphan.slug)) continue;
      if (picks.length < size) {
        picks.push(orphan.slug);
      } else {
        const last = picks[picks.length - 1];
        if ((inbound.get(last) ?? 0) < 2) continue;
        picks[picks.length - 1] = orphan.slug;
        inbound.set(last, (inbound.get(last) ?? 0) - 1);
      }
      grid.set(host.slug, picks);
      inbound.set(orphan.slug, 1);
      break;
    }
  }

  return grid;
}

const gridByLocale = new Map<SiteLocale, Map<string, string[]>>();

function gridFor(locale: SiteLocale): Map<string, string[]> {
  let grid = gridByLocale.get(locale);
  if (!grid) {
    grid = buildRelatedReviewGrid(
      blogArticles[locale]
        .map((article) => article.slug)
        .filter((slug) => adsAllowedOnReview(slug))
    );
    gridByLocale.set(locale, grid);
  }
  return grid;
}

/** Related indexable reviews for an indexable review; empty for court notes. */
export function relatedPublicationReviews(
  locale: SiteLocale,
  slug: string
): BlogArticle[] {
  if (!adsAllowedOnReview(slug)) return [];
  const bySlug = new Map(
    blogArticles[locale].map((article) => [article.slug, article])
  );
  return (gridFor(locale).get(slug) ?? [])
    .map((pick) => bySlug.get(pick))
    .filter((article): article is BlogArticle => Boolean(article));
}
