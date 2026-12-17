"use client";

import Link from "next/link";
import { ButtondownForm } from "@/components/ButtondownForm";
import { buttondownAction } from "@/lib/buttondown";

export function NewsletterSignup({
  placement,
  contentId,
}: {
  /** Page type, e.g. "review" or "guide". Sent as Buttondown metadata. */
  placement: "review" | "guide";
  contentId: string;
}) {
  const action = buttondownAction();
  if (process.env.NEXT_PUBLIC_NEWSLETTER_ENABLED !== "true" || !action) {
    return null;
  }

  const headingId = `newsletter-${contentId.replace(/[^a-z0-9-]/gi, "-")}`;

  return (
    <section
      aria-labelledby={headingId}
      className="mt-12 rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface-muted)] p-6"
    >
      <h2
        id={headingId}
        className="text-lg font-semibold text-[var(--text)]"
      >
        Get new guides and tested reviews by email
      </h2>
      <p className="mt-2 text-sm text-[var(--color-muted)]">
        We’ll email you occasionally about new guides and reviews.
        You can unsubscribe at any time.
      </p>
      <ButtondownForm
        action={action}
        placement={placement}
        contentId={contentId}
      />
      <p className="mt-3 text-xs text-[var(--color-muted)]">
        Your address is sent to Buttondown, the email service we use. See the{" "}
        <Link href="/privacy/" className="underline">
          privacy policy
        </Link>
        .
      </p>
    </section>
  );
}
