import { trackEvent } from "@/components/Analytics";
import { NEWSLETTER_TAG, notifyTagForProduct } from "@/lib/buttondown";

type Signup =
  | { placement: "guide" | "review"; contentId: string }
  | { placement: "saved-shelf"; productId: string; savedEmail?: string };

export function ButtondownForm(props: Signup & { action: string }) {
  const product = props.placement === "saved-shelf";
  const tag = product ? notifyTagForProduct(props.productId) : NEWSLETTER_TAG;

  // Let the browser follow Buttondown's validation or CAPTCHA page.
  function trackSubmit() {
    if (props.placement === "saved-shelf") {
      trackEvent(props.savedEmail ? "notify_me_migrate" : "notify_me_submit", {
        product_id: props.productId,
      });
    } else {
      trackEvent("newsletter_submit", {
        placement: props.placement,
        content_id: props.contentId,
      });
    }
  }

  return (
    <form
      action={props.action}
      method="post"
      onSubmit={trackSubmit}
      className="mt-4 flex flex-col gap-3 sm:flex-row"
    >
      <input type="hidden" name="embed" value="1" />
      <input type="hidden" name="tag" value={tag} />
      <input
        type="hidden"
        name="metadata__source"
        value={`intobadminton-${props.placement}`}
      />
      <input
        type="email"
        name="email"
        required
        autoComplete="email"
        defaultValue={product ? props.savedEmail : undefined}
        aria-label={
          product ? `Email for ${props.productId} alerts` : "Email address"
        }
        placeholder="you@example.com"
        className="h-11 min-w-0 rounded-full border border-[color:var(--line-strong)] bg-white px-4 text-sm sm:flex-1"
      />
      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--color-accent)] px-5 text-sm font-medium text-white hover:bg-[var(--color-accent-hover)]"
      >
        {product ? "Notify me" : "Sign up"}
      </button>
    </form>
  );
}
