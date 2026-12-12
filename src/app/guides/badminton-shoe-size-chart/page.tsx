import Link from "next/link";
import type { Metadata } from "next";
import { editorialPageMetadata } from "@/lib/metadata";
import { GuideCatalogCta } from "@/components/GuideCatalogCta";
import { GuideStructuredData } from "@/components/GuideStructuredData";
import { GuideTocAnchor } from "@/components/GuideTocAnchor";

const PATH = "/guides/badminton-shoe-size-chart/";
const HEADLINE = "Badminton shoe size chart: Yonex and Victor";
const DESCRIPTION =
  "Yonex's official US, Japan (cm), UK and EU shoe size chart, Victor's last and width system, and how to measure your foot before you buy badminton shoes online.";

const LINK = "text-[var(--color-accent)] underline";

/** Source: Yonex USA "Shoe Size Chart" PDF, read 2026-12-12. */
const YONEX_MEN_US = [
  "4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5",
  "9", "9.5", "10", "10.5", "11", "11.5", "12", "13", "14",
];
const YONEX_JAPAN_CM = [
  "22", "22.5", "23", "23.5", "24", "24.5", "25", "25.5", "26", "26.5",
  "27", "27.5", "28", "28.5", "29", "29.5", "30", "31", "32",
];
const YONEX_UK = [
  "2.5", "3.5", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8",
  "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12.5", "13",
];
const YONEX_EU = [
  "35", "36", "37", "37.5", "38", "39", "39.5", "40", "40.5", "41",
  "42", "43", "44", "44.5", "45", "45.5", "46", "47", "48",
];
/** Women's US sizes cover the first 12 Japan sizes (22 to 27.5 cm). */
const YONEX_WOMEN_US = [
  "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11",
];

const YONEX_CHART_URL =
  "https://cdn.shopify.com/s/files/1/0710/8457/2893/files/DTC_SizeChart_Shoes.pdf";
const YONEX_CHART_PAGE_URL =
  "https://us.yonex.com/products/power-cushion-65-z4-mens";
const VICTOR_LAST_GUIDE_URL =
  "https://www.victorsport.com/blog/article/advanced-shoe-picking-tips-that-even-experienced-players-might-have-missed";
const VICTOR_SHOE_LAST_URL =
  "https://www.victorsport.com/blog/article/aguidetoshoelast";

export const metadata: Metadata = editorialPageMetadata({
  path: PATH,
  title: HEADLINE,
  description: DESCRIPTION,
});

export default function BadmintonShoeSizeChartGuide() {
  return (
    <main className="flex-1 py-16">
      <GuideStructuredData
        path={PATH}
        headline={HEADLINE}
        description={DESCRIPTION}
        breadcrumbLabel="Shoe size chart"
        howToSteps={[
          {
            name: "Measure your foot length in centimetres",
            text: "Stand on paper with your weight on the foot, mark the back of the heel and the tip of the longest toe, and measure the distance. Do both feet and use the longer one.",
          },
          {
            name: "Find that length in the brand's own chart",
            text: "Yonex lists a Japan size in centimetres beside its US, UK and EU sizes. Start from the centimetre row rather than from the size you wear in another brand.",
          },
          {
            name: "Check the last and width",
            text: "Victor labels each shoe with a last type (U, V or F shape) and a width number. Match those to your foot shape before you pick a length.",
          },
          {
            name: "Try the shoe on with your playing socks",
            text: "Charts give a starting point only. Both brands say fit varies by model, so try on in a shop or buy where returns are easy.",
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
          Badminton shoe size chart: Yonex and Victor
        </h1>
        <GuideTocAnchor />
        <p className="text-[var(--color-muted)] leading-relaxed">
          Badminton shoes are often bought online, and a size that fits in
          one brand can be wrong in another. This page puts the size
          information each brand publishes on its own website in one place,
          with a link to every source so you can check the original. It only
          includes figures the brands publish themselves; where a brand does
          not publish a chart, this page says so rather than filling the gap.
        </p>

        <h2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Measure your foot first
        </h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Measure in centimetres, late in the day, wearing the socks you play
          in. Stand with your weight on the foot, mark the back of the heel
          and the tip of the longest toe on a sheet of paper, and measure
          between the marks. Measure both feet and use the longer one. The
          centimetre figure is the most useful number you can take into a
          size chart, because it does not change between countries.
        </p>

        <h2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Yonex shoe size chart
        </h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Yonex USA links a shoe size chart from its product pages (for
          example the{" "}
          <a href={YONEX_CHART_PAGE_URL} className={LINK} rel="noopener noreferrer">
            Power Cushion 65 Z4 men&rsquo;s page
          </a>
          ). The table below copies the{" "}
          <a href={YONEX_CHART_URL} className={LINK} rel="noopener noreferrer">
            Yonex chart
          </a>{" "}
          as published, read on 12 December 2026. The Japan row is the foot
          length in centimetres.
        </p>

        <div className="overflow-x-auto card">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <caption className="p-4 text-left text-[var(--text)] font-medium">
              Yonex men&rsquo;s shoe sizes (source: Yonex USA size chart)
            </caption>
            <thead className="border-b border-[color:var(--line-strong)] text-[var(--text)]">
              <tr>
                <th className="p-3">Japan (cm)</th>
                <th className="p-3">US men</th>
                <th className="p-3">US women</th>
                <th className="p-3">UK</th>
                <th className="p-3">EU</th>
              </tr>
            </thead>
            <tbody className="text-[var(--color-muted)]">
              {YONEX_JAPAN_CM.map((cm, i) => (
                <tr
                  key={cm}
                  className="border-b border-[color:var(--line)]"
                >
                  <td className="p-3 font-medium text-[var(--text)]">{cm}</td>
                  <td className="p-3">{YONEX_MEN_US[i]}</td>
                  <td className="p-3">{YONEX_WOMEN_US[i] ?? "–"}</td>
                  <td className="p-3">{YONEX_UK[i]}</td>
                  <td className="p-3">{YONEX_EU[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[var(--color-muted)] leading-relaxed">
          Yonex publishes separate men&rsquo;s and women&rsquo;s charts that
          share the same Japan, UK and EU rows. The women&rsquo;s chart gives
          US women&rsquo;s sizes 5.5 to 11 only, so the larger rows show a
          dash. Note that the chart jumps from UK 2.5 to UK 3.5 between the
          first two rows; that is how Yonex prints it.
        </p>

        <h2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Victor: last shape and width matter as much as length
        </h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Victor&rsquo;s own site does not publish a single cross-country
          conversion table that this page could find. Its product pages list
          each model&rsquo;s range in EU sizes and millimetres instead (for
          example, the A970 NitroLite CPS I page lists EU 35 to 48 and 220 to
          315 mm). What Victor does publish is a last system: every shoe is
          built on a{" "}
          <a href={VICTOR_SHOE_LAST_URL} className={LINK} rel="noopener noreferrer">
            U shape or V shape last
          </a>
          , in narrow, standard or wide versions, plus a women&rsquo;s last
          marked F. Victor&rsquo;s{" "}
          <a href={VICTOR_LAST_GUIDE_URL} className={LINK} rel="noopener noreferrer">
            footwear team&rsquo;s guide
          </a>{" "}
          matches foot shapes to lasts like this:
        </p>

        <div className="overflow-x-auto card">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <caption className="p-4 text-left text-[var(--text)] font-medium">
              Victor last by foot shape (source: Victor footwear guide)
            </caption>
            <thead className="border-b border-[color:var(--line-strong)] text-[var(--text)]">
              <tr>
                <th className="p-3">Toe shape</th>
                <th className="p-3">Standard width</th>
                <th className="p-3">Wide</th>
              </tr>
            </thead>
            <tbody className="text-[var(--color-muted)]">
              <tr className="border-b border-[color:var(--line)]">
                <td className="p-3 font-medium text-[var(--text)]">
                  Square (toes of similar length)
                </td>
                <td className="p-3">U shape 2.5 or 3.0, by how it feels on</td>
                <td className="p-3">U shape 3.5</td>
              </tr>
              <tr className="border-b border-[color:var(--line)]">
                <td className="p-3 font-medium text-[var(--text)]">Round</td>
                <td className="p-3">U shape 2.5</td>
                <td className="p-3">U shape 3.0</td>
              </tr>
              <tr className="border-b border-[color:var(--line)]">
                <td className="p-3 font-medium text-[var(--text)]">
                  Pointed (longest toe stands out)
                </td>
                <td className="p-3">V shape 2.5</td>
                <td className="p-3">V shape 3.0</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-[var(--text)]">
                  Women&rsquo;s last
                </td>
                <td className="p-3">F shape 2.5</td>
                <td className="p-3">Not listed</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[var(--color-muted)] leading-relaxed">
          The same Victor guide gives a rough line for a wide foot: a
          women&rsquo;s sole wider than 9 to 9.5 cm (for shoe sizes 235 to
          260 mm) or a men&rsquo;s sole wider than 10 to 11 cm (for 270 to
          305 mm). It adds that the line should move for very small or very
          large feet, and recommends trying shoes on at a Victor stockist.
          You can find the last code on the label inside a Victor shoe.
        </p>

        <h2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Li-Ning
        </h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          This page could not find a shoe size chart on Li-Ning&rsquo;s own
          website, so it does not reproduce one. Charts on shop and
          distributor sites are not included here because they cannot be
          checked against a Li-Ning source. If you are buying Li-Ning shoes,
          use the chart on the page of the shop you buy from, compare it in
          centimetres with your measured foot, and check the shop&rsquo;s
          returns policy before you order.
        </p>

        <h2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Why the same EU size can fit differently
        </h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          A size label is a brand&rsquo;s own conversion, and brands do not
          all round the same way. Width is a separate question again, which
          is why Victor numbers its lasts and why Yonex sells some models in
          a wide version. If you are between sizes, or your forefoot feels
          tight, read the{" "}
          <Link href="/guides/wide-feet-badminton-shoes/" className={LINK}>
            wide feet guide
          </Link>{" "}
          before you size up: a longer shoe can fix a tight forefoot but
          leave your heel slipping.
        </p>

        <h2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Sources
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-[var(--color-muted)] leading-relaxed">
          <li>
            Yonex USA,{" "}
            <a href={YONEX_CHART_URL} className={LINK} rel="noopener noreferrer">
              Shoe Size Chart (PDF)
            </a>
            , linked from Yonex USA shoe product pages. Read 12 December 2026.
          </li>
          <li>
            Victor,{" "}
            <a href={VICTOR_LAST_GUIDE_URL} className={LINK} rel="noopener noreferrer">
              Advanced Shoe-Picking Tips That Even Experienced Players Might
              Have Missed
            </a>{" "}
            (Footwear Development Department, 19 December 2022). Read 12
            December 2026.
          </li>
          <li>
            Victor,{" "}
            <a href={VICTOR_SHOE_LAST_URL} className={LINK} rel="noopener noreferrer">
              A Guide to Shoe Last
            </a>{" "}
            (Footwear R&amp;D, 18 September 2025). Read 12 December 2026.
          </li>
          <li>
            Victor A970 NitroLite CPS I product page, victorsport.com, for
            the EU and millimetre size range. Read 12 December 2026.
          </li>
        </ul>

        <p className="text-[var(--color-muted)] leading-relaxed">
          Related reading:{" "}
          <Link href="/guides/shoes-footwork/" className={LINK}>
            shoes and footwork
          </Link>
          ,{" "}
          <Link href="/guides/badminton-shoes-vs-running-shoes/" className={LINK}>
            badminton shoes vs running shoes
          </Link>
          , and the{" "}
          <Link href="/best/shoes/" className={LINK}>
            best badminton shoes
          </Link>{" "}
          list.
        </p>

        <GuideCatalogCta slug="badminton-shoe-size-chart" />
      </article>
    </main>
  );
}
