"use client";

import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/components/Analytics";
import {
  NEWSLETTER_TAG,
  buttondownConfigured,
  subscribeViaButtondown,
} from "@/lib/buttondown";

type Status = "idle" | "loading" | "done" | "error";

/**
 * Opt-in email signup for new guides and founder-tested reviews.
 *
 * Renders nothing until `NEXT_PUBLIC_BUTTONDOWN_USERNAME` is set at build
 * time. The address goes straight to Buttondown; nothing is stored in the
 * browser or on our side.
 */
export function NewsletterSignup({
  placement,
  contentId,
}: {
  /** Page type, e.g. "review" or "guide". Sent as Buttondown metadata. */
  placement: "review" | "guide";
  contentId: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  if (!buttondownConfigured()) return null;

  const inputId = `newsletter-email-${contentId.replace(/[^a-z0-9-]/gi, "-")}`;

  return (
    <section
      aria-labelledby={`${inputId}-heading`}
      className="mt-12 rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface-muted)] p-6"
    >
      <h2
        id={`${inputId}-heading`}
        className="text-lg font-semibold text-[var(--text)]"
      >
        Get new guides and tested reviews by email
      </h2>
      <p className="mt-2 text-sm text-[var(--color-muted)]">
        An occasional email when a new guide or founder-tested review goes up.
        No other mailings, and every email has an unsubscribe link.
      </p>
      <form
        className="mt-4 flex flex-col gap-3 sm:flex-row"
        onSubmit={async (event) => {
          event.preventDefault();
          setStatus("loading");
          setMessage(null);
          const result = await subscribeViaButtondown({
            email,
            tag: NEWSLETTER_TAG,
            source: `intobadminton-${placement}`,
          });
          trackEvent("newsletter_submit", {
            placement,
            content_id: contentId,
            ok: result.ok,
          });
          if (result.ok) {
            setStatus("done");
            setEmail("");
            setMessage(
              "Thanks. Check your inbox: if a confirmation email arrives, open its link to finish signing up."
            );
            return;
          }
          setStatus("error");
          setMessage(result.message);
        }}
      >
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          name="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={status === "loading" || status === "done"}
          placeholder="you@example.com"
          className="h-11 flex-1 rounded-full border border-[color:var(--line-strong)] bg-white px-4 text-sm disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={status === "loading" || status === "done"}
          className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--color-accent)] px-5 text-sm font-medium text-white hover:bg-[var(--color-accent-hover)] disabled:opacity-60"
        >
          {status === "loading"
            ? "Sending…"
            : status === "done"
              ? "Signed up"
              : "Sign up"}
        </button>
      </form>
      <p className="mt-3 text-xs text-[var(--color-muted)]">
        Your address is sent to Buttondown, the email service we use. See the{" "}
        <Link href="/privacy/" className="underline">
          privacy policy
        </Link>
        .
      </p>
      {message ? (
        <p
          className={`mt-3 text-xs ${
            status === "error"
              ? "text-[var(--color-warning)]"
              : "text-[var(--color-muted)]"
          }`}
          role={status === "error" ? "alert" : "status"}
        >
          {message}
        </p>
      ) : null}
    </section>
  );
}
