<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# IntoBadminton agent policy

Site: https://intobadminton.com — Next.js 16 static export (`output: "export"`), deployed to GitHub Pages by CI. Operator: Rui Su / Intonation Labs.

AdSense rejected the site for **low value content**, largely because of auto-translated, forum-derived review pages. Do not make that worse.

## Content policy

- Publish **original, sourced, accurate** content only.
- Do **not** add translated, forum-derived, scraped, or thin pages.
- Do **not** run `npm run blog:import`, `npm run blog:sync`, or any other forum-translation / private-`blogs/` ingestion pipeline. Those scripts still exist for historical operator use; agents must not use them. Imported court notes stay in the corpus but are held back from the index (see Content format).
- Follow sourcing and rights rules in [`docs/SOURCE_RIGHTS.md`](docs/SOURCE_RIGHTS.md). Short version: only use sources marked `approved` in `src/data/source-rights.json` for production data; treat `unknown` as blocked; Reddit / BadmintonCN / BadmintonCentral are citation or permission-gated, not bulk copy; do not store full third-party posts unless explicitly permitted; AI summaries need human review before publication.
- Never invent facts, specs, prices, or stats. Prefer manufacturer pages and verified catalogue fields; see [`docs/FACT_CHECK_AUDIT.md`](docs/FACT_CHECK_AUDIT.md).
- AdSense resubmit timing and inventory rules live in [`docs/ADSENSE_RESUBMIT.md`](docs/ADSENSE_RESUBMIT.md). Do not resubmit from an agent run.

## Content format (`src/data/blog-articles.json`)

Corpus is a JSON array. Type: `BlogArticle` in `src/lib/blog.ts`.

Required fields on every entry today:

| Field | Role |
| --- | --- |
| `slug` | URL segment under `/review/<slug>/` |
| `updatedAt` | ISO date string (`YYYY-MM-DD`). Used for sort order, Open Graph `publishedTime` / `modifiedTime`, and editorial “last reviewed” |
| `title` | Page title |
| `dek` | Meta / social description |
| `verdict` | Short editorial take |
| `sections` | Array of `{ heading, body, glossaryLinks? }` — body is markdown-ish plain text |
| `cta` | Closing call-to-action string |

Optional fields in the type / corpus: `relatedReviewProductId`, `comparison` (`caption` / `columns` / `rows`), `methodology`, `factChecks`. There is **no** `noindex` / `indexable` field on the JSON.

Indexable vs `noindex` is decided at request/build time by `src/lib/thin-content.ts` (wired from `src/app/review/[slug]/page.tsx`):

1. **Length gate** — body word count ≥ `REVIEW_INDEX_MIN_BODY_WORDS` (800).
2. **Originality gate** — slug is in `ORIGINAL_EDITORIAL_SLUGS` (source `null` in `scripts/blog-slug-source-map.json`) **or** maps to a catalogue product whose `editorNote` is founder-firsthand.
3. Extra denylists: `duplicateNoindexSlugs`, `consolidatedNoindexSlugs`.

Failing either gate (or landing on a denylist) → `robots: { index: false, follow: true }`, omitted from the sitemap, ads off. Padding translated copy to clear the word count does **not** make it original. Full noindex inventory: [`docs/NOINDEX_INVENTORY.md`](docs/NOINDEX_INVENTORY.md).

## Commands

Node **22** (matches CI `actions/setup-node` `node-version: "22"`; see `.nvmrc` and `package.json` `engines`).

```bash
npm ci                 # or npm install
npm run lint           # eslint + glossary link warn
npm run typecheck      # tsc --noEmit
npm test               # vitest run
npm run build          # next build → out/; postbuild runs redirects, feed, source-attribution check, SEO audit
npm run test:e2e       # playwright test (CI job e2e-quiz)
```

Useful validation / SEO scripts (subset; many more baselines exist in `package.json`):

| Script | What it does |
| --- | --- |
| `npm run blog:validate` | Structural / voice checks on the review corpus (CI runs this; does not import) |
| `npm run blog:check` | Source-map / `blogs/` drop hygiene (CI runs this) |
| `npm run lint:lighthouse` | LHCI against a local `serve` of `out/` |
| `npm run lint:lighthouse:baseline` | Regression vs `docs/baselines/lighthouse-scores.json` |
| `npm run lint:all-baselines` | Product-funnel + editorial + performance baseline packs |
| `npm run audit:catalog` / `audit:review-claims` | Catalogue / claim audits |

CI workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) jobs: `lint-and-build`, `lighthouse`, `e2e-quiz`. Pages deploy runs only on push to `main` after those pass (or via manual `workflow_dispatch` on `pages.yml`).

## Workflow rules for agents

- Open a **pull request** against `main`. Never push to `main`, never merge, never deploy, never touch secrets or repository settings.
- Keep CI green: `lint-and-build`, `lighthouse`, `e2e-quiz`.
- Avoid baseline-guard churn: do not rewrite `docs/baselines/*`, Lighthouse snapshots, or golden-query files just to make a failing guard pass. Fix the product or explain why a deliberate baseline update is required.
- Do not delete branches (including other agents’ branches).
- Do not touch PR #305’s branch (`fix/adsense-unpublish-translated`) unless Rui explicitly asks.
- Automation history for cron / translation runs: [`docs/AUTOMATION_RUNLOG.md`](docs/AUTOMATION_RUNLOG.md) — read for context; do not resume the translation pipeline from it.

## PR description expectations

Every PR description should state:

1. **What changed** — files / behaviour in plain language.
2. **Why** — the user-facing or policy reason.
3. **How verified** — commands run (`lint`, `test`, `build`, e2e as relevant). For visual UI changes, include screenshots.
4. **What Rui should check** when reviewing — concrete review focus, not a generic “LGTM?”.
