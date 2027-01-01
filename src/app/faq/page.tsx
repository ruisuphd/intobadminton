import type { Metadata } from "next";
import { pageAlternates } from "@/lib/metadata";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { RelatedReadingShelf } from "@/components/RelatedReadingShelf";
import { companyInfo } from "@/lib/company";
import { defaultOgImages } from "@/lib/og";
import { relatedReadingForPath } from "@/lib/related-content";

export const metadata: Metadata = {
  title: "Badminton FAQ — rackets, shoes, and 3×15 scoring",
  description:
    "Plain-English badminton FAQ: racket fit, 3U/4U/5U weight, string tension, shoe width, and the 3×15 scoring change from 4 January 2027.",
  alternates: pageAlternates("/faq/"),
  openGraph: {
    title: "Badminton FAQ — rackets, shoes, and 3×15 scoring",
    description:
      "Plain-English answers on rackets, strings, shoes, tension, and the 15-point scoring change from 4 January 2027.",
    url: "/faq/",
    type: "article",
    siteName: "IntoBadminton",
    images: [...defaultOgImages],
  },
  twitter: {
    card: "summary_large_image",
    title: "Badminton FAQ — rackets, shoes, and 3×15 scoring",
    description:
      "Racket fit, 3U vs 4U, string tension, shoe width, and 3×15 scoring from 4 January 2027.",
  },
};

const FAQS: { category: string; items: { q: string; a: string }[] }[] = [
  {
    category: "Choosing a racket",
    items: [
      {
        q: "How do I choose the right badminton racket?",
        a: "Start with skill level, playing role, timing, and comfort. A racket that fits your contact quality is more useful than a flagship frame you cannot load consistently. The IntoBadminton finder asks for level, discipline, style, body, and budget, then ranks rackets transparently.",
      },
      {
        q: "Is a more expensive racket always better?",
        a: "No. Price does not prove fit. Some flagship rackets are stiff and demanding, while some lower-priced rackets are easier to time. Check the exact model, source status, weight class, shaft flex, and return policy before buying.",
      },
      {
        q: "Yonex, Victor, or Li-Ning — which brand is best?",
        a: "There is no single best badminton brand for every player. Compare the exact model, weight and grip variant, shaft flex, balance, warranty channel, and local availability. Pick by model fit, not by brand loyalty.",
      },
      {
        q: "What weight class — 3U, 4U, or 5U — should I buy?",
        a: "5U (around 75-79g) is the easiest to time and the lightest on the shoulder. 4U (around 80-84g) is the most common adult size and gives slightly more punch on smashes. 3U (~85-89g) is overkill for most amateurs — only choose 3U if you specifically want a head-heavy attack feel and you have a conditioned shoulder.",
      },
    ],
  },
  {
    category: "Strings and tension",
    items: [
      {
        q: "What badminton string should a club player use?",
        a: "Match string gauge and tension to contact quality, durability needs, and arm comfort. Treat any tension suggestion as a starting point, then ask a qualified stringer to account for your racket frame, string, shuttle speed, and injury history.",
      },
      {
        q: "What tension should I string my badminton racket at?",
        a: "Use the racket maker's listed stringing advice as the hard boundary, then choose a tension based on contact quality, string type, shuttle speed, and arm comfort. Higher tension can reduce the effective sweet spot, so it should be earned gradually.",
      },
      {
        q: "How often should I restring my racket?",
        a: "Restring when playability drops, when strings fray, after a break, or when your stringer recommends it for your usage pattern. Tension loss happens before visible failure, but the right interval depends on hours played, string gauge, and hitting style.",
      },
    ],
  },
  {
    category: "Shoes and footwork",
    items: [
      {
        q: "Are badminton shoes really different from running shoes?",
        a: "Badminton footwork includes split steps, lunges, braking, and side-to-side movement. Choose court shoes designed for lateral stability and indoor grip, and try them with badminton socks before relying on them in match play.",
      },
      {
        q: "Can I use my running shoes for badminton at first?",
        a: "Use court shoes as soon as possible. Running shoes are designed primarily for forward motion, while badminton requires lateral braking and lunging. If you are uncertain, ask a coach or shoe fitter before playing hard sessions.",
      },
      {
        q: "How often should I replace my badminton shoes?",
        a: "Replace shoes when grip, cushioning, stability, or fit is no longer reliable. The interval depends on court surface, player weight, training hours, and shoe construction.",
      },
    ],
  },
  {
    category: "Rules and scoring",
    items: [
      {
        q: "When do badminton games go to 15 points?",
        a: "From Monday 4 January 2027, the standard BWF game is first to 15, with a two-point lead from 14-all and a win on the 21st point at 20-all. Through 3 January 2027, the standard game is still first to 21. Clubs, leagues, and domestic competitions can still agree 21-point games in advance. Use the 3×15 scoring explainer linked at the top of this page for the full sourced rules.",
      },
      {
        q: "Is 15–14 enough to win a game to 15?",
        a: "No. From 14-all a side needs a two-point lead, so 15–14 is still in play. The game ends at 16–14, or earlier if a side reaches 15 with a two-point lead, such as 15–13. At 20-all the next point wins, 21–20. The score checker can test a live score.",
      },
      {
        q: "When do players change ends in a 15-point match?",
        a: "Players still change ends after the first game, and after the second if a third is needed. In the third game they change when a side first scores 8, not 11. The mid-game interval of not more than 60 seconds also starts when the leading score reaches 8.",
      },
      {
        q: "Can I challenge a line call if the court uses ALCS?",
        a: "No. On a court where BWF's Automated Line Call System is in operation, the system makes the in-or-out decision, a player may not challenge it, and the umpire may not overrule it. Club courts without ALCS still use the ordinary line-call Laws. The sourced reading is in the automated line calls explainer.",
      },
    ],
  },
  {
    category: "About IntoBadminton",
    items: [
      {
        q: "How does the IntoBadminton finder score recommendations?",
        a: "Every result breaks down into five named factors: style fit, discipline fit, level fit, budget fit, and body / comfort fit. Source labels distinguish official product pages from third-party or still-unverified references.",
      },
      {
        q: "Do I need to pay or create an account to use IntoBadminton?",
        a: "No. There is no paywall, no subscription, no required signup, and no email gate to use the finder, reviews, or guides. The site is supported by display ads (clearly labelled and only after you opt in via the cookie banner) and labelled affiliate retailer links on some product cards. My recommendations stay independent — ads and affiliate links never change the fit-score order.",
      },
      {
        q: "Are the recommendations sponsored?",
        a: "No. Display ads and affiliate retailer links are clearly labelled and never change the fit-score order. I keep scoring separate from monetization.",
      },
      {
        q: "Who runs IntoBadminton?",
        a: `I do — ${companyInfo.founderName}. IntoBadminton is operated by ${companyInfo.operatorLegalName}, a Singapore-registered company. I'm a competitive player (Division 4 Ireland) who has trained under former Malaysian national-team and Chinese provincial-team players. Read the About page for the full story.`,
      },
    ],
  },
];

export default function FaqPage() {
  const related = relatedReadingForPath("/faq/");
  const flat = FAQS.flatMap((s) => s.items);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${companyInfo.siteUrl}/faq/#faq`,
    mainEntity: flat.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${companyInfo.siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "FAQ", item: `${companyInfo.siteUrl}/faq/` },
    ],
  };

  return (
    <main className="flex-1 py-16">
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <article className="layout-band max-w-3xl">
        <nav className="text-xs text-[var(--color-subtle)]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[var(--text)]">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-[var(--text)]">FAQ</span>
        </nav>

        <header className="mt-6 space-y-3">
          <h1 className="text-display text-[var(--text)]">
            Badminton FAQ — rackets, shoes, and 3×15 scoring
          </h1>
          <p className="text-lg leading-relaxed text-[var(--color-muted)]">
            Honest answers from a competitive player. For deeper context, jump into the finder or read a deep-dive. The 15-point scoring change from 4 January 2027 is covered in the{" "}
            <Link
              href="/review/badminton-3x15-scoring-explained/"
              className="text-[var(--color-accent)] underline"
            >
              3×15 scoring explainer
            </Link>
            .
          </p>
        </header>

        {FAQS.map((section) => (
          <section key={section.category} className="mt-12">
            <h2 className="text-headline text-[var(--text)]">
              {section.category}
            </h2>
            <div className="mt-5 divide-y divide-[color:var(--line)] border-t border-[color:var(--line)]">
              {section.items.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="cursor-pointer list-none text-base font-semibold text-[var(--text)]">
                    <span className="inline-flex w-full items-center justify-between gap-4">
                      {f.q}
                      <span className="text-[var(--color-accent)] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
            {section.category === "Rules and scoring" ? (
              <p className="mt-5 text-sm leading-relaxed text-[var(--color-muted)]">
                Read the{" "}
                <Link
                  href="/review/badminton-3x15-scoring-explained/"
                  className="text-[var(--color-accent)] underline"
                >
                  3×15 scoring explainer
                </Link>
                , the{" "}
                <Link
                  href="/review/badminton-automated-line-call-system-explained/"
                  className="text-[var(--color-accent)] underline"
                >
                  automated line calls explainer
                </Link>
                , or check a live score with the{" "}
                <Link
                  href="/tools/scoring-checker/"
                  className="text-[var(--color-accent)] underline"
                >
                  score checker
                </Link>
                .
              </p>
            ) : null}
          </section>
        ))}

        <section className="mt-16 rounded-2xl bg-[color:var(--color-accent-soft)] p-7 text-center">
          <h2 className="text-xl font-semibold text-[var(--text)]">
            Question not answered here?
          </h2>
          <p className="mt-3 text-sm text-[var(--color-muted)]">
            Email{" "}
            <a
              href={`mailto:${companyInfo.contactEmail}`}
              className="text-[var(--color-accent)] underline"
            >
              {companyInfo.contactEmail}
            </a>{" "}
            — or run the finder to get a personalised recommendation in 60 seconds.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link href="/quiz/" className="btn-primary">
              Start the finder
            </Link>
            <Link href="/catalog/" className="btn-secondary">
              Browse full catalog
            </Link>
          </div>
        </section>
        <RelatedReadingShelf items={related} />
      </article>
    </main>
  );
}
