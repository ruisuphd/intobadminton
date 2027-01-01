import type { Metadata } from "next";
import { pageAlternates } from "@/lib/metadata";
import Link from "next/link";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { companyInfo } from "@/lib/company";
import { ToolCatalogCta } from "@/components/ToolCatalogCta";
import { ScoringChecker, ScoringCheckerFallback } from "./ScoringChecker";

export const metadata: Metadata = {
  title: "Badminton score checker — 3×15 and 3×21",
  description:
    "Enter a badminton score and see whether the game is over, whether an interval is due, and whether players change ends. Covers games to 21 and the 3×15 Laws from 4 January 2027.",
  alternates: pageAlternates("/tools/scoring-checker/"),
};

export default function ScoringCheckerPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${companyInfo.siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tools",
        item: `${companyInfo.siteUrl}/tools/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Score checker",
        item: `${companyInfo.siteUrl}/tools/scoring-checker/`,
      },
    ],
  };

  return (
    <main className="flex-1 py-16">
      <JsonLd data={breadcrumbJsonLd} />
      <div className="layout-band max-w-3xl">
        <nav
          className="text-xs text-[var(--color-subtle)]"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-[var(--text)]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/tools/" className="hover:text-[var(--text)]">
            Tools
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[var(--text)]">Score checker</span>
        </nav>

        <header className="mt-6">
          <h1 className="text-display text-[var(--text)]">
            Badminton score checker — 3×15 and 3×21
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-muted)]">
            Type the score and the game number. The checker uses the BWF Laws:
            games to 21 until 3 January 2027, and games to 15 from 4 January
            2027. It reports whether the game is over, whether the 60-second
            interval is allowed, and whether the third game has reached the
            change of ends. Point buttons add a rally, and the checker can show
            which service court the next serve starts from. You can copy a link
            to the score you entered. For the full sourced rules, read{" "}
            <Link
              href="/review/badminton-3x15-scoring-explained/"
              className="text-[var(--color-accent)] underline"
            >
              3×15 scoring explained
            </Link>
            .
          </p>
        </header>

        <div className="mt-10">
          <Suspense fallback={<ScoringCheckerFallback />}>
            <ScoringChecker />
          </Suspense>
        </div>

        <section className="mt-12 card p-6 bg-[color:var(--surface-muted)]">
          <h2 className="text-lg font-semibold text-[var(--text)]">
            What the checker uses
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
            Through 3 January 2027, a game is first to 21, with a two-point lead
            from 20-all and a win on the 30th point at 29-all. The interval and
            the third-game change of ends fall when a side reaches 11. From 4
            January 2027 those numbers become 15, 14-all, 21, and 8. Rally-point
            scoring does not change. Sources: BWF Laws Version 5.0 (2), and
            BWF&apos;s 26 April 2026 note on the 3×15 change.
          </p>
        </section>

        <ToolCatalogCta
          slug="scoring-checker"
          heading="Need kit for the next club night?"
          body="Scoring does not change which racket fits you. Run the finder, or browse the catalog."
        />
      </div>
    </main>
  );
}
