#!/usr/bin/env node
/**
 * Count inbound in-content links to indexable /review/ and /guides/ pages
 * from other indexable editorial pages (plus the /guides/ and /review/ hubs).
 *
 * Usage:
 *   node scripts/count-internal-editorial-links.mjs
 *   node scripts/count-internal-editorial-links.mjs --json
 *   node scripts/count-internal-editorial-links.mjs --focus
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(process.cwd(), "out");

/** Focus set from the internal-linking audit (plus guide-style explainers). */
export const FOCUS_TARGETS = [
  "/review/li-ning-thunder-100-gen-2-vs-gen-1/",
  "/review/used-racket-depreciation/",
  "/review/racket-balance-vs-swing-speed/",
  "/review/victor-drivex-12-vs-astrox-88d-pro/",
  "/guides/glossary/",
  "/guides/equipment-authenticity/",
  "/review/yonex-nanoflare-700-review/",
  "/review/yonex-nanoflare-1000z-review/",
  "/review/yonex-astrox-88d-pro-vs-88s-pro-2024/",
  "/review/yonex-aerus-z2-shoes-review/",
  "/review/yonex-comfort-z3-shoes-review/",
  "/review/yonex-arcsaber-7-pro-review/",
  "/review/badminton-rules-explained/",
  "/review/badminton-shuttlecock-guide/",
  "/review/how-the-bwf-world-tour-works/",
  "/review/badminton-string-selector/",
  "/review/how-to-choose-a-badminton-racket/",
  "/review/badminton-glossary-terms-every-player-should-know/",
  "/review/yonex-grip-sizes-explained/",
  "/review/how-to-read-badminton-reviews/",
  "/review/beginner-racket-mistakes/",
  "/review/badminton-shoe-fit-stability/",
  "/review/badminton-bag-loadout/",
  "/review/badminton-equipment-for-kids/",
];

function walkHtml(dir, files = []) {
  if (!existsSync(dir)) return files;
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, ent.name);
    if (ent.isDirectory()) walkHtml(p, files);
    else if (ent.name === "index.html") files.push(p);
  }
  return files;
}

function pagePathFromFile(file) {
  const rel = relative(ROOT, file).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  return `/${rel.replace(/index\.html$/, "")}`;
}

function normalizeHref(href) {
  if (!href.startsWith("/") || href.startsWith("//")) return null;
  let h = href.split("#")[0].split("?")[0];
  if (/\.[a-z0-9]+$/i.test(h)) return null;
  if (!h.endsWith("/")) h += "/";
  return h;
}

function isNoindexFile(file) {
  return /name="robots" content="[^"]*noindex/i.test(readFileSync(file, "utf8"));
}

function extractMain(html) {
  const mainMatch = html.match(
    /id="main-content"([\s\S]*?)(?:<\/div>\s*<footer|<\/body>)/i
  );
  return mainMatch ? mainMatch[1] : html;
}

function collectHrefs(htmlFragment) {
  const found = new Set();
  const re = /href="([^"#?]+)(?:[?#][^"]*)?"/gi;
  let m;
  while ((m = re.exec(htmlFragment))) {
    const n = normalizeHref(m[1]);
    if (n) found.add(n);
  }
  return found;
}

export function countInternalEditorialLinks(options = {}) {
  const focusOnly = Boolean(options.focusOnly);
  if (!existsSync(ROOT)) {
    throw new Error(`Missing build output at ${ROOT}. Run npm run build first.`);
  }

  const files = walkHtml(ROOT);
  const noindexPages = new Set(
    files.filter((f) => isNoindexFile(f)).map(pagePathFromFile)
  );

  const allTargets = [];
  for (const file of files) {
    const from = pagePathFromFile(file);
    if (!/^\/(review|guides)\//.test(from)) continue;
    if (from === "/review/" || from === "/guides/") continue;
    if (noindexPages.has(from)) continue;
    allTargets.push(from);
  }
  allTargets.sort();

  const targets = focusOnly
    ? FOCUS_TARGETS.filter((t) => allTargets.includes(t) || existsSync(join(ROOT, t.slice(1), "index.html")))
    : allTargets;

  const inbound = Object.fromEntries(targets.map((t) => [t, 0]));
  const inboundExcludingHubs = Object.fromEntries(targets.map((t) => [t, 0]));
  const sources = Object.fromEntries(targets.map((t) => [t, []]));
  let hubReviewLinks = 0;
  let authenticityOutgoing = [];

  for (const file of files) {
    const from = pagePathFromFile(file);
    if (noindexPages.has(from)) continue;
    const isEditorial =
      /^\/(review|guides)\//.test(from) &&
      from !== "/review/" &&
      from !== "/guides/";
    const isHub = from === "/guides/" || from === "/review/";
    if (!isEditorial && !isHub) continue;

    const found = collectHrefs(extractMain(readFileSync(file, "utf8")));

    if (from === "/guides/") {
      hubReviewLinks = [...found].filter(
        (h) => h.startsWith("/review/") && h !== "/review/"
      ).length;
    }

    if (from === "/guides/equipment-authenticity/") {
      authenticityOutgoing = [...found].filter(
        (h) =>
          /^\/(review|guides)\//.test(h) &&
          h !== from &&
          h !== "/guides/" &&
          h !== "/review/" &&
          !noindexPages.has(h)
      );
    }

    for (const t of targets) {
      if (from === t) continue;
      if (!found.has(t)) continue;
      inbound[t] += 1;
      if (!isHub) {
        inboundExcludingHubs[t] += 1;
        if (sources[t].length < 8) sources[t].push(from);
      }
    }
  }

  const zeroInbound = targets.filter((t) => inboundExcludingHubs[t] === 0);

  return {
    capturedAt: new Date().toISOString(),
    pageCount: files.length,
    targetCount: targets.length,
    hubReviewExplainerLinks: hubReviewLinks,
    equipmentAuthenticityOutgoingEditorial: authenticityOutgoing,
    zeroInboundCount: zeroInbound.length,
    zeroInbound,
    inbound,
    inboundExcludingHubs,
    sampleSources: sources,
  };
}

const isMain =
  process.argv[1] &&
  process.argv[1].replace(/\\/g, "/").endsWith("count-internal-editorial-links.mjs");

if (isMain) {
  const json = process.argv.includes("--json");
  const focusOnly = process.argv.includes("--focus");
  const result = countInternalEditorialLinks({ focusOnly });
  if (json) {
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  } else {
    console.log(
      `Targets: ${result.targetCount} · hub /review/ links: ${result.hubReviewExplainerLinks} · zero-inbound (excl hubs): ${result.zeroInboundCount}`
    );
    console.log(
      `equipment-authenticity outgoing editorial: ${result.equipmentAuthenticityOutgoingEditorial.length}`
    );
    const rows = Object.entries(result.inboundExcludingHubs).sort(
      (a, b) => a[1] - b[1] || a[0].localeCompare(b[0])
    );
    for (const [path, count] of rows) {
      if (!focusOnly && count > 0) continue;
      console.log(`${String(count).padStart(4)}  ${path}`);
    }
  }
}
