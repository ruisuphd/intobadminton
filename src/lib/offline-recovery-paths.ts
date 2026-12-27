import { homeFeaturedOfflineRecoveryLinks } from "@/lib/home-featured";
import {
  homePopularSearchEditorialOfflineRecoveryLinks,
  homePopularSearchReviewOfflineRecoveryLinks,
} from "@/lib/home-popular-searches";

/** CrUX-priority and Lighthouse commercial paths listed on `/offline/` recovery sidebar. */
const CORE_OFFLINE_RECOVERY_LINKS = [
  {
    href: "/quiz/",
    label: "Equipment finder",
    description: "Precached — run the five-step quiz offline.",
  },
  {
    href: "/catalog/",
    label: "Catalog",
    description: "Precached — browse rackets, shoes, and strings.",
  },
  {
    href: "/results/",
    label: "Finder results",
    description: "Precached — reopen your latest equipment shortlist.",
  },
  {
    href: "/search/",
    label: "Search",
    description: "Precached shell — results need a prior online visit.",
  },
  {
    href: "/saved/",
    label: "Saved shortlist",
    description: "Precached — your saved items stay on this device.",
  },
  {
    href: "/compare/",
    label: "Compare",
    description: "Precached — revisit saved product comparisons.",
  },
  {
    href: "/updates/",
    label: "Updates",
    description: "Precached — editorial freshness feed.",
  },
  {
    href: "/review/",
    label: "Reviews",
    description: "Precached index — open articles you visited before.",
  },
  {
    href: "/review/yonex-arcsaber-7-pro-review/",
    label: "Arcsaber 7 Pro review",
    description: "Precached — flagship first-person racket review.",
  },
  {
    href: "/product/yy-grpht-thrttl/",
    label: "Sample product page",
    description: "Precached — Yonex Grpht Thrttl specs and finder fit.",
  },
  {
    href: "/best/beginner-rackets/",
    label: "Best beginner rackets",
    description: "Precached — top buying guide for first rackets.",
  },
  {
    href: "/compare-guides/yonex-astrox-vs-nanoflare/",
    label: "Astrox vs Nanoflare",
    description: "Precached — flagship Yonex power vs speed comparison.",
  },
  {
    href: "/compare-guides/astrox-99-pro-vs-astrox-100zz/",
    label: "Astrox 99 Pro vs 100ZZ",
    description: "Precached — Yonex flagship attack racket head-to-head.",
  },
  {
    href: "/guides/string-tension/",
    label: "String tension guide",
    description: "Precached — how tension affects control and durability.",
  },
  {
    href: "/guides/racket-balance/",
    label: "Racket balance guide",
    description: "Precached — head balance, shaft flex, and swing speed.",
  },
  {
    href: "/guides/doubles-positioning-and-rackets/",
    label: "Doubles positioning guide",
    description: "Precached — front/rear court roles and racket choice.",
  },
  {
    href: "/guides/string-feel-vs-durability/",
    label: "String feel vs durability",
    description: "Precached — repulsion, control, and string lifespan trade-offs.",
  },
  {
    href: "/compare-guides/badminton-vs-tennis-shoes/",
    label: "Badminton vs tennis shoes",
    description: "Precached — why court shoes matter for indoor wood courts.",
  },
  {
    href: "/compare-guides/astrox-99-pro-vs-halbertec-9000-power/",
    label: "Astrox 99 Pro vs Halbertec 9000 Power",
    description: "Precached — Yonex vs Li-Ning singles attack flagship duel.",
  },
  {
    href: "/compare-guides/halbertec-9000-power-vs-axforce-100-gen-2/",
    label: "Halbertec 9000 Power vs AxForce 100 Gen 2",
    description: "Precached — Li-Ning attack flagship head-to-head.",
  },
  {
    href: "/compare-guides/bladex-800-speed-vs-nanoflare-1000z/",
    label: "Bladex 800 Speed vs Nanoflare 1000Z",
    description: "Precached — Li-Ning vs Yonex speed-frame flagship duel.",
  },
  {
    href: "/compare-guides/nanoflare-1000z-vs-auraspeed-99/",
    label: "Nanoflare 1000Z vs Auraspeed 99",
    description: "Precached — Yonex vs Victor speed-series flagship duel.",
  },
  {
    href: "/compare-guides/astrox-88d-pro-vs-axforce-90-new/",
    label: "Astrox 88D Pro vs AxForce 90 New",
    description: "Precached — doubles rear-court attack racket comparison.",
  },
  {
    href: "/compare-guides/astrox-77-pro-vs-88s-pro/",
    label: "Astrox 77 Pro vs Astrox 88S Pro",
    description: "Precached — even-balance Yonex singles alternatives head-to-head.",
  },
  {
    href: "/compare-guides/yonex-65z4-vs-eclipsion-z3/",
    label: "Yonex 65 Z4 vs Eclipsion Z3",
    description: "Precached — Yonex court-shoe flagship duel for indoor wood courts.",
  },
  {
    href: "/compare-guides/nanoflare-800-pro-vs-auraspeed-hs-plus/",
    label: "Nanoflare 800 Pro vs Auraspeed HS Plus",
    description: "Precached — pro-tier speed-frame Yonex vs Victor duel.",
  },
  {
    href: "/guides/shoes-footwork/",
    label: "Shoes and footwork guide",
    description: "Precached — shoe fit, stability, and court movement.",
  },
  {
    href: "/guides/doubles-roles/",
    label: "Doubles roles guide",
    description: "Precached — front/rear court roles and racket fit.",
  },
  {
    href: "/tools/skill-level-converter/",
    label: "Skill level converter",
    description: "Precached — BWF, US, UK, and China tier crosswalk.",
  },
  {
    href: "/tools/racket-balance-explainer/",
    label: "Racket balance explainer",
    description: "Precached — interactive head-heavy vs head-light slider.",
  },
  {
    href: "/tools/court-diagram/",
    label: "Court diagram",
    description: "Precached — singles vs doubles court dimensions.",
  },
  {
    href: "/tools/string-tension-calculator/",
    label: "String tension calculator",
    description: "Precached — recommended tension by level and arm comfort.",
  },
  {
    href: "/tools/scoring-checker/",
    label: "Score checker",
    description: "Precached — 3×21 and 3×15 game point, interval, and ends.",
  },
  {
    href: "/best/doubles-rackets/",
    label: "Best doubles rackets",
    description: "Precached — doubles buying guide for front and rear court.",
  },
  {
    href: "/best/defensive-rackets/",
    label: "Best defensive rackets",
    description: "Precached — defensive and counter-attack racket buying guide.",
  },
  {
    href: "/best/rackets-under-150/",
    label: "Rackets under $150",
    description: "Precached — mid-budget racket buying guide.",
  },
  {
    href: "/best/rackets-under-200/",
    label: "Rackets under $200",
    description: "Precached — upper-budget racket buying guide.",
  },
  {
    href: "/best/shoes/",
    label: "Best badminton shoes",
    description: "Precached — shoe picks by fit width and stability.",
  },
  {
    href: "/compare-guides/yonex-victor-li-ning/",
    label: "Yonex vs Victor vs Li-Ning",
    description: "Precached — flagship brand comparison for racket buyers.",
  },
  {
    href: "/guides/glossary/",
    label: "Equipment glossary",
    description: "Precached — 40+ badminton gear terms in plain English.",
  },
  {
    href: "/guides/equipment-authenticity/",
    label: "Authenticity guide",
    description: "Precached — counterfeit checks before you buy.",
  },
  {
    href: "/guides/wide-feet-badminton-shoes/",
    label: "Wide-feet shoe guide",
    description: "Precached — fit width and toe-box clearance for badminton shoes.",
  },
  {
    href: "/guides/season-refresh/",
    label: "Season refresh guide",
    description: "Precached — when to replace rackets, strings, and shoes.",
  },
  {
    href: "/tools/authenticity-checker/",
    label: "Authenticity checker",
    description: "Precached — step-by-step counterfeit racket checks.",
  },
  {
    href: "/brands/bonny/",
    label: "Bonny brand hub",
    description: "Precached — WuQue, MoJun, and Bonny catalogue decoded.",
  },
  {
    href: "/brands/kumpoo/",
    label: "Kumpoo brand hub",
    description: "Precached — Kumpoo catalogue decoded.",
  },
  {
    href: "/brands/kawasaki/",
    label: "Kawasaki brand hub",
    description: "Precached — Kawasaki catalogue decoded.",
  },
  {
    href: "/brands/anta/",
    label: "Anta brand hub",
    description: "Precached — Anta catalogue decoded.",
  },
  {
    href: "/guides/",
    label: "Guides",
    description: "Precached hub — open guides you visited before.",
  },
  {
    href: "/tools/",
    label: "Tools",
    description: "Precached calculators — tension, skill level, authenticity.",
  },
  {
    href: "/faq/",
    label: "FAQ",
    description: "Precached — common finder and methodology questions.",
  },
  {
    href: "/best/",
    label: "Best-of guides",
    description: "Precached — buying guides for rackets, shoes, and strings.",
  },
  {
    href: "/brands/",
    label: "Brands",
    description: "Precached — Yonex, Victor, Li-Ning, and more brand hubs.",
  },
  {
    href: "/compare-guides/",
    label: "Compare guides",
    description: "Precached hub — open comparisons you visited before.",
  },
  {
    href: "/about/",
    label: "About",
    description: "Precached — who runs IntoBadminton and how I score gear.",
  },
  {
    href: "/sources/",
    label: "Sources",
    description: "Precached — where product data and reviews come from.",
  },
  {
    href: "/source-policy/",
    label: "Source policy",
    description: "Precached — how I cite retailers and manufacturer data.",
  },
  {
    href: "/authors/",
    label: "Authors",
    description: "Precached — who writes the reviews.",
  },
  {
    href: "/authors/rui-su/",
    label: "Rui Su",
    description: "Precached — lead author profile and experience.",
  },
  {
    href: "/methodology/",
    label: "Methodology",
    description: "Precached — how fit scores and buying guides are built.",
  },
  {
    href: "/data/",
    label: "Claims registry",
    description: "Precached — tracked claims with freshness dates.",
  },
  {
    href: "/contact/",
    label: "Contact",
    description: "Precached — editorial and support contact details.",
  },
  {
    href: "/research/",
    label: "Research",
    description: "Precached — market research signals behind recommendations.",
  },
  {
    href: "/privacy/",
    label: "Privacy policy",
    description: "Precached — how we handle data and consent.",
  },
  {
    href: "/terms/",
    label: "Terms of service",
    description: "Precached — site terms and editorial integrity policy.",
  },
  {
    href: "/cookies/",
    label: "Cookie policy",
    description: "Precached — cookies, Consent Mode, and ad partners.",
  },
  {
    href: "/security/",
    label: "Security",
    description: "Precached — data handling and vulnerability reporting.",
  },
  {
    href: "/privacy-choices/",
    label: "Privacy choices",
    description: "Precached — consent and ad personalization controls.",
  },
] as const;

function dedupeOfflineRecoveryLinks<
  T extends { href: string; label: string; description: string },
>(links: T[]): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const link of links) {
    if (seen.has(link.href)) continue;
    seen.add(link.href);
    out.push(link);
  }
  return out;
}

export const OFFLINE_RECOVERY_LINKS = dedupeOfflineRecoveryLinks([
  ...CORE_OFFLINE_RECOVERY_LINKS,
  ...homeFeaturedOfflineRecoveryLinks(),
  ...homePopularSearchReviewOfflineRecoveryLinks(),
  ...homePopularSearchEditorialOfflineRecoveryLinks(),
]);

/** Paths from `docs/baselines/crux-template.csv` that must appear in offline recovery. */
export const CRUX_OFFLINE_RECOVERY_PATHS = [
  "/quiz/",
  "/catalog/",
  "/results/",
  "/compare/",
  "/saved/",
  "/best/",
  "/best/beginner-rackets/",
  "/best/doubles-rackets/",
  "/best/shoes/",
  "/best/grips/",
  "/best/bags/",
  "/best/strings/",
  "/best/shuttles/",
  "/best/all-round-rackets/",
  "/best/intermediate-rackets/",
  "/best/smash-heavy-rackets/",
  "/best/singles-rackets/",
  "/best/control-rackets/",
  "/best/defensive-rackets/",
  "/best/head-light-rackets/",
  "/best/rackets-for-shoulder-comfort/",
  "/best/wide-feet-badminton-shoes/",
  "/best/budget-badminton-shoes/",
  "/best/lightweight-rackets-5u/",
  "/best/head-heavy-rackets-under-150/",
  "/best/rackets-under-100/",
  "/best/rackets-under-150/",
  "/best/rackets-under-200/",
  "/review/",
  "/review/yonex-arcsaber-7-pro-review/",
  "/tools/string-tension-calculator/",
  "/compare-guides/",
  "/compare-guides/yonex-astrox-vs-nanoflare/",
  "/compare-guides/yonex-victor-li-ning/",
  "/guides/glossary/",
  "/guides/equipment-authenticity/",
  "/brands/bonny/",
  "/search/",
  "/product/yy-grpht-thrttl/",
  "/guides/string-tension/",
  "/brands/yonex/",
  "/brands/victor/",
  "/brands/li-ning/",
  "/tools/",
  "/guides/",
  "/brands/",
  "/methodology/",
  "/about/",
  "/sources/",
  "/data/",
  "/authors/rui-su/",
  "/source-policy/",
  "/faq/",
  "/authors/",
  "/contact/",
  "/brands/kumpoo/",
  "/brands/kawasaki/",
  "/brands/anta/",
  "/privacy/",
  "/terms/",
  "/cookies/",
  "/security/",
  "/research/",
  "/updates/",
  "/guides/badminton-shoes-vs-running-shoes/",
  "/guides/wide-feet-badminton-shoes/",
  "/guides/season-refresh/",
  "/tools/authenticity-checker/",
  "/compare-guides/astrox-99-pro-vs-astrox-100zz/",
  "/guides/racket-balance/",
  "/guides/doubles-positioning-and-rackets/",
  "/guides/string-feel-vs-durability/",
  "/compare-guides/badminton-vs-tennis-shoes/",
  "/guides/shoes-footwork/",
  "/guides/doubles-roles/",
  "/tools/skill-level-converter/",
  "/tools/racket-balance-explainer/",
  "/tools/court-diagram/",
  "/compare-guides/astrox-99-pro-vs-halbertec-9000-power/",
  "/compare-guides/halbertec-9000-power-vs-axforce-100-gen-2/",
  "/compare-guides/bladex-800-speed-vs-nanoflare-1000z/",
  "/compare-guides/nanoflare-1000z-vs-auraspeed-99/",
  "/compare-guides/astrox-88d-pro-vs-axforce-90-new/",
  "/compare-guides/astrox-77-pro-vs-88s-pro/",
  "/compare-guides/yonex-65z4-vs-eclipsion-z3/",
  "/compare-guides/nanoflare-800-pro-vs-auraspeed-hs-plus/",
] as const;

export const OFFLINE_RECOVERY_PATHS = OFFLINE_RECOVERY_LINKS.map(
  (link) => link.href
);
