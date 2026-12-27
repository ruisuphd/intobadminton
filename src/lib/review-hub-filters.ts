import type { BlogArticle } from "@/lib/blog";
import { reviewProductIdForBlog } from "@/lib/content-links";

export type ReviewHubFilter = "all" | "catalog" | "guides";
export type ReviewEquipmentFilter =
  | "all"
  | "racket"
  | "shoes"
  | "string"
  | "other";

/** Fields the reviews index actually renders/filters — not full article bodies. */
export type ReviewIndexItem = {
  slug: BlogArticle["slug"];
  title: string;
  updatedAt: string;
  dek: string;
  kind: Exclude<ReviewHubFilter, "all">;
  equipment: Exclude<ReviewEquipmentFilter, "all">;
  publication: boolean;
};

export function reviewHubKind(slug: string): Exclude<ReviewHubFilter, "all"> {
  return reviewProductIdForBlog(slug) ? "catalog" : "guides";
}

export function reviewEquipmentType(
  slug: string,
  title: string
): Exclude<ReviewEquipmentFilter, "all"> {
  const s = slug.toLowerCase();
  const t = title.toLowerCase();
  if (s.includes("shoe") || t.includes("shoe") || t.includes("footwear")) {
    return "shoes";
  }
  if (
    s.includes("string") ||
    t.includes(" string") ||
    t.includes("strings") ||
    s.includes("bg") ||
    s.includes("aerobite")
  ) {
    return "string";
  }
  if (
    s.includes("shuttle") ||
    s.includes("grip") ||
    s.includes("bag") ||
    t.includes("shuttle")
  ) {
    return "other";
  }
  if (reviewProductIdForBlog(slug)) {
    const productId = reviewProductIdForBlog(slug)!;
    if (productId.includes("shoe")) return "shoes";
    if (productId.includes("string")) return "string";
    if (
      productId.includes("shuttle") ||
      productId.includes("grip") ||
      productId.includes("bag")
    ) {
      return "other";
    }
    return "racket";
  }
  if (
    s.includes("racket") ||
    t.includes("racket") ||
    t.includes("frame") ||
    t.includes("astrox") ||
    t.includes("nanoflare") ||
    t.includes("halbertec")
  ) {
    return "racket";
  }
  return "other";
}

export function toReviewIndexItem(
  article: BlogArticle,
  publication = false
): ReviewIndexItem {
  return {
    slug: article.slug,
    title: article.title,
    updatedAt: article.updatedAt,
    dek: article.dek,
    kind: reviewHubKind(article.slug),
    equipment: reviewEquipmentType(article.slug, article.title),
    publication,
  };
}

export function filterReviewArticles(
  articles: ReviewIndexItem[],
  options: {
    query: string;
    kind: ReviewHubFilter;
    equipment: ReviewEquipmentFilter;
    publicationOnly?: boolean;
  }
): ReviewIndexItem[] {
  const q = options.query.trim().toLowerCase();
  return articles.filter((article) => {
    if (options.publicationOnly && !article.publication) {
      return false;
    }
    if (options.kind !== "all" && article.kind !== options.kind) {
      return false;
    }
    if (
      options.equipment !== "all" &&
      article.equipment !== options.equipment
    ) {
      return false;
    }
    if (!q) return true;
    const haystack = `${article.title} ${article.dek ?? ""}`.toLowerCase();
    return haystack.includes(q);
  });
}
