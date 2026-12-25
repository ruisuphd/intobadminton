import { describe, expect, it } from "vitest";
import { defaultOgImages } from "./og";

describe("default Open Graph image", () => {
  it("uses a 1200×630 share card", () => {
    expect(defaultOgImages[0]?.url).toBe("/intobadminton-og.jpg");
    expect(defaultOgImages[0]?.width).toBe(1200);
    expect(defaultOgImages[0]?.height).toBe(630);
  });
});
