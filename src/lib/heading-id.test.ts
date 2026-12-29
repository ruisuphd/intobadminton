import { describe, expect, it } from "vitest";
import { headingId, headingText } from "./heading-id";

describe("headingId", () => {
  it("slugifies guide headings the same way the in-page ToC did", () => {
    expect(headingId("What balance actually means")).toBe(
      "what-balance-actually-means"
    );
    expect(headingId('What "wide" means and what it does not')).toBe(
      "what-wide-means-and-what-it-does-not"
    );
    expect(headingId("Quick positioning → gear table")).toBe(
      "quick-positioning-gear-table"
    );
  });
});

describe("headingText", () => {
  it("flattens nested heading children", () => {
    expect(headingText(["Gauge is the main lever"])).toBe(
      "Gauge is the main lever"
    );
  });
});
