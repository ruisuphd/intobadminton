export type RelatedReadingItem = {
  href: string;
  title: string;
  summary: string;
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
      href: "/best/shoes/",
      title: "Best badminton shoes (2026)",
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
      href: "/tools/court-diagram/",
      title: "Court dimensions diagram",
      summary: "Interactive BWF court measurements for singles vs doubles lines.",
    },
    {
      href: "/review/badminton-glossary-terms-every-player-should-know/",
      title: "Badminton glossary",
      summary: "Service court, tramlines, rally point, let, and other working terms.",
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
    {
      href: "/guides/equipment-authenticity/",
      title: "Equipment authenticity guide",
      summary: "Serial numbers, packaging tells, and safe buying channels.",
    },
    {
      href: "/review/used-racket-depreciation/",
      title: "Used racket depreciation",
      summary: "How age, condition, and model generation affect resale value.",
    },
    {
      href: "/review/how-to-choose-a-badminton-racket/",
      title: "How to choose a badminton racket",
      summary: "Balance, flex, and weight decisions before you buy a frame.",
    },
    {
      href: "/review/how-to-read-badminton-reviews/",
      title: "How to read badminton reviews",
      summary: "Separate measured specs from marketing language in racket write-ups.",
    },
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
  "/best/shoes/": "shoe-fit",
  "/best/wide-feet-badminton-shoes/": "shoe-fit",
  "/compare-guides/yonex-65z4-vs-eclipsion-z3/": "shoe-fit",
  "/compare-guides/badminton-vs-tennis-shoes/": "shoe-fit",

  "/guides/racket-balance/": "all-round-rackets",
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
  "/guides/racket-balance/": [
    {
      href: "/review/racket-balance-vs-swing-speed/",
      title: "Racket balance vs swing speed",
      summary: "How head weight and swing timing trade off in real rallies.",
    },
    {
      href: "/review/yonex-arcsaber-7-pro-review/",
      title: "Yonex Arcsaber 7 Pro review",
      summary: "Even-balance control frame that sits in the middle of the flex bands.",
    },
  ],
  "/guides/season-refresh/": [
    {
      href: "/review/used-racket-depreciation/",
      title: "Used racket depreciation",
      summary: "When a frame is still worth restringing versus replacing.",
    },
  ],
  "/guides/string-tension/": [
    {
      href: "/review/badminton-string-selector/",
      title: "Badminton string selector",
      summary: "Match gauge and tension window to your level and arm comfort.",
    },
  ],
  "/guides/shoes-footwork/": [
    {
      href: "/review/badminton-shoe-fit-stability/",
      title: "Shoe fit and stability",
      summary: "Width, heel lock, and lateral support checks before you buy.",
    },
  ],
  "/guides/doubles-roles/": [
    {
      href: "/review/victor-drivex-12-vs-astrox-88d-pro/",
      title: "DriveX 12 vs Astrox 88D Pro",
      summary: "Even-balance drive frame versus head-heavy doubles attacker.",
    },
    {
      href: "/review/li-ning-thunder-100-gen-2-vs-gen-1/",
      title: "Li-Ning Thunder 100 Gen 2 vs Gen 1",
      summary: "Attack-frame generation changes for rear-court doubles roles.",
    },
  ],
  "/compare-guides/yonex-astrox-vs-nanoflare/": [
    {
      href: "/review/yonex-nanoflare-1000z-review/",
      title: "Yonex Nanoflare 1000Z review",
      summary: "Flagship speed-frame notes for the Nanoflare side of the choice.",
    },
    {
      href: "/review/yonex-astrox-88d-pro-vs-88s-pro-2024/",
      title: "Astrox 88D Pro vs 88S Pro",
      summary: "Doubles attack versus steeper rear-court Astrox roles.",
    },
  ],
  "/compare-guides/yonex-victor-li-ning/": [
    {
      href: "/review/li-ning-thunder-100-gen-2-vs-gen-1/",
      title: "Li-Ning Thunder 100 Gen 2 vs Gen 1",
      summary: "What changed between generations on this Li-Ning attack frame.",
    },
    {
      href: "/review/victor-drivex-12-vs-astrox-88d-pro/",
      title: "DriveX 12 vs Astrox 88D Pro",
      summary: "Victor all-rounder against Yonex's doubles attack staple.",
    },
  ],
  "/best/shoes/": [
    {
      href: "/review/yonex-aerus-z2-shoes-review/",
      title: "Yonex Aerus Z2 review",
      summary: "Lightweight speed shoe notes for quick court movement.",
    },
    {
      href: "/review/yonex-comfort-z3-shoes-review/",
      title: "Yonex Comfort Z3 review",
      summary: "Cushion-first court shoe for longer sessions.",
    },
  ],
  "/best/all-round-rackets/": [
    {
      href: "/review/yonex-arcsaber-7-pro-review/",
      title: "Yonex Arcsaber 7 Pro review",
      summary: "Even-balance control frame for players who cover every zone.",
    },
    {
      href: "/review/how-to-choose-a-badminton-racket/",
      title: "How to choose a badminton racket",
      summary: "Balance, flex, and weight checklist before you shortlist.",
    },
  ],
  "/best/beginner-rackets/": [
    {
      href: "/review/beginner-racket-mistakes/",
      title: "Beginner racket mistakes",
      summary: "Common first-racket traps and what to buy instead.",
    },
  ],
  "/guides/equipment-authenticity/": [
    {
      href: "/review/used-racket-depreciation/",
      title: "Used racket depreciation",
      summary: "Second-hand pricing context before you trust a bargain listing.",
    },
  ],
};

/** Review-slug extras for pages that affinity shelves alone do not cover. */
const REVIEW_SLUG_RELATED_EXTRAS: Record<string, RelatedReadingItem[]> = {
  "yonex-nanoflare-700-review": [
    {
      href: "/review/yonex-nanoflare-1000z-review/",
      title: "Yonex Nanoflare 1000Z review",
      summary: "The higher Nanoflare flagship for comparison.",
    },
  ],
  "yonex-nanoflare-1000z-review": [
    {
      href: "/review/yonex-nanoflare-700-review/",
      title: "Yonex Nanoflare 700 review",
      summary: "The more accessible Nanoflare speed option.",
    },
  ],
  "yonex-aerus-z2-shoes-review": [
    {
      href: "/review/yonex-comfort-z3-shoes-review/",
      title: "Yonex Comfort Z3 review",
      summary: "Cushion-oriented alternative in the same Yonex shoe line-up.",
    },
  ],
  "yonex-comfort-z3-shoes-review": [
    {
      href: "/review/yonex-aerus-z2-shoes-review/",
      title: "Yonex Aerus Z2 review",
      summary: "Lighter speed-oriented alternative to Comfort Z3.",
    },
  ],
  "yonex-arcsaber-7-pro-review": [
    {
      href: "/review/how-to-choose-a-badminton-racket/",
      title: "How to choose a badminton racket",
      summary: "Where an even-balance Arcsaber sits in the buying decision.",
    },
  ],
  "yonex-astrox-88d-pro-vs-88s-pro-2024": [
    {
      href: "/review/victor-drivex-12-vs-astrox-88d-pro/",
      title: "DriveX 12 vs Astrox 88D Pro",
      summary: "Victor alternative when you are weighing the 88D Pro role.",
    },
  ],
  "li-ning-thunder-100-gen-2-vs-gen-1": [
    {
      href: "/review/how-to-choose-a-badminton-racket/",
      title: "How to choose a badminton racket",
      summary: "Buying checklist after you compare Thunder generations.",
    },
  ],
  "how-to-choose-a-badminton-racket": [
    {
      href: "/review/yonex-arcsaber-7-pro-review/",
      title: "Yonex Arcsaber 7 Pro review",
      summary: "Even-balance example when you want control over raw smash weight.",
    },
    {
      href: "/review/li-ning-thunder-100-gen-2-vs-gen-1/",
      title: "Li-Ning Thunder 100 Gen 2 vs Gen 1",
      summary: "Attack-frame generation comparison after you settle on a power bias.",
    },
  ],
  "victor-drivex-12-vs-astrox-88d-pro": [
    {
      href: "/review/yonex-astrox-88d-pro-vs-88s-pro-2024/",
      title: "Astrox 88D Pro vs 88S Pro",
      summary: "Stay inside the Astrox doubles pair if DriveX is not the fit.",
    },
  ],
  "used-racket-depreciation": [
    {
      href: "/guides/equipment-authenticity/",
      title: "Equipment authenticity guide",
      summary: "Verify a second-hand frame before you pay for age and wear.",
    },
  ],
  "racket-balance-vs-swing-speed": [
    {
      href: "/guides/racket-balance/",
      title: "Racket balance and flex",
      summary: "Balance-point bands and how they show up in stroke timing.",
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
