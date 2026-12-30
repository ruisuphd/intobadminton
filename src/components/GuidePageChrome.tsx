"use client";

import { usePathname } from "next/navigation";
import { GuideInPageToc } from "@/components/GuideInPageToc";
import { HelpfulReaction } from "@/components/HelpfulReaction";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { ReadingProgress } from "@/components/ReadingProgress";
import { RelatedReadingShelf } from "@/components/RelatedReadingShelf";
import { SocialShare } from "@/components/SocialShare";
import { companyInfo } from "@/lib/company";
import { relatedReadingForPath } from "@/lib/related-content";

const GUIDE_HEADLINES: Record<string, string> = {
  "/guides/string-tension/": "Badminton string tension: a practical guide",
  "/guides/string-feel-vs-durability/": "Badminton string feel vs durability: how to choose",
  "/guides/racket-balance/": "Racket balance and shaft flex",
  "/guides/pro-badminton-player-gear/": "What rackets pro badminton players use",
  "/guides/shoes-footwork/": "Badminton shoes and footwork",
  "/guides/wide-feet-badminton-shoes/": "Wide feet badminton shoes",
  "/guides/badminton-shoe-size-chart/": "Badminton shoe size chart",
  "/guides/doubles-roles/": "Doubles roles and positioning",
  "/guides/equipment-authenticity/": "Equipment authenticity guide",
  "/guides/glossary/": "Badminton equipment glossary",
  "/guides/season-refresh/": "Season equipment refresh",
  "/guides/badminton-shoes-vs-running-shoes/": "Badminton shoes vs running shoes",
  "/guides/doubles-positioning-and-rackets/": "Doubles positioning and rackets",
};

export function GuideReadingChrome() {
  const pathname = usePathname();
  if (pathname === "/guides/" || pathname === "/guides") return null;
  return <ReadingProgress />;
}

export function GuideInPageNavigation() {
  const pathname = usePathname();
  if (pathname === "/guides/" || pathname === "/guides") return null;
  return <GuideInPageToc />;
}

export function GuideEngagementFooter() {
  const pathname = usePathname();
  if (!pathname || pathname === "/guides/" || pathname === "/guides") {
    return null;
  }

  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const title =
    GUIDE_HEADLINES[path] ??
    (typeof document !== "undefined"
      ? document.title.replace(/\s*\|\s*IntoBadminton\s*$/i, "").trim()
      : "Guide");
  const canonicalUrl = `${companyInfo.siteUrl}${path}`;
  const contentId = `guide:${path.replace(/^\/guides\//, "").replace(/\/$/, "")}`;
  const related = relatedReadingForPath(path);

  return (
    <div className="layout-band max-w-3xl pb-16">
      <RelatedReadingShelf items={related} />
      <SocialShare url={canonicalUrl} title={title} />
      <HelpfulReaction key={contentId} contentId={contentId} />
      <NewsletterSignup placement="guide" contentId={contentId} />
    </div>
  );
}
