import Link from "next/link";
import type { Metadata } from "next";
import { RelatedReadingShelf } from "@/components/RelatedReadingShelf";
import { indexableExplainerGuides } from "@/lib/explainer-guides";
import { pageAlternates } from "@/lib/metadata";
import { buildLocalizedPath, type SiteLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { relatedReadingForPath } from "@/lib/related-content";

export const metadata: Metadata = {
  title: "Badminton guides — equipment, rules, and 3×15 scoring",
  description:
    "Practical badminton guides on string tension, racket balance, shoes, and doubles, plus sourced explainers on BWF rules and the 3×15 scoring change from 4 January 2027.",
  alternates: pageAlternates("/guides/"),
};

const guides = [
  {
    href: "/guides/equipment-authenticity/",
    title: "Spot fake rackets — authenticity check",
    desc: "Verify Yonex, Victor, and Li-Ning are genuine before you string or buy.",
    long:
      "A per-brand authenticity guide with the official verification URLs for Yonex, Victor, and Li-Ning, the visual checks that catch most fakes (hologram, serial number, butt cap engraving), red flags that apply across brands, and what to do if you already bought a counterfeit.",
  },
  {
    href: "/guides/glossary/",
    title: "Badminton equipment glossary",
    desc: "Racket, string, shoe, and brand-line terms — weight class, shaft flex, balance, gauge. Strokes and rules live on the play glossary.",
    long:
      "A single-page reference for equipment language on racket spec sheets and product cards — 3U/4U/5U weight class, shaft flex tiers, balance point in mm, sweet spot, repulsion, control, gauge, torsional plate, T-throat, plus the Yonex/Victor/Li-Ning line names. Strokes, court zones, scoring, and BWF jargon sit on the separate play and rules glossary so each intent has one primary page.",
  },
  {
    href: "/guides/string-tension/",
    title: "String tension basics",
    desc: "How tension affects feel and flight — without the mysticism.",
    long:
      "A practical primer on choosing badminton string tension by skill level, climate, and gauge. Covers when 22 lb feels powerful and when 26 lb starts to feel dead, how strings lose tension over weeks even without breaking, and how to read your own contact quality before chasing higher numbers.",
  },
  {
    href: "/guides/string-feel-vs-durability/",
    title: "String feel vs durability",
    desc: "Gauge, coating, and when to pick a workhorse over a performance string.",
    long:
      "How thinner gauges add repulsion but break faster, which players should stay on BG65-class strings, and a simple A/B protocol to learn your preference without wasting restrings.",
  },
  {
    href: "/guides/shoes-footwork/",
    title: "Shoes and footwork",
    desc: "Cushioning, fit width, and what matters on court.",
    long:
      "Why badminton shoes use gum rubber outsoles and low-profile midsoles, how lateral reinforcement protects your ankles on split steps, and how to test fit width and stability in store before committing.",
  },
  {
    href: "/guides/badminton-shoes-vs-running-shoes/",
    title: "Badminton shoes vs running shoes",
    desc: "Why road trainers fail on wood courts — grip, heel drop, and lateral support.",
    long:
      "A practical comparison of running-shoe design vs court-shoe design: outsole compounds, heel-to-toe drop, lateral cage, and when it is safe to wear runners at all. Links into the shoe-fit cluster and best-shoes hub.",
  },
  {
    href: "/guides/badminton-shoe-size-chart/",
    title: "Badminton shoe size chart",
    desc: "Yonex's official size chart and Victor's last and width system.",
    long:
      "Convert Yonex shoe sizes between Japan, the US, the UK and the EU. Read Victor's width codes, compare regional size ranges and check how the shoes fit.",
  },
  {
    href: "/guides/racket-balance/",
    title: "Racket balance and flex",
    desc: "Head weight, shaft stiffness, and how they show up in play.",
    long:
      "Balance points in millimetres, four shaft-flex tiers with worked examples from Yonex, Victor, and Li-Ning, and how the timing window changes when you move from a 4U head-light frame to a 3U head-heavy frame.",
  },
  {
    href: "/guides/pro-badminton-player-gear/",
    title: "What rackets pro players use",
    desc: "Compare the kit Yonex lists for ten badminton players.",
    long:
      "See which rackets Yonex lists for An Se Young, Shi Yu Qi and Viktor Axelsen, then try three shots to compare a new racket with your own.",
  },
  {
    href: "/guides/season-refresh/",
    title: "When to refresh gear",
    desc: "Strings, grips, and honest signs it’s time to recheck your setup.",
    long:
      "A full refresh schedule for strings, grips, shoes, shuttles, bag, and racket, plus the triggers that should send you back to the finder for a fresh recommendation pass.",
  },
  {
    href: "/guides/doubles-roles/",
    title: "Doubles court roles (basics)",
    desc: "How front vs back can influence what you optimize for in doubles.",
    long:
      "What front-court, rear-court, and defensive roles actually demand from your gear — including the differences in mixed doubles and how rotation changes what you optimise for in each rally.",
  },
  {
    href: "/guides/doubles-positioning-and-rackets/",
    title: "Doubles positioning and rackets",
    desc: "Court zones, attack vs defence shape, and racket specs per zone.",
    long:
      "Maps the T-shaped court zones to balance, shaft flex, and shoe traits — front attack, rear attack, side-by-side defence, and rotation triggers. Pairs with the doubles roles guide and best-doubles hub.",
  },
  {
    href: "/guides/wide-feet-badminton-shoes/",
    title: "Badminton shoes for wide feet",
    desc: "How to think about fit, stability, and future shoe recommendations.",
    long:
      "What wide really means in badminton-shoe sizing, the heel-slip mistake most wide-footed players make, model recommendations to test, and how the finder filters for wider lasts.",
  },
] as const;

export function GuidesShell({ locale = "en" }: { locale?: SiteLocale }) {
  const copy = t(locale).guides;
  const localized = (path: string) => buildLocalizedPath(locale, path);
  const related = relatedReadingForPath("/guides/");
  const explainerGuides = indexableExplainerGuides();

  return (
    <main className="flex-1 py-16">
      <div className="layout-band max-w-6xl">
        <header className="max-w-3xl">
          <span className="eyebrow">
            Equipment guides · {guides.length} deep dives ·{" "}
            {explainerGuides.length} topic explainers
          </span>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
            {copy.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
            {copy.subtitle}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
            These badminton equipment guides go deeper than a typical product
            page. Each one is built around a single decision: string tension,
            shaft flex, shoe fit, doubles role, refresh cadence, width-aware
            sizing, authenticity risk, or vocabulary. Skim the summary, then
            click into a guide for the full breakdown with manufacturer-spec
            links and cited community evidence. Rules explainers sit below,
            including{" "}
            <Link
              href={localized("/review/badminton-3x15-scoring-explained/")}
              className="text-[var(--color-accent)] underline"
            >
              3×15 scoring from 4 January 2027
            </Link>
            {" "}
            and{" "}
            <Link
              href={localized("/review/badminton-automated-line-call-system-explained/")}
              className="text-[var(--color-accent)] underline"
            >
              automated line calls
            </Link>
            .
          </p>
        </header>

        <section className="mt-10 grid gap-3 sm:grid-cols-3">
          {[
            {
              num: String(guides.length),
              label: "in-depth equipment guides",
            },
            {
              num: "1,400+",
              label: "average words per guide",
            },
            {
              num: "100%",
              label: "original analysis, no copied review text",
            },
          ].map((s) => (
            <div key={s.label} className="card p-5">
              <p className="text-3xl font-semibold tracking-tight text-[var(--color-accent)]">
                {s.num}
              </p>
              <p className="mt-2 text-sm text-[var(--color-muted)]">{s.label}</p>
            </div>
          ))}
        </section>

        <div className="mt-8 card p-5 text-sm leading-relaxed text-[var(--color-muted)]">
          Guides prioritise original analysis and official spec links.
          Third-party community sources from BadmintonCN, Reddit, and
          BadmintonCentral are used only as theme summaries and outbound
          references, never copied review text. Confidence labels show what
          we have personally tested versus what is interpreted from
          manufacturer data.
        </div>

        <ul className="mt-10 space-y-4">
          {guides.map((g) => (
            <li key={g.href}>
              <Link
                href={localized(g.href)}
                className="block card card-interactive p-6"
              >
                <h2 className="text-lg font-semibold text-[var(--text)]">
                  {g.title}
                </h2>
                <p className="mt-2 text-sm font-medium text-[var(--color-muted)]">
                  {g.desc}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {g.long}
                </p>
                <span className="mt-3 inline-block text-sm font-medium text-[var(--color-accent)]">
                  Read the guide →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {explainerGuides.length > 0 ? (
          <section className="mt-16" aria-labelledby="topic-explainers-heading">
            <header className="max-w-3xl">
              <h2
                id="topic-explainers-heading"
                className="text-2xl font-semibold tracking-tight text-[var(--text)]"
              >
                Topic explainers
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
                Longer original guides that live with the reviews archive —
                rules, racket choice, strings, shoes, bags, and how to read
                gear claims. Same editorial standard as the equipment guides
                above.
              </p>
            </header>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {explainerGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={localized(guide.href)}
                    className="block h-full rounded-2xl border border-[color:var(--line)] bg-white p-5 transition-shadow hover:shadow-md"
                  >
                    <h3 className="text-base font-semibold leading-snug text-[var(--text)] text-balance">
                      {guide.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--color-muted)]">
                      {guide.dek}
                    </p>
                    <span className="mt-3 inline-block text-sm font-medium text-[var(--color-accent)]">
                      Read the explainer →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <RelatedReadingShelf items={related} />

        <section className="mt-16 rounded-2xl bg-[color:var(--color-accent-soft)] p-7 text-center">
          <h2 className="text-xl font-semibold text-[var(--text)]">
            Ready to browse the catalogue?
          </h2>
          <p className="mt-3 text-sm text-[var(--color-muted)]">
            Filter by brand, weight, balance, and price — or run the finder for a
            personalised shortlist.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link href={localized("/quiz/")} className="btn-primary">
              Start the finder
            </Link>
            <Link href={localized("/catalog/")} className="btn-secondary">
              Browse full catalog
            </Link>
          </div>
        </section>

        <section className="mt-16 max-w-3xl space-y-4 text-sm leading-relaxed text-[var(--color-muted)]">
          <h2 className="text-xl font-semibold text-[var(--text)]">
            Who these badminton guides are for
          </h2>
          <p>
            The guides are written for club-level and competitive amateur
            players who want to make smarter equipment decisions without
            wading through marketing copy or unverified forum claims. If you
            already know your role and your stroke, the guides give you a
            cleaner mental model of how spec choices actually feel on court.
            If you are still figuring out where you fit, start with the{" "}
            <Link
              href={localized("/quiz/")}
              className="text-[var(--color-accent)] underline"
            >
              equipment finder
            </Link>{" "}
            and let it surface the most relevant guide for your profile.
          </p>
          <h2 className="text-xl font-semibold text-[var(--text)]">
            How guides are updated
          </h2>
          <p>
            We revisit each guide at least once per badminton season as new
            racket lines, shoe revisions, and string variants land. Updates
            are dated, and the most-changed guides surface first on the
            home page&apos;s &quot;Latest deep-dives&quot; strip.
          </p>
          <h2 className="text-xl font-semibold text-[var(--text)]">
            Want a guide we have not written?
          </h2>
          <p>
            Suggest a topic via the{" "}
            <Link
              href={localized("/contact/")}
              className="text-[var(--color-accent)] underline"
            >
              Contact
            </Link>{" "}
            page. The most-requested gear questions move to the top of the
            roadmap.
          </p>
        </section>
      </div>
    </main>
  );
}

export default function GuidesIndex() {
  return <GuidesShell locale="en" />;
}
