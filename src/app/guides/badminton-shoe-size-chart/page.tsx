import Link from "next/link";
import type { Metadata } from "next";
import { editorialPageMetadata } from "@/lib/metadata";
import { GuideCatalogCta } from "@/components/GuideCatalogCta";
import { GuideStructuredData } from "@/components/GuideStructuredData";
import { GuideTocAnchor } from "@/components/GuideTocAnchor";
import { GuideH2 } from "@/components/GuideH2";

const PATH = "/guides/badminton-shoe-size-chart/";
const HEADLINE = "Badminton shoe size chart: Yonex and Victor";
const DESCRIPTION =
  "Convert Yonex shoe sizes between Japan, the US, the UK and the EU. Learn how to read Victor width codes and check the fit of badminton shoes.";

const LINK = "text-[var(--color-accent)] underline";

/** Size labels from the Yonex USA chart, checked 2026-12-17. */
const YONEX_MEN_US = [
  "4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5",
  "9", "9.5", "10", "10.5", "11", "11.5", "12", "13", "14",
];
const YONEX_JAPAN = [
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
/** Women's US sizes cover the first 12 Japanese sizes. */
const YONEX_WOMEN_US = [
  "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11",
];

const YONEX_CHART_URL =
  "https://cdn.shopify.com/s/files/1/0710/8457/2893/files/DTC_SizeChart_Shoes.pdf";
const YONEX_CHART_PAGE_URL =
  "https://us.yonex.com/products/power-cushion-65-z4-mens";
const VICTOR_FIT_URL =
  "https://ca.victorsport.com/blog/article/threetipsforchoosingtherightbadmintonshoes-4";
const VICTOR_SHOE_LAST_URL =
  "https://ca.victorsport.com/blog/article/aguidetoshoelast-5";
const VICTOR_A970_AU_URL =
  "https://shop.au.victorsport.com/products/a970nitrolite-cps-i";
const VICTOR_A970_CA_URL =
  "https://ca.victorsport.com/product/victor-capsule-collection-badminton-shoes-a970nitrolite-cps-i";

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
            name: "Check which size the shop uses",
            text: "For Yonex, find the size on a pair that fits and read across to the shop's sizing system. The Japan column lists shoe sizes. The chart does not say how to convert a foot measurement into a size.",
          },
          {
            name: "Check the shape and width",
            text: "For Victor, check the model's last and width code. For example, V-Shape 2.5 means a V-shaped last with a standard width.",
          },
          {
            name: "Try the shoe on with your playing socks",
            text: "Try both shoes on. Check for space in front of your toes, pressure across your forefoot and movement at the heel.",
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
          If your Yonex shoes say US 9, check whether that means men&rsquo;s
          or women&rsquo;s before you order the same size online. In the
          Yonex chart, a men&rsquo;s US 9 is EU 42 and a women&rsquo;s US 9
          is EU 40. If you are switching to Victor, check the shape and width
          of the model as well as the size.
        </p>

        <GuideH2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Measure your foot first
        </GuideH2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Wear your playing socks and stand on a sheet of paper. Ask someone
          to mark the back of your heel and the tip of your longest toe while
          you keep your weight on that foot. Measure the distance between the
          marks in centimetres. Repeat for the other foot and keep the longer
          measurement handy.
        </p>
        <p className="text-[var(--color-muted)] leading-relaxed">
          If a shop asks for foot length, give it that measurement. If it
          asks for a shoe size, check the label on a pair that fits you.
          When you have only a foot measurement, ask the shop which size to
          try in the exact model you want.
        </p>

        <GuideH2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Yonex shoe size chart
        </GuideH2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Find your current Yonex size in the table and read across to the
          column the shop uses. For example, UK 8.5 corresponds to Japan 27,
          US men&rsquo;s 9, US women&rsquo;s 10.5 and EU 42. The{" "}
          <a href={YONEX_CHART_URL} className={LINK} rel="noopener noreferrer">
            Yonex USA chart
          </a>{" "}
          lists Japanese shoe sizes. It gives no instructions for choosing
          a size from foot length, so a measurement of 27 cm alone cannot
          tell you whether Japan 27 will fit.
        </p>

        <div className="overflow-x-auto card">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <caption className="p-4 text-left text-[var(--text)] font-medium">
              Yonex USA shoe size conversions for men and women
            </caption>
            <thead className="border-b border-[color:var(--line-strong)] text-[var(--text)]">
              <tr>
                <th className="p-3">Japan</th>
                <th className="p-3">US men</th>
                <th className="p-3">US women</th>
                <th className="p-3">UK</th>
                <th className="p-3">EU</th>
              </tr>
            </thead>
            <tbody className="text-[var(--color-muted)]">
              {YONEX_JAPAN.map((size, i) => (
                <tr
                  key={size}
                  className="border-b border-[color:var(--line)]"
                >
                  <td className="p-3 font-medium text-[var(--text)]">{size}</td>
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

        <GuideH2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          How to read Victor shoe width codes
        </GuideH2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          A last is the mould that gives a shoe its shape. Victor&rsquo;s{" "}
          <a href={VICTOR_SHOE_LAST_URL} className={LINK} rel="noopener noreferrer">
            guide to shoe lasts
          </a>{" "}
          describes U-shaped and V-shaped lasts. If you like a snug fit,
          try the V shape first. If you need more room, try the U shape.
          Look for a number alongside the letter. That is the width code.
        </p>

        <div className="overflow-x-auto card">
          <table className="w-full text-left text-sm">
            <caption className="p-4 text-left text-[var(--text)] font-medium">
              Width codes from Victor&rsquo;s{" "}
              <a href={VICTOR_FIT_URL} className={LINK} rel="noopener noreferrer">
                footwear guide
              </a>
            </caption>
            <thead className="border-b border-[color:var(--line-strong)] text-[var(--text)]">
              <tr>
                <th className="p-3">Code</th>
                <th className="p-3">Victor width</th>
              </tr>
            </thead>
            <tbody className="text-[var(--color-muted)]">
              <tr className="border-b border-[color:var(--line)]">
                <td className="p-3 font-medium text-[var(--text)]">2.0</td>
                <td className="p-3">Slim</td>
              </tr>
              <tr className="border-b border-[color:var(--line)]">
                <td className="p-3 font-medium text-[var(--text)]">2.5</td>
                <td className="p-3">Standard</td>
              </tr>
              <tr className="border-b border-[color:var(--line)]">
                <td className="p-3 font-medium text-[var(--text)]">3.0</td>
                <td className="p-3">Wide</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-[var(--text)]">3.5</td>
                <td className="p-3">Square Toe Wide</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Take the Victor A970 NitroLite CPS I. Both regional pages below
          describe it as V-Shape 2.5, which means a V-shaped last with a
          standard width. The size ranges differ:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-[var(--color-muted)] leading-relaxed">
          <li>
            <a href={VICTOR_A970_AU_URL} className={LINK} rel="noopener noreferrer">
              Victor Australia
            </a>{" "}
            lists EU 35 to 48 (220 to 315 mm).
          </li>
          <li>
            <a href={VICTOR_A970_CA_URL} className={LINK} rel="noopener noreferrer">
              Victor US and Canada
            </a>{" "}
            lists 230 to 300 mm.
          </li>
        </ul>
        <p className="text-[var(--color-muted)] leading-relaxed">
          For example, 305 mm falls within the Australian range but outside
          the North American one. Check the sizes on offer where you plan to
          buy. The endpoints of a range alone cannot tell you which EU size
          corresponds to 305 mm.
        </p>

        <GuideH2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          What to check when you try the shoes on
        </GuideH2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          Put on both shoes with your playing socks and lace them up. Stand
          and check the space in front of your longest toe. Walk a few steps
          and bend your forefoot. Does the upper press on your toes? Does
          your heel lift as you step forward?
        </p>
        <p className="text-[var(--color-muted)] leading-relaxed">
          If there is room in front of your toes but the sides pinch, try
          a wider fit at the same length. Compare it with the next size up
          and check whether your heel slips in the longer pair. The{" "}
          <Link href="/guides/wide-feet-badminton-shoes/" className={LINK}>
            wide feet guide
          </Link>{" "}
          covers other options. If you order online, check whether the shop
          accepts returns after an indoor fitting.
        </p>

        <GuideH2 className="pt-2 text-xl font-semibold text-[var(--text)]">
          Sources checked on 17 December 2026
        </GuideH2>
        <ul className="list-disc pl-6 space-y-2 text-[var(--color-muted)] leading-relaxed">
          <li>
            Yonex USA,{" "}
            <a href={YONEX_CHART_URL} className={LINK} rel="noopener noreferrer">
              Shoe Size Chart (PDF)
            </a>
            , linked from the{" "}
            <a href={YONEX_CHART_PAGE_URL} className={LINK} rel="noopener noreferrer">
              Power Cushion 65 Z4 men&rsquo;s page
            </a>
            .
          </li>
          <li>
            Victor US and Canada,{" "}
            <a href={VICTOR_FIT_URL} className={LINK} rel="noopener noreferrer">
              Three Tips for Choosing the Right Badminton Shoes
            </a>{" "}
            (Footwear Development Department, 2 October 2025).
          </li>
          <li>
            Victor US and Canada,{" "}
            <a href={VICTOR_SHOE_LAST_URL} className={LINK} rel="noopener noreferrer">
              A Guide to Shoe Last
            </a>{" "}
            (Footwear R&amp;D, 2 October 2025).
          </li>
          <li>
            Victor A970 NitroLite CPS I specifications for{" "}
            <a href={VICTOR_A970_AU_URL} className={LINK} rel="noopener noreferrer">
              Australia
            </a>{" "}
            and the{" "}
            <a href={VICTOR_A970_CA_URL} className={LINK} rel="noopener noreferrer">
              US and Canada
            </a>
            .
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

        <GuideCatalogCta
          slug="badminton-shoe-size-chart"
          heading="Compare badminton shoes"
          body="Browse shoes by brand and price, or use the finder to narrow down your options."
        />
      </article>
    </main>
  );
}
