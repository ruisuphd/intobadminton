"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { FilterChipGroup } from "@/components/FilterChipGroup";
import { SearchAutocompleteList } from "@/components/SearchAutocompleteList";
import { brandOptionsFor } from "@/lib/product-filters";
import { reviewableProducts } from "@/lib/review-pages";
import { catalogHrefFromKeywordQuery } from "@/lib/catalog-url";
import {
  MIN_SUGGESTION_QUERY_LEN,
  searchSuggestions,
} from "@/lib/search-suggestions";
import {
  searchResultSummary,
  searchSite,
  type SearchEntryKind,
} from "@/lib/site-search";
import { countCatalogKeywordMatches } from "@/lib/site-search-catalog";

const KIND_LABEL: Record<SearchEntryKind, string> = {
  review: "Review",
  guide: "Guide",
  best: "Best of",
  tool: "Tool",
  brand: "Brand",
  compare: "Compare",
  product: "Product",
};

const KIND_FILTERS: { value: SearchEntryKind | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "product", label: "Products" },
  { value: "review", label: "Reviews" },
  { value: "guide", label: "Guides" },
  { value: "best", label: "Best of" },
  { value: "compare", label: "Compare" },
  { value: "tool", label: "Tools" },
  { value: "brand", label: "Brands" },
];

export function SiteSearch({ initialQuery = "" }: { initialQuery?: string }) {
  const router = useRouter();
  const listId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(initialQuery);
  const [kindFilter, setKindFilter] = useState<SearchEntryKind | "all">("all");
  const [brandFilter, setBrandFilter] = useState<string | null>(null);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const results = useMemo(
    () =>
      searchSite(
        query,
        20,
        kindFilter === "all" ? undefined : kindFilter
      ),
    [query, kindFilter]
  );

  const productBrandOptions = useMemo(() => {
    if (kindFilter !== "product") return [];
    return brandOptionsFor(reviewableProducts());
  }, [kindFilter]);

  const brandFilteredResults = useMemo(() => {
    if (!brandFilter || kindFilter !== "product") return results;
    return results.filter((e) => e.keywords.includes(brandFilter));
  }, [results, brandFilter, kindFilter]);

  const catalogMatchCount = useMemo(
    () => countCatalogKeywordMatches(query),
    [query]
  );

  const catalogHref = useMemo(
    () => catalogHrefFromKeywordQuery(query),
    [query]
  );

  const suggestions = useMemo(
    () => (suggestOpen ? searchSuggestions(query, 8) : []),
    [suggestOpen, query]
  );

  useEffect(() => {
    if (!suggestOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setSuggestOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [suggestOpen]);

  const pickSuggestion = (index: number) => {
    const row = suggestions[index];
    if (!row) return;
    setSuggestOpen(false);
    if (row.kind === "catalog") {
      router.push(row.href);
      return;
    }
    router.push(row.entry.href);
  };

  const onSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!suggestOpen || suggestions.length === 0) {
      if (e.key === "ArrowDown" && query.trim().length >= MIN_SUGGESTION_QUERY_LEN) {
        setSuggestOpen(true);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      pickSuggestion(activeIndex);
    } else if (e.key === "Escape") {
      setSuggestOpen(false);
      setActiveIndex(-1);
    }
  };

  return (
    <div className="space-y-6">
      <div ref={wrapRef} className="relative">
        <label className="block">
          <span className="sr-only">Search IntoBadminton</span>
          <input
            type="search"
            name="q"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSuggestOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => {
              if (query.trim().length >= MIN_SUGGESTION_QUERY_LEN) setSuggestOpen(true);
            }}
            onKeyDown={onSearchKeyDown}
            placeholder="Search reviews, guides, tools…"
            autoComplete="off"
            autoFocus={initialQuery.length === 0}
            role="combobox"
            aria-expanded={suggestOpen && suggestions.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            className="w-full rounded-2xl border border-[color:var(--line-strong)] bg-white px-5 py-4 text-base text-[var(--text)] placeholder:text-[var(--color-subtle)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/20"
          />
        </label>
        {suggestOpen && suggestions.length > 0 && (
          <SearchAutocompleteList
            listId={listId}
            suggestions={suggestions}
            activeIndex={activeIndex}
            onPick={() => setSuggestOpen(false)}
          />
        )}
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by content type">
        {KIND_FILTERS.map((chip) => (
          <button
            key={chip.value}
            type="button"
            onClick={() => {
              setKindFilter(chip.value);
              setBrandFilter(null);
            }}
            className={
              kindFilter === chip.value
                ? "chip chip-primary"
                : "chip chip-secondary"
            }
            aria-pressed={kindFilter === chip.value}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {kindFilter === "product" && productBrandOptions.length > 1 && (
        <FilterChipGroup
          label="Brand"
          chips={[
            { value: null, label: "All brands" },
            ...productBrandOptions.map((b) => ({ value: b, label: b })),
          ]}
          active={brandFilter}
          onChange={setBrandFilter}
        />
      )}

      {catalogMatchCount > 0 && query.trim().length > 0 && (
        <p className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface-muted)] px-4 py-3 text-sm text-[var(--color-muted)]">
          <Link
            href={catalogHref}
            className="font-medium text-[var(--color-accent)] underline underline-offset-2"
          >
            Browse {catalogMatchCount} product
            {catalogMatchCount === 1 ? "" : "s"} in the catalog
          </Link>{" "}
          matching &ldquo;{query.trim()}&rdquo; — spec filters and fit sort apply
          there.
        </p>
      )}

      {query.trim().length === 0 ? (
        <p className="text-sm text-[var(--color-muted)]">
          Try &ldquo;astrox&rdquo;, &ldquo;wide feet shoes&rdquo;,
          &ldquo;string tension&rdquo;,{" "}
          <Link href="/search/?q=3x15" className="text-[var(--color-accent)] underline">
            3x15
          </Link>
          ,{" "}
          <Link
            href="/search/?q=score%20checker"
            className="text-[var(--color-accent)] underline"
          >
            score checker
          </Link>
          , or{" "}
          <Link
            href="/search/?q=line%20call"
            className="text-[var(--color-accent)] underline"
          >
            line call
          </Link>
          .
        </p>
      ) : brandFilteredResults.length === 0 ? (
        <p className="text-sm text-[var(--color-muted)]">
          No editorial matches for &ldquo;{query.trim()}&rdquo;.
          {catalogMatchCount > 0 ? (
            <>
              {" "}
              <Link href={catalogHref} className="text-[var(--color-accent)] underline">
                Browse {catalogMatchCount} matching product
                {catalogMatchCount === 1 ? "" : "s"} in the catalog
              </Link>
              , or try the{" "}
            </>
          ) : (
            <> Browse the </>
          )}
          <Link href="/review/" className="text-[var(--color-accent)] underline">
            reviews hub
          </Link>{" "}
          or run the{" "}
          <Link href="/quiz/" className="text-[var(--color-accent)] underline">
            finder
          </Link>
          .
        </p>
      ) : (
        <ul className="divide-y divide-[color:var(--line)] rounded-2xl border border-[color:var(--line)] bg-white">
          {brandFilteredResults.map((entry) => (
            <li key={`${entry.kind}:${entry.href}`}>
              <Link
                href={entry.href}
                className="block px-5 py-4 transition-colors hover:bg-[color:var(--surface-muted)]"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip chip-secondary text-[10px]">
                    {KIND_LABEL[entry.kind]}
                  </span>
                  <span className="text-base font-medium text-[var(--text)]">
                    {entry.title}
                  </span>
                </div>
                {entry.summary && (
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)] line-clamp-2">
                    {searchResultSummary(entry, query)}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
