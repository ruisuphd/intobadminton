import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SavedListClient } from "@/app/saved/SavedListClient";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { getNotifyMeIntent, setNotifyMeIntent } from "@/lib/notify-me";

vi.mock("@/context/ProfileContext", () => ({
  useProfile: () => ({
    saved: [{ id: "yy-as-50", savedAt: "2026-12-01" }],
    isSaved: () => true,
  }),
}));

function expectEmbed(html: string, tag: string, source: string) {
  const forms = html.match(/<form\b[^>]*>[\s\S]*?<\/form>/g);
  expect(forms).toHaveLength(1);
  const form = forms![0];
  expect(form).toContain(
    'action="https://buttondown.com/api/emails/embed-subscribe/testuser"'
  );
  expect(form).toContain('method="post"');
  const email = form.match(/<input\b[^>]*type="email"[^>]*>/)?.[0];
  expect(email).toContain('name="email"');
  expect(email).toContain("required");
  expect(form).toContain('<button type="submit"');
  expect(form).not.toContain("disabled=");
  const hidden = form.match(/<input type="hidden"[^>]*>/g);
  expect(hidden).toHaveLength(3);
  expect(hidden).toEqual(
    expect.arrayContaining([
      expect.stringContaining('name="embed" value="1"'),
      expect.stringContaining(`name="tag" value="${tag}"`),
      expect.stringContaining(`name="metadata__source" value="${source}"`),
    ])
  );
  expect(html).not.toMatch(/signed up|check your inbox|double opt-in/i);
}

function newsletter(placement: "guide" | "review") {
  return renderToStaticMarkup(
    <NewsletterSignup placement={placement} contentId={`${placement}:test`} />
  );
}

describe("Buttondown signup forms", () => {
  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_BUTTONDOWN_USERNAME", " testuser ");
    vi.stubEnv("NEXT_PUBLIC_NEWSLETTER_ENABLED", undefined);
    vi.stubGlobal("fetch", vi.fn());
    const store = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it.each([undefined, "false", "1"])(
    "hides the newsletter when the flag is %s",
    (flag) => {
      vi.stubEnv("NEXT_PUBLIC_NEWSLETTER_ENABLED", flag);
      expect(newsletter("guide")).toBe("");
      expect(newsletter("review")).toBe("");
    }
  );

  it.each(["guide", "review"] as const)(
    "renders a native %s signup without JavaScript",
    (placement) => {
      vi.stubEnv("NEXT_PUBLIC_NEWSLETTER_ENABLED", "true");
      const html = newsletter(placement);
      expectEmbed(html, "newsletter", `intobadminton-${placement}`);
      expect(html).toMatch(/href="\/privacy\/?"/);
    }
  );

  it("keeps product alerts available with the newsletter off", () => {
    const html = renderToStaticMarkup(<SavedListClient />);
    expectEmbed(html, "product:yy-as-50", "intobadminton-saved-shelf");
  });

  it("offers a queued address for explicit product signup or local removal", () => {
    vi.stubEnv("NEXT_PUBLIC_NEWSLETTER_ENABLED", "true");
    const pending = setNotifyMeIntent("yy-as-50", "player@example.com");
    const html = renderToStaticMarkup(<SavedListClient />);
    expectEmbed(html, "product:yy-as-50", "intobadminton-saved-shelf");
    expect(html).toContain('value="player@example.com"');
    expect(html).toContain("Remove local copy");
    expect(getNotifyMeIntent("yy-as-50")).toEqual(pending);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("offers only local storage when the username is blank", () => {
    vi.stubEnv("NEXT_PUBLIC_BUTTONDOWN_USERNAME", "  ");
    vi.stubEnv("NEXT_PUBLIC_NEWSLETTER_ENABLED", "true");
    expect(newsletter("review")).toBe("");
    const html = renderToStaticMarkup(<SavedListClient />);
    expect(html).toContain("Save interest");
    expect(html).not.toMatch(/embed-subscribe|name="email"/);
    setNotifyMeIntent("yy-as-50", "player@example.com");
    const saved = renderToStaticMarkup(<SavedListClient />);
    expect(saved).toContain("Remove local copy");
    expect(saved).not.toContain("<form");
    expect(fetch).not.toHaveBeenCalled();
  });
});
