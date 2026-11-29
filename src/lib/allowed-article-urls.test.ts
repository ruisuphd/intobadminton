import { describe, expect, it } from "vitest";
import {
  disallowedArticleUrls,
  isAllowedArticleUrl,
} from "./allowed-article-urls";

describe("allowed-article-urls", () => {
  it("allows official BWF hosts", () => {
    expect(
      isAllowedArticleUrl("https://corporate.bwfbadminton.com/statutes/")
    ).toBe(true);
    expect(
      isAllowedArticleUrl(
        "https://corporate.bwfbadminton.com/events/equipment-approval-scheme/"
      )
    ).toBe(true);
    expect(
      isAllowedArticleUrl(
        "https://system.bwfbadminton.com/documents/folder_1_81/folder_1_140/folder_1_165/1%20Shuttlecocks%20Overview.pdf"
      )
    ).toBe(true);
    expect(
      isAllowedArticleUrl(
        "https://corporate.bwfbadminton.com/news-single/2018/05/19/bwf-keeps-3x21-scoring-system-2"
      )
    ).toBe(true);
  });

  it("allows manufacturer hosts used for speed-rating citations", () => {
    expect(
      isAllowedArticleUrl("https://us.yonex.com/products/aerosensa-30")
    ).toBe(true);
    expect(isAllowedArticleUrl("https://www.yonex.com/m-350")).toBe(true);
    expect(
      isAllowedArticleUrl("https://www.victorsport.com/product/1453/MASTER-ACE")
    ).toBe(true);
  });

  it("rejects non-allowlisted urls", () => {
    expect(isAllowedArticleUrl("https://example.com/laws")).toBe(false);
    expect(
      disallowedArticleUrls(
        'x https://bbs.badmintoncn.com/thread y https://corporate.bwfbadminton.com/statutes/'
      )
    ).toEqual(["https://bbs.badmintoncn.com/thread"]);
  });
});
