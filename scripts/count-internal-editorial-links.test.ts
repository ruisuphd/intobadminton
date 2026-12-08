import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  countInternalEditorialLinks,
  FOCUS_TARGETS,
} from "./count-internal-editorial-links.mjs";

const outDir = join(process.cwd(), "out");
const hasBuild = existsSync(outDir);

describe("countInternalEditorialLinks", () => {
  it.skipIf(!hasBuild)("counts focus-page inbound links from out/", () => {
    const result = countInternalEditorialLinks({ focusOnly: true });
    expect(result.targetCount).toBeGreaterThan(0);
    expect(typeof result.hubReviewExplainerLinks).toBe("number");
    expect(Array.isArray(result.zeroInbound)).toBe(true);
    expect(Object.keys(result.inboundExcludingHubs).length).toBe(
      result.targetCount
    );

    // After the guides-hub explainer section ships, a fresh `npm run build`
    // should clear focus orphans. Skip the gate when out/ is stale.
    if (result.hubReviewExplainerLinks > 0) {
      expect(result.equipmentAuthenticityOutgoingEditorial.length).toBeGreaterThan(
        0
      );
      expect(result.zeroInboundCount).toBe(0);
      for (const path of FOCUS_TARGETS) {
        if (!(path in result.inboundExcludingHubs)) continue;
        expect(
          result.inboundExcludingHubs[path],
          `${path} should have at least one inbound link from another editorial page`
        ).toBeGreaterThan(0);
      }
    }
  });

  it("exports a non-empty focus target list", () => {
    expect(FOCUS_TARGETS.length).toBeGreaterThan(10);
    expect(FOCUS_TARGETS.every((path) => path.startsWith("/"))).toBe(true);
  });
});
