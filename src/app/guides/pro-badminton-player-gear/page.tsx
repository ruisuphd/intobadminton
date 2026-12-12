import Link from "next/link";
import type { Metadata } from "next";
import { editorialPageMetadata } from "@/lib/metadata";
import { GuideCatalogCta } from "@/components/GuideCatalogCta";
import { GuideStructuredData } from "@/components/GuideStructuredData";
import { GuideTocAnchor } from "@/components/GuideTocAnchor";

const PATH = "/guides/pro-badminton-player-gear/";
const HEADLINE = "What rackets do pro badminton players use?";
const DESCRIPTION =
  "The rackets, strings and shoes that Yonex lists for An Se Young, Shi Yu Qi, Akane Yamaguchi and other top players, with links to each sponsor page and what it means for your own racket.";

const LINK = "text-[var(--color-accent)] underline";
const READ_ON = "12 December 2026";

type GearItem = { label: string; productId?: string };
type PlayerGear = {
  player: string;
  sourceUrl: string;
  racket?: GearItem;
  string?: GearItem;
  shoes?: GearItem;
  grip?: GearItem;
};

/**
 * Each row copies the "Equipment Used" list on the player's Yonex page,
 * read 2026-12-12. A product id is set only where the catalogue entry has
 * the same model name; generation-specific models are left unlinked.
 */
const YONEX_PLAYERS: PlayerGear[] = [
  {
    player: "An Se Young",
    sourceUrl: "https://www.yonex.com/athletes/an-se-young/",
    racket: { label: "Astrox 77 Pro", productId: "yy-astrox-77-pro" },
    string: { label: "BG80", productId: "yy-bg80" },
    shoes: { label: "Power Cushion Aerus Z Women" },
    grip: { label: "Super Grap" },
  },
  {
    player: "Shi Yu Qi",
    sourceUrl: "https://www.yonex.com/athletes/shi-yu-qi/",
    racket: { label: "Astrox 100ZZ", productId: "yy-astrox-100zz" },
    string: { label: "BG80 Power", productId: "yy-bg80-power" },
    grip: { label: "Towel grip" },
  },
  {
    player: "Akane Yamaguchi",
    sourceUrl: "https://www.yonex.com/athletes/akane-yamaguchi/",
    racket: { label: "Astrox 100ZZ (Kurenai)", productId: "yy-astrox-100zz" },
    string: { label: "Exbolt 63", productId: "yy-exbolt-63" },
    shoes: { label: "Power Cushion 65 Z Men" },
    grip: { label: "Super Grap" },
  },
  {
    player: "Chen Yu Fei",
    sourceUrl: "https://www.yonex.com/athletes/chen-yu-fei/",
    racket: { label: "Astrox 77 Pro", productId: "yy-astrox-77-pro" },
    string: { label: "Exbolt 63", productId: "yy-exbolt-63" },
    shoes: { label: "Power Cushion 65 Z Women" },
    grip: { label: "Super Grap" },
  },
  {
    player: "Kunlavut Vitidsarn",
    sourceUrl: "https://www.yonex.com/athletes/kunlavut-vitidsarn/",
    racket: { label: "Astrox 88 D Pro" },
    string: { label: "BG80", productId: "yy-bg80" },
    shoes: { label: "Subaxia GT Men", productId: "yy-subaxia-gt" },
    grip: { label: "Super Grap" },
  },
  {
    player: "Alex Lanier",
    sourceUrl: "https://www.yonex.com/athletes/alex-lanier/",
    racket: { label: "Astrox 99 Pro" },
    string: { label: "Aerobite", productId: "yy-aerobite" },
    shoes: { label: "Power Cushion 65 Z Men" },
    grip: { label: "Super Grap" },
  },
  {
    player: "Carolina Marin",
    sourceUrl: "https://www.yonex.com/athletes/carolina-marin/",
    racket: { label: "Nanoflare 1000 Z", productId: "yy-nanoflare-1000z" },
    string: { label: "Aerobite", productId: "yy-aerobite" },
  },
  {
    player: "Seo Seung Jae",
    sourceUrl: "https://www.yonex.com/athletes/seo_seung_jae/",
    racket: { label: "Nanoflare 700 Pro" },
    string: { label: "BG80", productId: "yy-bg80" },
    shoes: { label: "Power Cushion 65 Z Men" },
    grip: { label: "Super Grap" },
  },
  {
    player: "Aaron Chia",
    sourceUrl: "https://www.yonex.com/athletes/aaron-chia/",
    racket: { label: "Arcsaber 11 Pro", productId: "yy-arcsaber-11-pro" },
    string: { label: "Exbolt 65" },
    shoes: { label: "Power Cushion 65 Z Men" },
    grip: { label: "Super Grap" },
  },
];

const VICTOR_TK_RYUGA_URL =
  "https://www.victorsport.com/blog/article/unleash-fierce-attacks-with-tk-ryuga-family";
const VICTOR_ARS90K_URL =
  "https://shop.au.victorsport.com/pages/mastering-swift-and-dominant-attack-plays-with-auraspeed-90k-metallic";
const VICTOR_ATHLETES_URL =
  "https://www.victorsport.com/selection/category/victorathletes";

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
        howToSteps={[
          {
            name: "Find the player's sponsor page",
            text: "Brands such as Yonex list the racket, string and shoes each sponsored player uses. Start there rather than from fan lists.",
          },
          {
            name: "Remember the racket may be customised",
            text: "Yonex says its professional players may use a customised racket with different specifications to the model shown.",
          },
          {
            name: "Compare the specs with your own game",
            text: "Check balance, shaft stiffness and weight on the product page before you buy a pro's racket. A frame built for a world-class swing can feel heavy and late for a club player.",
          },
        ]}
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
          What rackets do pro badminton players use?
        </h1>
        <GuideTocAnchor />
        <p className="text-[var(--color-muted)] leading-relaxed">
          Lists of &ldquo;what the pros use&rdquo; are easy to find and hard
          to check. This page only uses the gear each player&rsquo;s sponsor
          lists on its own website, and links to that page for every row, so
          you can see the source and how recent it is. Everything below was
          read on {READ_ON}. Sponsors update these pages when players change
          frames, so check the linked page before you rely on a row.
        </p>

        <h2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          The model on the page may not be the racket in their hand
        </h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Yonex&rsquo;s own player pages carry this note: &ldquo;Yonex
          professional players may play with a customized racquet with
          different specifications to the model displayed.&rdquo; So treat
          the listed model as the frame a player is associated with, not a
          guarantee of the weight, balance or grip they actually play with.
          None of the sponsor pages below give string tension, so this page
          does not list it either.
        </p>

        <h2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Gear Yonex lists for its players
        </h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Each row copies the &ldquo;Equipment Used&rdquo; list on the
          player&rsquo;s own page on yonex.com, linked from their name.
          &ldquo;Not listed&rdquo; means the Yonex page does not name that
          item. Linked names go to the matching entry in this site&rsquo;s
          catalogue.
        </p>

        <div className="overflow-x-auto card">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <caption className="p-4 text-left text-[var(--text)] font-medium">
              Sponsor-listed gear (source: each player&rsquo;s Yonex page)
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
                  <td className="p-3">
                    <a
                      href={row.sourceUrl}
                      className={`${LINK} font-medium`}
                      rel="noopener noreferrer"
                    >
                      {row.player}
                    </a>
                  </td>
                  <td className="p-3">
                    <GearCell item={row.racket} />
                  </td>
                  <td className="p-3">
                    <GearCell item={row.string} />
                  </td>
                  <td className="p-3">
                    <GearCell item={row.shoes} />
                  </td>
                  <td className="p-3">
                    <GearCell item={row.grip} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[var(--color-muted)] leading-relaxed">
          Viktor Axelsen&rsquo;s Yonex page lists BG80 string only and names
          no racket, so he is left out of the table.
        </p>

        <h2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Victor players
        </h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Victor&rsquo;s{" "}
          <a href={VICTOR_ATHLETES_URL} className={LINK} rel="noopener noreferrer">
            athlete pages
          </a>{" "}
          give each player&rsquo;s events and best ranking but do not name
          their equipment. Two Victor articles do name rackets, both about
          past results rather than what the player uses today:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-[var(--color-muted)] leading-relaxed">
          <li>
            <strong>Lee Zii Jia:</strong> Victor writes that in 2021 he used
            the first-generation{" "}
            <Link href="/product/vic-thruster-ryuga/" className={LINK}>
              Thruster Ryuga
            </Link>{" "}
            when he won the All England Open (
            <a href={VICTOR_TK_RYUGA_URL} className={LINK} rel="noopener noreferrer">
              Victor, 18 December 2023
            </a>
            ).
          </li>
          <li>
            <strong>Anders Antonsen:</strong> Victor credits the Auraspeed
            90K Metallic with helping him win the Malaysia Open, Indonesia
            Masters and European Championships (
            <a href={VICTOR_ARS90K_URL} className={LINK} rel="noopener noreferrer">
              Victor Australia, undated
            </a>
            ).
          </li>
        </ul>

        <h2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Li-Ning players
        </h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          This page could not find a Li-Ning page that lists the equipment
          of its sponsored players, so no Li-Ning rows are included. Shop
          pages that name a &ldquo;player model&rdquo; are not used, because
          they are selling the racket and cannot be checked against Li-Ning
          itself.
        </p>

        <h2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Should you buy a pro&rsquo;s racket?
        </h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          A pro&rsquo;s racket is chosen for their swing speed, their role
          on court and hours of daily training. Before you buy one, compare
          its balance and shaft stiffness with how you play. The{" "}
          <Link href="/guides/racket-balance/" className={LINK}>
            racket balance guide
          </Link>{" "}
          explains what head-heavy, even and head-light frames do, and these
          comparisons cover several of the rackets above:{" "}
          <Link
            href="/compare-guides/astrox-99-pro-vs-astrox-100zz/"
            className={LINK}
          >
            Astrox 99 Pro vs Astrox 100ZZ
          </Link>
          ,{" "}
          <Link
            href="/compare-guides/astrox-77-pro-vs-88s-pro/"
            className={LINK}
          >
            Astrox 77 Pro vs 88S Pro
          </Link>{" "}
          and{" "}
          <Link
            href="/compare-guides/nanoflare-1000z-vs-auraspeed-99/"
            className={LINK}
          >
            Nanoflare 1000 Z vs Auraspeed 99
          </Link>
          . If you are not sure where to start, the{" "}
          <Link href="/quiz/" className={LINK}>
            equipment finder
          </Link>{" "}
          narrows the catalogue by level and style.
        </p>

        <h2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Sources
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-[var(--color-muted)] leading-relaxed">
          <li>
            Yonex athlete pages, linked from each player&rsquo;s name in the
            table above. Read {READ_ON}.
          </li>
          <li>
            Victor,{" "}
            <a href={VICTOR_TK_RYUGA_URL} className={LINK} rel="noopener noreferrer">
              Unleash Fierce Attacks with TK-RYUGA Family
            </a>{" "}
            (18 December 2023). Read {READ_ON}.
          </li>
          <li>
            Victor Australia,{" "}
            <a href={VICTOR_ARS90K_URL} className={LINK} rel="noopener noreferrer">
              Mastering Swift and Dominant Attack Plays with Auraspeed 90K
              Metallic
            </a>
            . Read {READ_ON}.
          </li>
          <li>
            Victor{" "}
            <a href={VICTOR_ATHLETES_URL} className={LINK} rel="noopener noreferrer">
              athlete directory
            </a>
            . Read {READ_ON}.
          </li>
        </ul>

        <GuideCatalogCta slug="pro-badminton-player-gear" />
      </article>
    </main>
  );
}
