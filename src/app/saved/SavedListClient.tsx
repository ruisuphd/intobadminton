"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import productsCatalog from "@/data/products.json";
import { trackEvent } from "@/components/Analytics";
import { ButtondownForm } from "@/components/ButtondownForm";
import { RelatedReadingShelf } from "@/components/RelatedReadingShelf";
import {
  ProductImageView,
  canShowProductImage,
} from "@/components/ProductImage";
import { SaveProductButton } from "@/components/SaveProductButton";
import { useProfile } from "@/context/ProfileContext";
import { buttondownAction } from "@/lib/buttondown";
import {
  clearNotifyMeIntent,
  getNotifyMeIntent,
  setNotifyMeIntent,
} from "@/lib/notify-me";
import { humanize } from "@/lib/text";
import { relatedReadingForPath } from "@/lib/related-content";
import { reviewPath } from "@/lib/review-pages";
import type { ProductRecord } from "@/lib/types/product";

const CATALOG = productsCatalog as ProductRecord[];
const CATALOG_BY_ID = new Map(CATALOG.map((p) => [p.id, p]));

/**
 * Renders the saved-shortlist, ordered newest-first as stored. Items whose
 * source product no longer exists in the catalog (renamed slugs, deleted
 * rows) are dropped silently rather than displaying a broken card.
 */
export function SavedListClient() {
  const { saved, clearSaved } = useProfile();

  const items = useMemo(
    () =>
      saved
        .map((entry) => ({
          entry,
          product: CATALOG_BY_ID.get(entry.id),
        }))
        .filter(
          (item): item is { entry: typeof saved[number]; product: ProductRecord } =>
            item.product != null
        ),
    [saved]
  );

  const related = relatedReadingForPath("/saved/");

  if (items.length === 0) {
    return (
      <main className="flex-1 py-16">
        <div className="layout-band max-w-3xl">
          <h1 className="text-display text-[var(--text)]">Your saved shelf</h1>
          <p className="mt-5 text-base leading-relaxed text-[var(--color-muted)]">
            You have not saved any equipment yet. Use the{" "}
            <span className="font-medium text-[var(--text)]">Save</span> button
            on a result card or review page to add it to a 30-day shortlist —
            stored only on this device, never sent anywhere.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/quiz/" className="btn-primary">
              Run the finder
            </Link>
            <Link href="/catalog/" className="btn-secondary">
              Browse full catalog
            </Link>
            <Link href="/best/" className="btn-secondary">
              Browse best-of guides
            </Link>
          </div>
          <RelatedReadingShelf items={related} />
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 py-16">
      <div className="layout-band max-w-4xl">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-display text-[var(--text)]">
              Your saved shelf
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
              {items.length}{" "}
              {items.length === 1 ? "item" : "items"} saved. Stored locally
              for 30 days. Re-save any item to refresh its expiry.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (confirm("Remove all saved items?")) clearSaved();
            }}
            className="text-sm text-[var(--color-muted)] underline hover:text-[var(--text)]"
          >
            Clear all
          </button>
        </header>

        <ol className="mt-10 space-y-5">
          {items.map(({ entry, product }) => {
            const showImage = canShowProductImage(product.image);
            return (
              <li key={product.id} className="card p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    {showImage && (
                      <ProductImageView
                        image={product.image}
                        size={80}
                        className="shrink-0"
                      />
                    )}
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-[var(--color-subtle)]">
                        {humanize(product.category)} · {product.brand}
                      </p>
                      <Link
                        href={reviewPath(product.id)}
                        className="mt-1 block text-lg font-semibold text-[var(--text)] hover:text-[var(--color-accent)]"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-1 text-xs text-[var(--color-subtle)]">
                        Saved{" "}
                        <time dateTime={entry.savedAt}>
                          {new Date(entry.savedAt).toLocaleDateString()}
                        </time>
                        {product.lastVerifiedAt && (
                          <>
                            {" · "}
                            Specs verified {product.lastVerifiedAt}
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <p className="text-sm font-semibold text-[var(--color-accent)]">
                      ~${product.priceUsd}
                    </p>
                    <SaveProductButton
                      id={product.id}
                      label={`${product.brand} ${product.name}`}
                      size="sm"
                    />
                  </div>
                </div>

                <NotifyMeRow productId={product.id} />
              </li>
            );
          })}
        </ol>

        <div className="mt-10 text-center">
          <Link href="/catalog/" className="btn-secondary">
            Browse more in catalog
          </Link>
        </div>

        <RelatedReadingShelf items={related} />
      </div>
    </main>
  );
}

function NotifyMeRow({ productId }: { productId: string }) {
  const action = buttondownAction();
  // Saved rows only mount after ProfileProvider has loaded this device's shelf.
  const [intent, setIntent] = useState(() => getNotifyMeIntent(productId));
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  return (
    <details
      open={!!intent}
      className="mt-5 rounded-xl bg-[color:var(--surface-muted)] p-4"
    >
      <summary className="cursor-pointer text-sm font-medium text-[var(--text)]">
        {action
          ? "Notify me when this is re-tested or drops in price"
          : "Save interest in product alerts"}
      </summary>
      <p className="mt-3 text-xs leading-relaxed text-[var(--color-muted)]">
        {action
          ? "Choose “Notify me” to send your address to Buttondown for alerts about this product only. This won’t sign you up for the newsletter."
          : "Email alerts are unavailable. You can save your address in this browser and sign up later. Nothing is sent automatically."}{" "}
        <Link href="/privacy/" className="underline">
          Privacy policy
        </Link>
      </p>
      {intent && (
        <div className="mt-3 text-xs text-[var(--color-muted)]">
          <p className="break-words">
            Saved in this browser: {intent.email}.
            {action &&
              " This copy stays here after you submit. Removing it won’t unsubscribe you."}
          </p>
          <button
            type="button"
            onClick={() => {
              if (!clearNotifyMeIntent(productId)) {
                setError("Could not remove the local copy.");
                return;
              }
              setIntent(null);
              setError(null);
              trackEvent("notify_me_clear", { product_id: productId });
            }}
            className="mt-2 text-[var(--color-accent)] underline"
          >
            Remove local copy
          </button>
        </div>
      )}
      {action ? (
        <ButtondownForm
          key={intent?.at}
          action={action}
          placement="saved-shelf"
          productId={productId}
          savedEmail={intent?.email}
        />
      ) : intent ? null : (
        <form
          className="mt-3 flex flex-wrap gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            const saved = setNotifyMeIntent(productId, email);
            if (!saved) {
              setError("Could not save your address in this browser.");
              return;
            }
            setIntent(saved);
            setEmail("");
            setError(null);
            trackEvent("notify_me_opt_in", { product_id: productId });
          }}
        >
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            aria-label={`Notify email for ${productId}`}
            className="h-10 flex-1 rounded-full border border-[color:var(--line-strong)] bg-white px-4 text-sm"
          />
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center rounded-full bg-[var(--color-accent)] px-5 text-sm font-medium text-white hover:bg-[var(--color-accent-hover)]"
          >
            Save interest
          </button>
        </form>
      )}
      {error && (
        <p className="mt-3 text-xs text-[var(--color-warning)]" role="alert">
          {error}
        </p>
      )}
    </details>
  );
}
