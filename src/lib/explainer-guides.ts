import explainerReviewSlugs from "@/data/explainer-review-slugs.json";
import { getBlogArticle } from "@/lib/blog";
import { articlePathForSlug } from "@/lib/blog-migrations";
import { isThinContentNoindex } from "@/lib/thin-content";

export type ExplainerGuideCard = {
  slug: string;
  href: string;
  title: string;
  dek: string;
};

/**
 * Indexable topic/explainer articles that live under `/review/[slug]/`
 * (see `explainer-review-slugs.json`). Used by the `/guides/` hub so readers
 * can reach original guide-style pieces that are not under `/guides/*`.
 */
export function indexableExplainerGuides(): ExplainerGuideCard[] {
  const cards: ExplainerGuideCard[] = [];

  for (const slug of explainerReviewSlugs as string[]) {
    if (isThinContentNoindex(slug)) continue;
    const article = getBlogArticle("en", slug);
    if (!article) continue;
    cards.push({
      slug,
      href: articlePathForSlug(slug),
      title: article.title,
      dek: article.dek,
    });
  }

  const pinOrder = [
    "badminton-3x15-scoring-explained",
    "badminton-rules-explained",
    "badminton-automated-line-call-system-explained",
  ];

  return cards.sort((a, b) => {
    const aPin = pinOrder.indexOf(a.slug);
    const bPin = pinOrder.indexOf(b.slug);
    if (aPin !== -1 || bPin !== -1) {
      if (aPin === -1) return 1;
      if (bPin === -1) return -1;
      return aPin - bPin;
    }
    return a.title.localeCompare(b.title);
  });
}
