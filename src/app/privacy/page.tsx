import type { Metadata } from "next";
import Link from "next/link";
import { pageAlternates } from "@/lib/metadata";
import { companyInfo } from "@/lib/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "IntoBadminton Privacy Policy — what personal data we process, your rights, third-party vendors, international transfers, retention, and contact.",
  alternates: pageAlternates("/privacy/"),
};

export default function PrivacyPage() {
  return (
    <main className="flex-1 py-16">
      <article className="layout-band max-w-3xl space-y-6 text-[var(--color-muted)]">
        <h1 className="text-3xl font-semibold text-[var(--text)]">
          Privacy Policy
        </h1>
        <p>
          IntoBadminton is operated by {companyInfo.operatorLegalName}, a
          company registered in {companyInfo.registrationJurisdiction}. Privacy,
          support, product data, source-rights, and review-removal questions can
          be sent to{" "}
          <a
            href={`mailto:${companyInfo.privacyEmail}`}
            className="text-[var(--color-accent)] underline"
          >
            {companyInfo.privacyEmail}
          </a>
          . This policy is provided for transparency and is not legal advice.
        </p>
        <h2 className="text-xl font-semibold text-[var(--text)]">
          Data we process
        </h2>
        <p>
          The current static app stores quiz profiles, compare choices,
          shortlist history, consent choices, theme preferences, and review
          drafts in your browser’s <code>localStorage</code>. Optional GA4
          loads only after analytics consent. AdSense remains disabled unless a
          compliant operational mode is configured in addition to user consent.
        </p>
        <h2 className="text-xl font-semibold text-[var(--text)]">
          Purposes
        </h2>
        <p>
          We use local data to run the finder, compare products, remember
          preferences, and allow users to draft reviews. With consent, analytics
          helps improve the product and advertising supports the site.
        </p>
        <h2 className="text-xl font-semibold text-[var(--text)]">
          Email updates
        </h2>
        <p>
          When you choose “Sign up” or “Notify me”, your browser sends your
          email address, the type of page and your choice of updates to
          Buttondown, our email service. Buttondown stores these details so
          we can send the updates you requested. Product alerts include the
          product ID and do not sign you up for the guides and reviews
          newsletter. You can unsubscribe using the link in an email or
          contact us at the address above to request deletion.
        </p>
        <p>
          When product alerts are unavailable, “Save interest” stores your
          email address, product ID and the date and time in this browser’s{" "}
          <code>localStorage</code>. The address stays on this device unless
          you choose “Notify me” later. The local copy remains even after
          you submit the form or the item leaves your shelf. To delete it,
          choose “Remove local copy” on the saved item or clear this site’s
          browser data. This won’t cancel an existing subscription.
        </p>
        <h2 className="text-xl font-semibold text-[var(--text)]">
          Reviews and source data
        </h2>
        <p>
          We do not sell raw personal review submissions. User-submitted reviews
          require consent and moderation before any public display or
          recommendation use. Third-party forum/review evidence is governed by
          the source-rights policy; permission-gated sources are not bulk copied
          or trained on without rights.
        </p>
        <h2 className="text-xl font-semibold text-[var(--text)]">
          Your rights and choices
        </h2>
        <p>
          You can reopen cookie settings from the footer, reject non-essential
          tracking, export or delete local review drafts, and contact the
          company for privacy questions. Where GDPR/UK GDPR, PDPA, CCPA/CPRA, or
          similar laws apply, users may have rights to access, correct, delete,
          object, withdraw consent, or opt out of sale/share.
        </p>
        <h2 className="text-xl font-semibold text-[var(--text)]">
          Children and minors
        </h2>
        <p>
          IntoBadminton is not directed to children under 13. Users under 16
          should not submit reviews or personal information without parental or
          guardian consent.
        </p>
        <h2 className="text-xl font-semibold text-[var(--text)]">
          International transfers and vendors
        </h2>
        <p>
          Optional vendors include Google Analytics, Google AdSense and
          Buttondown, a US email service. When you submit an email signup
          form, Buttondown may also collect your IP address and browser
          details. See{" "}
          <a
            href="https://buttondown.com/legal/privacy"
            className="text-[var(--color-accent)] underline"
          >
            Buttondown’s privacy policy
          </a>{" "}
          for details about how it handles and retains personal data.
        </p>
        <h2 className="text-xl font-semibold text-[var(--text)]">
          Retention
        </h2>
        <p>
          Local browser data remains until you clear it, delete local review
          drafts, or reset browser storage. If a backend is added later, this
          policy must define server retention periods for profiles, reviews,
          moderation records, logs, and support requests.
        </p>
        <p className="text-sm">Last reviewed: 2026-12-17.</p>

        <section className="mt-16 rounded-2xl bg-[color:var(--color-accent-soft)] p-7 text-center">
          <h2 className="text-xl font-semibold text-[var(--text)]">
            Looking for equipment instead?
          </h2>
          <p className="mt-3 text-sm text-[var(--color-muted)]">
            Browse the full catalog with filters for brand, weight, balance, and
            price — or run the finder for a personalised shortlist.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link href="/catalog/" className="btn-primary">
              Browse full catalog
            </Link>
            <Link href="/quiz/" className="btn-secondary">
              Start the finder
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
