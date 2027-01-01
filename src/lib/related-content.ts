export type RelatedReadingItem = {
  href: string;
  title: string;
  summary: string;
};

/**
 * Card text for `/review/` targets linked from the path and slug extras.
 * Title and summary are the article's own `title` and `dek`, copied verbatim:
 * this module ships in client bundles (/saved/, /results/), so it cannot
 * import the article corpus. `related-content.test.ts` fails if any entry
 * drifts from `blog-articles.json` or points at a noindexed article.
 */
export const REVIEW_CARD_TEXT = {
  "badminton-3x15-scoring-explained": {
    title: "3×15 scoring explained: what changes on 4 January 2027 and what doesn't",
    summary:
      "How BWF's standard game moves to 15 points on Monday 4 January 2027: two points from 14-all, a cap at 21, the interval at 8, and the 21-point option a domestic competition can still choose.",
  },
  "badminton-shoe-fit-stability": {
    title: "Badminton shoe fit: why width and stability beat brand loyalty",
    summary: "The best shoe locks the heel in a lunge without crushing the forefoot. Brand is a last shape, not a personality.",
  },
  "badminton-string-selector": {
    title: "Best badminton string: choose by the problem you are fixing",
    summary: "Strings change control, repulsion, comfort and cost per session more than most players expect. Here is how to pick one by the problem it solves.",
  },
  "beginner-racket-mistakes": {
    title: "Three beginner racket mistakes that make badminton harder",
    summary: "The frame that fights your timing will cost you more sessions than a cheaper Play-tier racket. Here is what I tell clubmates who are about to buy their first 'real' Yonex.",
  },
  "how-to-choose-a-badminton-racket": {
    title: "How to choose a badminton racket: a buyer's guide for beginners and intermediates",
    summary: "Five decisions that matter — weight class, balance, shaft flex, string tension, grip size — and three that do not. The honest guide that pro shops will not give you.",
  },
  "how-to-read-badminton-reviews": {
    title: "How to read badminton equipment reviews without copying someone else's fit",
    summary: "A review is useful only when you translate it through the reviewer's level, setup, and role — not through marketing adjectives.",
  },
  "li-ning-thunder-100-gen-2-vs-gen-1": {
    title: "Li-Ning AxForce 100 II vs AxForce 100 (Gen 1): the rebuild that earns the name",
    summary: "Two years on, Li-Ning rebuilds the AxForce 100 with new construction, broader sweet spot, and meaningfully cleaner hit feel. Here is how the generations actually compare.",
  },
  "racket-balance-vs-swing-speed": {
    title: "Racket balance vs swing speed: why the best smash racket may not fit you",
    summary: "Head weight helps a smash you can already time. Doubles defence is won by recovery. Pick the one that matches your role.",
  },
  "used-racket-depreciation": {
    title: "Used racket depreciation: how much value does badminton gear keep?",
    summary: "Resale depends on brand demand, authenticity, generation, region, condition, and leftover hype — not on what you paid at MAP.",
  },
  "victor-drivex-12-vs-astrox-88d-pro": {
    title: "Victor DriveX 12: a credible Astrox 88D Pro alternative for 2/3 the money",
    summary: "Nano-aerogel frame fill, WES 3.0 shaft, Power Ring Pro junction. The DriveX 12 fixes the DriveX 10's well-known shaft-rotation issue and pulls within striking distance of the Yonex flagship attack racket.",
  },
  "yonex-aerus-z2-shoes-review": {
    title: "Yonex Aerus Z2 — founder note after switching off it",
    summary: "I liked the lightness. I did not like what it did to my joints. This is why Comfort Z3 replaced it.",
  },
  "yonex-arcsaber-7-pro-review": {
    title: "Yonex Arcsaber 7 Pro — founder court note",
    summary: "Very good overall racket, but you need to bring the power. Excellent for control players. Not a smash crutch.",
  },
  "yonex-astrox-88d-pro-vs-88s-pro-2024": {
    title: "Yonex Astrox 88D Pro vs 88S Pro 2024: which 88 Pro fits your role",
    summary: "The 2024 third-generation 88 Pro twins share Namd Flex Force shafts but pull in opposite directions: 88D Pro for rear-court power, 88S Pro for front-court control. Here is how to pick.",
  },
  "yonex-comfort-z3-shoes-review": {
    title: "Yonex Power Cushion Comfort Z3: cushion-first match shoe",
    summary: "Comfort Z3 trades 130 g against the Aerus Z2 for landing protection that lasts a full evening. Weight, break-in, fit, and where it sits in the Z3 trio.",
  },
  "yonex-nanoflare-1000z-review": {
    title: "Yonex Nanoflare 1000 Z review: speed flagship with real control",
    summary: "Yonex finally put a Nanoflare speed flagship worth waiting for in the 1000 line.",
  },
  "yonex-nanoflare-700-review": {
    title: "Yonex Nanoflare 700 review: the frame that started the Nanoflare line",
    summary: "The Nanoflare 700 was the first racket in the Nanoflare line — still widely discussed from launch day, especially among women.",
  },
  "badminton-rules-explained": {
    title: "Badminton rules explained: a club player's guide to the BWF Laws",
    summary:
      "Court lines, rally scoring, the 1.15 m service-height rule, who serves and receives, faults, lets, and the misconceptions that still waste club points — tied back to the BWF Laws, including the move to 15-point games on 4 January 2027.",
  },
  "badminton-automated-line-call-system-explained": {
    title:
      "Automated line calls explained: what ALCS decides, and what club nights still call by hand",
    summary:
      "What BWF Section 4.1.9 says when an Automated Line Call System is on court: the system makes the in or out call, players cannot challenge it, and club courts without ALCS still use the ordinary line-call Laws.",
  },
} as const satisfies Record<string, { title: string; summary: string }>;

function reviewCard(slug: keyof typeof REVIEW_CARD_TEXT): RelatedReadingItem {
  return { href: `/review/${slug}/`, ...REVIEW_CARD_TEXT[slug] };
}

const EQUIPMENT_AUTHENTICITY_CARD: RelatedReadingItem = {
  href: "/guides/equipment-authenticity/",
  title: "Equipment authenticity guide",
  summary: "Serial numbers, packaging tells, and safe buying channels.",
};

/** Editorial clusters — manual links first; paths must exist in static export. */
const CLUSTER_ITEMS: Record<string, RelatedReadingItem[]> = {
  "shoe-fit": [
    {
      href: "/best/wide-feet-badminton-shoes/",
      title: "Best wide-feet badminton shoes",
      summary: "Six picks with wide or wide-available lasts ranked by stability and cushioning.",
    },
    {
      href: "/guides/wide-feet-badminton-shoes/",
      title: "Wide feet badminton shoes guide",
      summary: "How to size wide lasts, what to avoid, and when to size up instead.",
    },
    {
      href: "/guides/badminton-shoes-vs-running-shoes/",
      title: "Badminton shoes vs running shoes",
      summary: "Why lateral stability and court rubber matter more than running-shoe cushioning.",
    },
    {
      href: "/guides/badminton-shoe-size-chart/",
      title: "Badminton shoe size chart",
      summary: "Yonex's official size chart and Victor's last and width system.",
    },
    {
      href: "/best/shoes/",
      title: "Best badminton shoes (2027)",
      summary: "Full shoe shortlist by fit width, stability, and cushioning.",
    },
    {
      href: "/compare-guides/yonex-65z4-vs-eclipsion-z3/",
      title: "Yonex 65 Z4 vs Eclipsion Z3",
      summary: "Stability flagship vs speed shoe — who each last suits.",
    },
  ],
  "all-round-rackets": [
    {
      href: "/best/all-round-rackets/",
      title: "Best all-round badminton rackets",
      summary: "Even-balance frames that do not punish wrong role choices.",
    },
    {
      href: "/guides/racket-balance/",
      title: "Racket balance and swing weight",
      summary: "Head-heavy vs even vs head-light — how balance changes your game.",
    },
    {
      href: "/best/intermediate-rackets/",
      title: "Best intermediate rackets",
      summary: "Club-level frames between beginner Play tiers and pro flagships.",
    },
    {
      href: "/best/doubles-rackets/",
      title: "Best doubles rackets",
      summary: "Front-court speed and rear-court continuity picks.",
    },
    {
      href: "/compare-guides/yonex-astrox-vs-nanoflare/",
      title: "Yonex Astrox vs Nanoflare",
      summary: "Attack line vs speed line — the brand's two racket philosophies.",
    },
  ],
  "defensive-rackets": [
    {
      href: "/best/defensive-rackets/",
      title: "Best defensive badminton rackets",
      summary: "Frames for blocks, lifts, and flat drives in defensive doubles.",
    },
    {
      href: "/best/head-light-rackets/",
      title: "Best head-light rackets",
      summary: "Head-light geometry for net control and fast recovery.",
    },
    {
      href: "/guides/doubles-roles/",
      title: "Doubles roles and positioning",
      summary: "Side-by-side defence, rotation, and front-court coverage.",
    },
    {
      href: "/best/doubles-rackets/",
      title: "Best doubles rackets",
      summary: "Six frames ranked for mixed, men's, and women's doubles.",
    },
    {
      href: "/compare-guides/yonex-astrox-vs-nanoflare/",
      title: "Yonex Astrox vs Nanoflare",
      summary: "Attack line vs speed line — when to pick each family.",
    },
  ],
  doubles: [
    {
      href: "/guides/doubles-positioning-and-rackets/",
      title: "Doubles positioning and rackets",
      summary: "Front vs rear court roles and how racket balance maps to each.",
    },
    {
      href: "/guides/doubles-roles/",
      title: "Doubles roles and positioning",
      summary: "Rotation, coverage, and communication basics.",
    },
    {
      href: "/best/doubles-rackets/",
      title: "Best doubles rackets",
      summary: "Six frames ranked for mixed, men's, and women's doubles.",
    },
    {
      href: "/best/all-round-rackets/",
      title: "Best all-round rackets",
      summary: "Even-balance picks when you play every court position.",
    },
  ],
  rules: [
    {
      href: "/review/badminton-3x15-scoring-explained/",
      title: "3×15 scoring explained",
      summary: "What changes on 4 January 2027, and the 21-point option organisers can still agree.",
    },
    {
      href: "/tools/court-diagram/",
      title: "Court dimensions diagram",
      summary: "Interactive BWF court measurements for singles vs doubles lines.",
    },
    {
      href: "/tools/scoring-checker/",
      title: "Badminton score checker",
      summary: "Enter a score to see game point, the interval, and the third-game change of ends.",
    },
    {
      href: "/review/badminton-glossary-terms-every-player-should-know/",
      title: "Play and rules glossary",
      summary: "Strokes, court zones, rally point, let, and BWF event names.",
    },
    {
      href: "/guides/doubles-roles/",
      title: "Doubles court roles",
      summary: "How front and rear roles sit on the same court lines.",
    },
    {
      href: "/guides/doubles-positioning-and-rackets/",
      title: "Doubles positioning and rackets",
      summary: "Zone map after you know which lines count.",
    },
  ],
  strings: [
    {
      href: "/guides/string-feel-vs-durability/",
      title: "String feel vs durability",
      summary: "Gauge, repulsion, and how long strings last before you re-string.",
    },
    {
      href: "/guides/string-tension/",
      title: "String tension guide",
      summary: "How lbs changes feel, power, and control by skill level.",
    },
    {
      href: "/tools/string-tension-calculator/",
      title: "String tension calculator",
      summary: "Recommended starting tension from level and arm comfort.",
    },
    {
      href: "/best/strings/",
      title: "Best badminton strings",
      summary: "Strings ranked by feel, durability, and tension window.",
    },
  ],
  grips: [
    {
      href: "/best/grips/",
      title: "Best badminton overgrips",
      summary: "Overgrips ranked by tackiness, sweat handling, and replacement cycle.",
    },
    {
      href: "/review/yonex-grip-sizes-explained/",
      title: "Yonex grip sizes explained",
      summary: "G4, G5, G6 sizing and how overgrips change handle thickness.",
    },
    {
      href: "/review/li-ning-gp100-pro-overgrip-review/",
      title: "Li-Ning GP100 Pro overgrip review",
      summary: "Dry-feel value alternative to Yonex Super Grap.",
    },
    {
      href: "/catalog/?cat=grip",
      title: "Browse grips in catalog",
      summary: "Filter by brand, feel, and thickness.",
    },
  ],
  bags: [
    {
      href: "/best/bags/",
      title: "Best badminton bags",
      summary: "Tournament bags and commute backpacks ranked by capacity and compartments.",
    },
    {
      href: "/review/badminton-bag-loadout/",
      title: "Bag loadout checklist",
      summary: "What to carry for a normal club session — shoes, grips, shuttles, spare racket.",
    },
    {
      href: "/guides/season-refresh/",
      title: "Season refresh checklist",
      summary: "When to regrip, restring, and replace shoes before a new block of play.",
    },
    {
      href: "/catalog/?cat=bag",
      title: "Browse bags in catalog",
      summary: "Filter by capacity, carry style, and compartment layout.",
    },
  ],
  shuttles: [
    {
      href: "/review/badminton-shuttlecock-guide/",
      title: "Shuttlecock guide",
      summary: "Feather vs nylon, speed ratings, BWF testing, and picks by level.",
    },
    {
      href: "/best/shuttles/",
      title: "Best badminton shuttles",
      summary: "Feather and nylon picks ranked by flight and durability per tube.",
    },
    {
      href: "/review/yonex-aerosensa-50-shuttle-review/",
      title: "Yonex AS-50 shuttle review",
      summary: "Tournament feather reference — flight, cork, and tube consistency.",
    },
    {
      href: "/review/victor-carbonsonic-max-shuttle-review/",
      title: "Victor Carbonsonic MAX review",
      summary: "Synthetic shuttle that closes the gap with mid-tier naturals.",
    },
    {
      href: "/catalog/?cat=shuttle",
      title: "Browse shuttles in catalog",
      summary: "Filter by feather vs nylon, speed code, and brand.",
    },
  ],
  freshness: [
    {
      href: "/updates/",
      title: "Editorial updates",
      summary: "What changed recently — guides, best-of pages, and reviews.",
    },
    {
      href: "/data/",
      title: "Verified claims registry",
      summary: "Manufacturer specs with source URLs and last-checked dates.",
    },
    {
      href: "/methodology/",
      title: "Recommendation methodology",
      summary: "How fit scores, source labels, and verification gates work.",
    },
  ],
  authenticity: [
    {
      href: "/tools/authenticity-checker/",
      title: "Authenticity checker tool",
      summary: "Interactive five-step flow for spotting counterfeit gear.",
    },
    EQUIPMENT_AUTHENTICITY_CARD,
    reviewCard("used-racket-depreciation"),
    reviewCard("how-to-choose-a-badminton-racket"),
    reviewCard("how-to-read-badminton-reviews"),
  ],
  budget: [
    {
      href: "/best/rackets-under-100/",
      title: "Best rackets under $100",
      summary: "Hard budget cap with trade-offs named.",
    },
    {
      href: "/best/rackets-under-150/",
      title: "Rackets under $150",
      summary: "Club-budget catalogue discovery with comparison table.",
    },
    {
      href: "/best/beginner-rackets/",
      title: "Best beginner rackets",
      summary: "Forgiving starter frames by shaft flex and balance.",
    },
  ],
  compare: [
    {
      href: "/compare-guides/yonex-astrox-vs-nanoflare/",
      title: "Yonex Astrox vs Nanoflare",
      summary: "Attack vs speed — Yonex's two racket families compared.",
    },
    {
      href: "/compare-guides/yonex-victor-li-ning/",
      title: "Yonex vs Victor vs Li-Ning",
      summary: "Brand philosophy, price bands, and who each suits.",
    },
    {
      href: "/best/",
      title: "Best-of buying guides",
      summary: "All curated shortlists in one hub.",
    },
    {
      href: "/catalog/",
      title: "Equipment catalog",
      summary: "Filter the full catalogue by brand, weight, and balance.",
    },
  ],
  "guides-hub": [
    {
      href: "/guides/string-tension/",
      title: "String tension guide",
      summary: "How tension affects feel and flight — without the mysticism.",
    },
    {
      href: "/guides/racket-balance/",
      title: "Racket balance and flex",
      summary: "Head weight, shaft stiffness, and how they show up in play.",
    },
    {
      href: "/guides/equipment-authenticity/",
      title: "Spot fake rackets",
      summary: "Verify Yonex, Victor, and Li-Ning before you string or buy.",
    },
    {
      href: "/quiz/",
      title: "Equipment finder",
      summary: "Five-step quiz — rank rackets, shoes, and strings for your profile.",
    },
    {
      href: "/tools/string-tension-calculator/",
      title: "String tension calculator",
      summary: "Get a tension starting point for your level and frame.",
    },
  ],
  "reviews-hub": [
    {
      href: "/best/",
      title: "Best-of buying guides",
      summary: "Buying guides for rackets, shoes, and strings.",
    },
    {
      href: "/compare-guides/",
      title: "Head-to-head comparisons",
      summary: "Yonex vs Victor, Astrox vs Nanoflare, and more.",
    },
    {
      href: "/quiz/",
      title: "Equipment finder",
      summary: "Ranked shortlist from your level, style, and budget.",
    },
    {
      href: "/methodology/",
      title: "How I score equipment",
      summary: "Fit factors, source labels, and verification gates.",
    },
    {
      href: "/catalog/",
      title: "Equipment catalog",
      summary: "Filter every product by spec, weight, and price.",
    },
  ],
  discovery: [
    {
      href: "/compare/",
      title: "Compare products",
      summary: "Side-by-side spec tray for up to three saved catalogue items.",
    },
    {
      href: "/best/",
      title: "Best-of buying guides",
      summary: "Buying guides for rackets, shoes, and strings.",
    },
    {
      href: "/catalog/",
      title: "Equipment catalog",
      summary: "Filter every brand by spec, weight, balance, and price.",
    },
    {
      href: "/quiz/",
      title: "Equipment finder",
      summary: "Personalised shortlist from level, style, and budget.",
    },
    {
      href: "/compare-guides/yonex-astrox-vs-nanoflare/",
      title: "Yonex Astrox vs Nanoflare",
      summary: "Attack vs speed — Yonex's two racket families compared.",
    },
  ],
  brands: [
    {
      href: "/compare-guides/yonex-victor-li-ning/",
      title: "Yonex vs Victor vs Li-Ning",
      summary: "How the three flagships differ on price, feel, and tour visibility.",
    },
    {
      href: "/compare-guides/yonex-astrox-vs-nanoflare/",
      title: "Yonex Astrox vs Nanoflare",
      summary: "Attack vs speed within the Yonex catalogue.",
    },
    {
      href: "/best/all-round-rackets/",
      title: "Best all-round rackets",
      summary: "Even-balance frames across Yonex, Victor, and Li-Ning.",
    },
    {
      href: "/catalog/",
      title: "Equipment catalog",
      summary: "Filter every brand I cover by spec and price.",
    },
    {
      href: "/brands/",
      title: "All brands I cover",
      summary: "Tiering by global reach and catalogue depth.",
    },
  ],
};

const PATH_CLUSTER: Record<string, string> = {
  "/guides/wide-feet-badminton-shoes/": "shoe-fit",
  "/guides/badminton-shoes-vs-running-shoes/": "shoe-fit",
  "/guides/shoes-footwork/": "shoe-fit",
  "/guides/badminton-shoe-size-chart/": "shoe-fit",
  "/best/shoes/": "shoe-fit",
  "/best/wide-feet-badminton-shoes/": "shoe-fit",
  "/compare-guides/yonex-65z4-vs-eclipsion-z3/": "shoe-fit",
  "/compare-guides/badminton-vs-tennis-shoes/": "shoe-fit",

  "/guides/racket-balance/": "all-round-rackets",
  "/guides/pro-badminton-player-gear/": "all-round-rackets",
  "/best/all-round-rackets/": "all-round-rackets",
  "/best/intermediate-rackets/": "all-round-rackets",
  "/best/beginner-rackets/": "all-round-rackets",
  "/best/lightweight-rackets-5u/": "all-round-rackets",
  "/best/rackets-for-shoulder-comfort/": "all-round-rackets",

  "/guides/doubles-positioning-and-rackets/": "doubles",
  "/guides/doubles-roles/": "doubles",
  "/best/doubles-rackets/": "doubles",
  "/best/defensive-rackets/": "defensive-rackets",
  "/best/head-light-rackets/": "defensive-rackets",
  "/best/control-rackets/": "defensive-rackets",

  "/guides/string-tension/": "strings",
  "/guides/string-feel-vs-durability/": "strings",
  "/best/strings/": "strings",
  "/best/shuttles/": "shuttles",
  "/best/grips/": "grips",
  "/best/bags/": "bags",
  "/tools/string-tension-calculator/": "strings",

  "/data/": "freshness",
  "/updates/": "freshness",
  "/methodology/": "freshness",

  "/guides/equipment-authenticity/": "authenticity",
  "/tools/authenticity-checker/": "authenticity",

  "/best/rackets-under-100/": "budget",
  "/best/rackets-under-150/": "budget",
  "/best/head-heavy-rackets-under-150/": "budget",

  "/best/singles-rackets/": "all-round-rackets",

  "/best/budget-badminton-shoes/": "shoe-fit",

  "/guides/glossary/": "all-round-rackets",
  "/guides/season-refresh/": "freshness",

  "/best/smash-heavy-rackets/": "all-round-rackets",
  "/best/rackets-under-200/": "budget",

  "/best/": "compare",
  "/brands/": "brands",
  "/catalog/": "compare",
  "/compare-guides/": "compare",
  "/guides/": "guides-hub",
  "/search/": "discovery",
  "/saved/": "discovery",
  "/review/": "reviews-hub",
};

const QUIZ_CATEGORY_CLUSTER: Record<string, string> = {
  racket: "all-round-rackets",
  shoes: "shoe-fit",
  string: "strings",
  grip: "grips",
  bag: "bags",
  shuttle: "shuttles",
  accessory: "compare",
};

/**
 * Path-specific related cards prepended ahead of the cluster shelf.
 * Keeps topical inbound links to otherwise hard-to-reach editorials without
 * rewriting every guide page by hand.
 */
const PATH_RELATED_EXTRAS: Record<string, RelatedReadingItem[]> = {
  "/review/": [reviewCard("badminton-3x15-scoring-explained")],
  "/guides/": [reviewCard("badminton-3x15-scoring-explained")],
  "/guides/racket-balance/": [
    reviewCard("racket-balance-vs-swing-speed"),
    reviewCard("yonex-arcsaber-7-pro-review"),
  ],
  "/guides/season-refresh/": [reviewCard("used-racket-depreciation")],
  "/guides/string-tension/": [reviewCard("badminton-string-selector")],
  "/guides/shoes-footwork/": [reviewCard("badminton-shoe-fit-stability")],
  "/guides/doubles-roles/": [
    reviewCard("victor-drivex-12-vs-astrox-88d-pro"),
    reviewCard("li-ning-thunder-100-gen-2-vs-gen-1"),
  ],
  "/compare-guides/yonex-astrox-vs-nanoflare/": [
    reviewCard("yonex-nanoflare-1000z-review"),
    reviewCard("yonex-astrox-88d-pro-vs-88s-pro-2024"),
  ],
  "/compare-guides/yonex-victor-li-ning/": [
    reviewCard("li-ning-thunder-100-gen-2-vs-gen-1"),
    reviewCard("victor-drivex-12-vs-astrox-88d-pro"),
  ],
  "/best/shoes/": [
    reviewCard("yonex-aerus-z2-shoes-review"),
    reviewCard("yonex-comfort-z3-shoes-review"),
  ],
  "/best/all-round-rackets/": [
    reviewCard("yonex-arcsaber-7-pro-review"),
    reviewCard("how-to-choose-a-badminton-racket"),
  ],
  "/best/beginner-rackets/": [reviewCard("beginner-racket-mistakes")],
  "/guides/equipment-authenticity/": [reviewCard("used-racket-depreciation")],
  "/catalog/": [
    reviewCard("badminton-3x15-scoring-explained"),
    reviewCard("badminton-rules-explained"),
  ],
  "/search/": [
    reviewCard("badminton-3x15-scoring-explained"),
    reviewCard("badminton-rules-explained"),
  ],
  "/faq/": [
    reviewCard("badminton-3x15-scoring-explained"),
    reviewCard("badminton-rules-explained"),
    reviewCard("badminton-automated-line-call-system-explained"),
  ],
};

/** Review-slug extras for pages that affinity shelves alone do not cover. */
const REVIEW_SLUG_RELATED_EXTRAS: Record<string, RelatedReadingItem[]> = {
  "badminton-automated-line-call-system-explained": [
    reviewCard("badminton-rules-explained"),
    reviewCard("badminton-3x15-scoring-explained"),
    {
      href: "/tools/court-diagram/",
      title: "Court dimensions diagram",
      summary: "BWF singles and doubles lines, including the lines an in-or-out call uses.",
    },
  ],
  "badminton-3x15-scoring-explained": [
    {
      href: "/review/badminton-rules-explained/",
      title: "Badminton rules explained",
      summary: "Court lines, the 1.15 m service height, faults, and lets under the current Laws.",
    },
    reviewCard("badminton-automated-line-call-system-explained"),
    {
      href: "/review/how-the-bwf-world-tour-works/",
      title: "How the BWF World Tour works",
      summary: "Tiers, rankings, and the 2027-2028 calendar that uses 3×15.",
    },
    {
      href: "/tools/scoring-checker/",
      title: "Badminton score checker",
      summary: "Enter a score to see game point, the interval, and the third-game change of ends.",
    },
  ],
  "yonex-nanoflare-700-review": [reviewCard("yonex-nanoflare-1000z-review")],
  "yonex-nanoflare-1000z-review": [reviewCard("yonex-nanoflare-700-review")],
  "yonex-aerus-z2-shoes-review": [reviewCard("yonex-comfort-z3-shoes-review")],
  "yonex-comfort-z3-shoes-review": [reviewCard("yonex-aerus-z2-shoes-review")],
  "yonex-arcsaber-7-pro-review": [reviewCard("how-to-choose-a-badminton-racket")],
  "yonex-astrox-88d-pro-vs-88s-pro-2024": [
    reviewCard("victor-drivex-12-vs-astrox-88d-pro"),
  ],
  "li-ning-thunder-100-gen-2-vs-gen-1": [
    reviewCard("how-to-choose-a-badminton-racket"),
  ],
  "how-to-choose-a-badminton-racket": [
    reviewCard("yonex-arcsaber-7-pro-review"),
    reviewCard("li-ning-thunder-100-gen-2-vs-gen-1"),
  ],
  "victor-drivex-12-vs-astrox-88d-pro": [
    reviewCard("yonex-astrox-88d-pro-vs-88s-pro-2024"),
  ],
  "used-racket-depreciation": [EQUIPMENT_AUTHENTICITY_CARD],
  "racket-balance-vs-swing-speed": [
    {
      href: "/guides/racket-balance/",
      title: "Racket balance and flex",
      summary: "Head weight, shaft stiffness, and how they show up in play.",
    },
  ],
};

function normalizePath(path: string): string {
  if (!path.startsWith("/")) return `/${path}`;
  return path.endsWith("/") ? path : `${path}/`;
}

function mergeRelatedItems(
  primary: RelatedReadingItem[],
  secondary: RelatedReadingItem[],
  excludeHref: string,
  limit: number
): RelatedReadingItem[] {
  const seen = new Set<string>();
  const merged: RelatedReadingItem[] = [];
  for (const item of [...primary, ...secondary]) {
    if (item.href === excludeHref || seen.has(item.href)) continue;
    seen.add(item.href);
    merged.push(item);
    if (merged.length >= limit) break;
  }
  return merged;
}

/**
 * Up to three related reading cards for guides, best-of, and compare-guide routes.
 * Excludes the current path. Falls back to the compare cluster for unmapped compare pages.
 */
export function relatedReadingForPath(
  path: string,
  limit = 3
): RelatedReadingItem[] {
  const normalized = normalizePath(path);
  let clusterKey = PATH_CLUSTER[normalized];

  if (!clusterKey && normalized.startsWith("/compare-guides/")) {
    clusterKey = "compare";
  }

  if (!clusterKey && normalized.startsWith("/brands/")) {
    clusterKey = "brands";
  }

  const extras = PATH_RELATED_EXTRAS[normalized] ?? [];
  const items = clusterKey ? (CLUSTER_ITEMS[clusterKey] ?? []) : [];
  if (extras.length === 0 && items.length === 0) return [];

  return mergeRelatedItems(extras, items, normalized, limit);
}

const REVIEW_CLUSTER_PATTERNS: { pattern: RegExp; cluster: string }[] = [
  { pattern: /\b(shoe|shoes|footwear|eclipsion|65z|aerus|bladesabre)\b/i, cluster: "shoe-fit" },
  {
    pattern:
      /\b(string|gauge|repulsion|lbs|tension|bg80|exbolt|hole-pattern|stringing)\b/i,
    cluster: "strings",
  },
  {
    pattern:
      /\b(shuttle|shuttlecock|feather|nylon|aerosensa|carbonsonic|speed-rating)\b/i,
    cluster: "shuttles",
  },
  { pattern: /\b(grip|overgrip|grip-size|super-grap|towel-grip)\b/i, cluster: "grips" },
  {
    pattern: /\b(bag|loadout|backpack)\b/i,
    cluster: "bags",
  },
  {
    pattern:
      /\b(depreciation|resale|used-racket|season-refresh|methodology|how-to-read)\b/i,
    cluster: "freshness",
  },
  {
    pattern: /\b(rules-explained|laws-of-badminton|service-height|scoring)\b/i,
    cluster: "rules",
  },
  {
    pattern:
      /\b(beginner|kids|mistake|choose-a-badminton|buying-guide|glossary|balance-vs-swing)\b/i,
    cluster: "all-round-rackets",
  },
  {
    pattern: /\b(authentic|counterfeit|fake)\b/i,
    cluster: "authenticity",
  },
  {
    pattern:
      /\b(racket|astrox|nanoflare|arcsaber|halbertec|axforce|drivex|thruster|bladex|thunder|shaft-hardness|yuanshi)\b/i,
    cluster: "all-round-rackets",
  },
];

const PRODUCT_CATEGORY_CLUSTER: Record<string, string> = {
  racket: "all-round-rackets",
  string: "strings",
  shoes: "shoe-fit",
  bag: "bags",
  shuttle: "shuttles",
  grip: "grips",
};

/**
 * Decision-path shelf for `/review/[slug]/` articles — maps slug keywords to
 * the same editorial clusters used on guides and best-of pages.
 */
/**
 * Related reading for catalogue PDP routes — category maps to the same
 * editorial clusters used on guides and best-of pages.
 */
export function relatedReadingForProductCategory(
  category: string,
  productId: string,
  limit = 3
): RelatedReadingItem[] {
  const clusterKey = PRODUCT_CATEGORY_CLUSTER[category];
  if (!clusterKey) return [];

  const productPath = normalizePath(`/product/${productId}/`);
  const items = CLUSTER_ITEMS[clusterKey] ?? [];
  return items.filter((item) => item.href !== productPath).slice(0, limit);
}

/**
 * Decision-path shelf for post-quiz `/results/` — maps finder category to
 * the same editorial clusters used on guides and best-of pages.
 */
export function relatedReadingForQuizCategory(
  category: string | undefined,
  limit = 3
): RelatedReadingItem[] {
  const clusterKey =
    (category && QUIZ_CATEGORY_CLUSTER[category]) ?? "all-round-rackets";
  const items = CLUSTER_ITEMS[clusterKey] ?? [];
  return items.slice(0, limit);
}

export function relatedReadingForReviewSlug(
  slug: string,
  limit = 3
): RelatedReadingItem[] {
  const reviewPath = normalizePath(`/review/${slug}`);
  const extras = REVIEW_SLUG_RELATED_EXTRAS[slug] ?? [];

  for (const { pattern, cluster } of REVIEW_CLUSTER_PATTERNS) {
    if (!pattern.test(slug)) continue;
    const items = CLUSTER_ITEMS[cluster] ?? [];
    const merged = mergeRelatedItems(extras, items, reviewPath, limit);
    if (merged.length >= limit) return merged;
    const fallback = relatedReadingForPath(
      "/compare-guides/yonex-astrox-vs-nanoflare/",
      limit
    );
    return mergeRelatedItems(merged, fallback, reviewPath, limit);
  }

  const fallback = relatedReadingForPath(
    "/compare-guides/yonex-astrox-vs-nanoflare/",
    limit
  );
  return mergeRelatedItems(extras, fallback, reviewPath, limit);
}
