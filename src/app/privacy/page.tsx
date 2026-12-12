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
          If you sign up for email updates on a guide or review, or ask to be
          notified about a product, your email address is sent to Buttondown,
          the email service we use, and is stored there, not in your browser
          or on our side. We use it only to send those updates. Every email
          has an unsubscribe link, and you can ask us to delete your address
          at any time using the contact address above.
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
          Optional vendors include Google Analytics, Google AdSense and Buttondown (email updates, only if you sign up). If a
          backend is enabled later, update this policy with hosting, database,
          transfer, retention, and subprocessors. For EEA/UK/Switzerland
          personalized ads, use a Google-certified CMP integrated with IAB TCF.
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
        <p className="text-sm">Last reviewed: 2026-12-12.</p>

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
