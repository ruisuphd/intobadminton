export function buttondownAction(): string | undefined {
  const username = process.env.NEXT_PUBLIC_BUTTONDOWN_USERNAME?.trim();
  if (!username) return undefined;
  return `https://buttondown.com/api/emails/embed-subscribe/${encodeURIComponent(username)}`;
}

/** Tag for the general reading-list newsletter (guides and reviews). */
export const NEWSLETTER_TAG = "newsletter";

export function notifyTagForProduct(productId: string): string {
  return `product:${productId}`;
}
