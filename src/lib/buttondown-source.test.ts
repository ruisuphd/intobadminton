import { afterEach, describe, expect, it, vi } from "vitest";
import { NEWSLETTER_TAG, subscribeViaButtondown } from "./buttondown";

describe("buttondown signup source", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  function lastBody(fetchMock: ReturnType<typeof vi.fn>) {
    const [, init] = fetchMock.mock.calls.at(-1) as [string, RequestInit];
    return JSON.parse(String(init.body)) as {
      tags: string[];
      metadata: { source: string };
    };
  }

  it("records the page type for newsletter signups", async () => {
    vi.stubEnv("NEXT_PUBLIC_BUTTONDOWN_USERNAME", "testuser");
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);

    await subscribeViaButtondown({
      email: "reader@example.com",
      tag: NEWSLETTER_TAG,
      source: "intobadminton-guide",
    });

    expect(lastBody(fetchMock)).toEqual(
      expect.objectContaining({
        tags: ["newsletter"],
        metadata: { source: "intobadminton-guide" },
      })
    );
  });

  it("keeps the saved-shelf source for product notifications", async () => {
    vi.stubEnv("NEXT_PUBLIC_BUTTONDOWN_USERNAME", "testuser");
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);

    await subscribeViaButtondown({
      email: "reader@example.com",
      tag: "product:yy-as-50",
    });

    expect(lastBody(fetchMock).metadata.source).toBe(
      "intobadminton-saved-shelf"
    );
  });
});
