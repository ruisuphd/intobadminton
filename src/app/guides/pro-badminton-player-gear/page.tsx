import Link from "next/link";
import type { Metadata } from "next";
import { editorialPageMetadata } from "@/lib/metadata";
import { GuideCatalogCta } from "@/components/GuideCatalogCta";
import { GuideStructuredData } from "@/components/GuideStructuredData";
import { GuideTocAnchor } from "@/components/GuideTocAnchor";
import { GuideH2 } from "@/components/GuideH2";

const PATH = "/guides/pro-badminton-player-gear/";
const HEADLINE = "What rackets do pro badminton players use?";
const DESCRIPTION =
  "Compare the rackets, strings, shoes and grips Yonex lists for ten players, including An Se Young and Viktor Axelsen. See what to check before trying a racket.";

const LINK = "text-[var(--color-accent)] underline";

type GearItem = { label: string; productId?: string };
type PlayerGear = {
  player: string;
  sourceUrl: string;
  racket: GearItem;
  string?: GearItem;
  shoes?: string;
  grip?: string;
};

// Link only where the catalogue identifies the same model without guessing a variant.
const YONEX_PLAYERS: PlayerGear[] = [
  {
    player: "An Se Young",
    sourceUrl: "https://www.yonex.com/pages/athlete/an-se-young",
    racket: { label: "Astrox 77 Pro", productId: "yy-astrox-77-pro" },
    string: { label: "BG80", productId: "yy-bg80" },
    shoes: "Power Cushion Aerus Z Women (2nd generation)",
    grip: "Super Grap",
  },
  {
    player: "Shi Yu Qi",
    sourceUrl: "https://www.yonex.com/pages/athlete/shi-yu-qi",
    racket: { label: "Astrox 100ZZ", productId: "yy-astrox-100zz" },
    grip: "Towel grip",
  },
  {
    player: "Akane Yamaguchi",
    sourceUrl: "https://www.yonex.com/pages/athlete/akane-yamaguchi",
    racket: { label: "Astrox 100ZZ", productId: "yy-astrox-100zz" },
    string: { label: "Exbolt 63", productId: "yy-exbolt-63" },
    shoes: "Power Cushion 65 Z4 Men",
    grip: "Super Grap",
  },
  {
    player: "Viktor Axelsen",
    sourceUrl: "https://www.yonex.com/pages/athlete/viktor-axelsen",
    racket: { label: "Astrox 100ZZ", productId: "yy-astrox-100zz" },
    string: { label: "BG80", productId: "yy-bg80" },
  },
  {
    player: "Chen Yu Fei",
    sourceUrl: "https://www.yonex.com/pages/athlete/chen-yufei",
    racket: { label: "Astrox 77 Pro", productId: "yy-astrox-77-pro" },
    string: { label: "Exbolt 63", productId: "yy-exbolt-63" },
    shoes: "Power Cushion 65 Z4 Women",
    grip: "Super Grap",
  },
  {
    player: "Kunlavut Vitidsarn",
    sourceUrl: "https://www.yonex.com/pages/athlete/kunlavut-vididsarn",
    racket: { label: "Astrox 88D Pro" },
    string: { label: "BG80", productId: "yy-bg80" },
    shoes: "Subaxia GT Men and Power Cushion 65 Z4 Wide",
    grip: "Super Grap",
  },
  {
    player: "Alex Lanier",
    sourceUrl: "https://www.yonex.com/pages/athlete/alex-lanier",
    racket: { label: "Astrox 99 Pro" },
    string: { label: "Aerobite", productId: "yy-aerobite" },
    shoes: "Power Cushion 65 Z4 Men",
    grip: "Super Grap",
  },
  {
    player: "Carolina Marín",
    sourceUrl: "https://www.yonex.com/pages/athlete/carolina-marin",
    racket: { label: "Nanoflare 1000 Z", productId: "yy-nanoflare-1000z" },
    string: { label: "Aerobite", productId: "yy-aerobite" },
  },
  {
    player: "Seo Seung Jae",
    sourceUrl: "https://www.yonex.com/pages/athlete/seo-seung-jae",
    racket: { label: "Nanoflare 700 Pro" },
    string: { label: "BG80", productId: "yy-bg80" },
    grip: "Super Grap",
  },
  {
    player: "Aaron Chia",
    sourceUrl: "https://www.yonex.com/pages/athlete/aaron-chia",
    racket: { label: "Arcsaber 11 Pro", productId: "yy-arcsaber-11-pro" },
    string: { label: "Exbolt 65" },
    shoes: "Power Cushion 65 Z4 Men",
    grip: "Super Grap",
  },
];

function GearCell({ item }: { item?: GearItem }) {
  if (!item) return <span>Not listed</span>;
  if (!item.productId) return <span>{item.label}</span>;
  return (
    <Link href={`/product/${item.productId}/`} className={LINK}>
      {item.label}
    </Link>
  );
}

export const metadata: Metadata = editorialPageMetadata({
  path: PATH,
  title: HEADLINE,
  description: DESCRIPTION,
});

export default function ProBadmintonPlayerGearGuide() {
  return (
    <main className="flex-1 py-16">
      <GuideStructuredData
        path={PATH}
        headline={HEADLINE}
        description={DESCRIPTION}
        breadcrumbLabel="Pro player gear"
      />
      <article className="layout-band max-w-3xl space-y-6">
        <p>
          <Link
            href="/guides/"
            className="text-sm text-[var(--color-accent)] hover:underline"
          >
            ← Guides
          </Link>
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--text)]">
          {HEADLINE}
        </h1>
        <GuideTocAnchor />
        <p className="text-[var(--color-muted)] leading-relaxed">
          Yonex lists the Astrox 77 Pro for both An Se Young and Chen Yu Fei.
          The strings differ. An&rsquo;s profile pairs the racket with BG80
          and Chen&rsquo;s with Exbolt 63.
        </p>

        <GuideH2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Rackets, strings, shoes and grips
        </GuideH2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Select a player&rsquo;s name to see the &ldquo;Athlete&rsquo;s
          Kit&rdquo; section on their Yonex profile. &ldquo;Not listed&rdquo;
          means that section did not name an item in that category when
          checked. Links on model names take you to our catalogue.
        </p>

        <div className="overflow-x-auto card">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <caption className="p-4 text-left text-[var(--text)] font-medium">
              Yonex athlete profiles, checked on{" "}
              <time dateTime="2026-12-17">17 December 2026</time>
            </caption>
            <thead className="border-b border-[color:var(--line-strong)] text-[var(--text)]">
              <tr>
                <th className="p-3">Player</th>
                <th className="p-3">Racket</th>
                <th className="p-3">String</th>
                <th className="p-3">Shoes</th>
                <th className="p-3">Grip</th>
              </tr>
            </thead>
            <tbody className="text-[var(--color-muted)]">
              {YONEX_PLAYERS.map((row) => (
                <tr
                  key={row.player}
                  className="border-b border-[color:var(--line)]"
                >
                  <th scope="row" className="p-3">
                    <a
                      href={row.sourceUrl}
                      className={`${LINK} font-medium`}
                      rel="noopener noreferrer"
                    >
                      {row.player}
                    </a>
                  </th>
                  <td className="p-3">
                    <GearCell item={row.racket} />
                  </td>
                  <td className="p-3">
                    <GearCell item={row.string} />
                  </td>
                  <td className="p-3">{row.shoes ?? "Not listed"}</td>
                  <td className="p-3">{row.grip ?? "Not listed"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <GuideH2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Can you tell which setup a player used in a match?
        </GuideH2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Kunlavut Vitidsarn&rsquo;s profile lists two shoe models. Which
          pair did he wear in a particular final? You would need a source
          from that match to tell. The same goes for racket colours. A
          product card can show several options without saying which one
          the player chose.
        </p>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Yonex lists the Astrox 100ZZ for Akane Yamaguchi, Viktor Axelsen
          and Shi Yu Qi. It names Exbolt 63 for Yamaguchi and BG80 for
          Axelsen, but gives no string for Shi. None of the ten profiles
          gives the player&rsquo;s string tension.
        </p>

        <GuideH2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          What should you check before trying a racket?
        </GuideH2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Take the Nanoflare 1000 Z listed for Carolina Marín. The{" "}
          <a href="https://www.yonex.com/products/nanoflare-1000-z" className={LINK}>
            Yonex product page
          </a>{" "}
          describes a head-light racket with an extra-stiff shaft. Those
          terms answer different questions. Balance tells you where the
          weight sits. Shaft stiffness tells you how readily the shaft bends.
          If you like the quick handling of your current head-light racket,
          check its flex too. The{" "}
          <Link href="/guides/racket-balance/" className={LINK}>
            racket balance guide
          </Link>{" "}
          explains how to compare the two specifications.
        </p>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Before borrowing a racket, ask which weight class it is and when
          it was last restrung. Try to match your usual string, tension and
          grip thickness. If the demo racket has a much thicker grip or
          different strings, write that down so you can try the same frame
          again with a more familiar setup.
        </p>

        <GuideH2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Three shots to try with both rackets
        </GuideH2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Ask a partner to feed you the same sequence twice. Play it first
          with your usual racket, then with the one you are considering.
          Switch back to your own racket at the end and see whether you
          still notice the difference.
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-[var(--color-muted)] leading-relaxed">
          <li>
            <strong>Rear-court clears.</strong> Aim for the back tramlines
            with your usual swing. How often do you reach them without
            having to swing harder?
          </li>
          <li>
            <strong>Flat drives.</strong> Alternate forehand and backhand.
            Check whether you can get the racket back in front of you before
            the next shuttle arrives.
          </li>
          <li>
            <strong>Blocks to the net.</strong> Have your partner hit down
            towards your body. Notice where the shuttle lands when you use
            a short block with a relaxed grip.
          </li>
        </ol>
        <p className="text-[var(--color-muted)] leading-relaxed">
          If you gain length on clears but keep getting caught late in
          drives, think back to your last few games. Which of those shots
          cost you more points? That is the one to repeat before you decide.
        </p>

        <GuideH2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Compare the models
        </GuideH2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <Link href="/compare-guides/astrox-99-pro-vs-astrox-100zz/" className={LINK}>
              Astrox 99 Pro vs Astrox 100ZZ
            </Link>
          </li>
          <li>
            <Link href="/compare-guides/astrox-77-pro-vs-88s-pro/" className={LINK}>
              Astrox 77 Pro vs Astrox 88S Pro
            </Link>
          </li>
          <li>
            <Link href="/compare-guides/nanoflare-1000z-vs-auraspeed-99/" className={LINK}>
              Nanoflare 1000 Z vs Auraspeed 99
            </Link>
          </li>
        </ul>
        <GuideCatalogCta
          slug="pro-badminton-player-gear"
          heading="Find a racket to try"
          body="Filter the catalogue by weight, balance and price, or use the finder to narrow down your options."
        />
      </article>
    </main>
  );
}
