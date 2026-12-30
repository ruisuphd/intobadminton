import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import products from "@/data/products.json";
import { describe, expect, it } from "vitest";
import { sourceAuthorityForProduct } from "@/lib/source-authority";
import type { ProductRecord, RacketProduct, StringProduct } from "@/lib/types/product";

const CATALOGUE = products as ProductRecord[];

function racket(id: string): RacketProduct {
  const product = CATALOGUE.find((candidate) => candidate.id === id);
  expect(product?.category).toBe("racket");
  return product as RacketProduct;
}

function stringProduct(id: string): StringProduct {
  const product = CATALOGUE.find((candidate) => candidate.id === id);
  expect(product?.category).toBe("string");
  return product as StringProduct;
}

describe("product data integrity", () => {
  it("does not mark third-party or generic source URLs as verified product specs", () => {
    for (const product of CATALOGUE) {
      if (
        product.verificationStatus === "official_verified" ||
        (product.category === "racket" && product.shaftFlexSource === "official")
      ) {
        expect(
          sourceAuthorityForProduct(product).canVerifySpecs,
          `${product.id} must point to an official product page`
        ).toBe(true);
      }
    }
  });

  it("distinguishes Li-Ning product pages from category and search links", () => {
    const product = racket("ln-axforce-10");
    expect(sourceAuthorityForProduct(product).canVerifySpecs).toBe(true);
    for (const officialSourceUrl of [
      "https://en.lining.com/badminton/strings/",
      "https://www.lining.com/badminton/rackets",
      "https://w.store.lining.com/goods/list?key=AYAW037",
      "https://store.lining.com/goods/detail?spuId=",
    ]) {
      expect(sourceAuthorityForProduct({ ...product, officialSourceUrl })).toMatchObject({
        level: "official_brand_page",
        canVerifySpecs: false,
      });
    }
  });

  it("keeps Li-Ning frame limits separate from the common tension range", () => {
    const ten = racket("ln-axforce-10");
    expect(ten.commonStringTensionLbs.max).toBe(26);
    expect(ten.editorNote).toContain("29 lb for the 4U");
    expect(ten.editorNote).toContain("28 lb for the 5U");
    expect(racket("ln-axforce-70").commonStringTensionLbs.max).toBeLessThanOrEqual(29);
    expect(racket("ln-axforce-cannon").weightClass).toBe("6U");
  });

  it("does not use a different variant or distributor to verify a Li-Ning product", () => {
    for (const id of [
      "ln-axforce-70",
      "ln-axforce-cannon",
      "ln-gp100-pro-grip",
      "li-3d-calibar-900b",
      "li-aeronaut-9000c",
    ]) {
      const product = CATALOGUE.find((candidate) => candidate.id === id)!;
      expect(product.verificationStatus).toBe("needs_review");
      expect(sourceAuthorityForProduct(product).canVerifySpecs).toBe(false);
      for (const url of product.sourceUrls) {
        expect(["lining.com", "store.lining.com", "intobadminton.com"]).toContain(new URL(url).hostname);
      }
    }
  });

  it("keeps Li-Ning string citations specific to the model", () => {
    for (const id of ["ln-l64-string", "ln-l66-string", "ln-l69-string", "ln-no-1-string"]) {
      const product = stringProduct(id);
      expect(product.sourceUrls).toContain(product.officialSourceUrl);
      for (const url of product.sourceUrls) {
        expect(["store.lining.com", "intobadminton.com"]).toContain(new URL(url).hostname);
      }
    }
    expect(stringProduct("ln-l66-string").bestFor).toContain("high_elasticity");
    expect(stringProduct("ln-l66-string").verificationStatus).toBe("needs_review");
  });

  it("keeps high-traffic Yonex racket specs aligned to official product pages", () => {
    expect(racket("yy-nanoflare-1000z")).toMatchObject({
      name: "Nanoflare 1000 Z",
      shaftFlex: "extra_stiff",
      verificationStatus: "official_verified",
      commonStringTensionLbs: { min: 20, max: 29 },
      officialSourceUrl: "https://www.yonex.com/nf-1000z",
    });

    expect(racket("yy-astrox-99-pro")).toMatchObject({
      shaftFlex: "stiff",
      verificationStatus: "official_verified",
      officialSourceUrl: "https://www.yonex.com/products/astrox-99-pro",
    });
  });

  it("keeps Play-tier beginner SKUs aligned to official US product pages", () => {
    expect(racket("yy-nanoflare-700-play")).toMatchObject({
      name: "Nanoflare 700 Play",
      shaftFlex: "flexible",
      minRecommendedLevel: "recreational",
      verificationStatus: "official_verified",
      officialSourceUrl: "https://us.yonex.com/products/nanoflare-700-play",
    });

    expect(racket("yy-astrox-77-play")).toMatchObject({
      name: "Astrox 77 Play",
      shaftFlex: "flexible",
      headWeight: "head_heavy",
      verificationStatus: "official_verified",
      officialSourceUrl: "https://us.yonex.com/products/astrox-77-play",
    });
  });

  it("keeps high-traffic Yonex string SKUs aligned to official sources", () => {
    expect(stringProduct("yy-aerobite")).toMatchObject({
      name: "Aerobite",
      gaugeMm: 0.61,
      verificationStatus: "official_verified",
      officialSourceUrl: "https://us.yonex.com/products/aerobite-set",
    });

    expect(stringProduct("yy-bg80-power")).toMatchObject({
      name: "BG80 Power",
      gaugeMm: 0.68,
      repulsion: "very_high",
      verificationStatus: "editor_verified",
      officialSourceUrl: "https://www.yonex.com/bg80",
    });

    expect(stringProduct("ln-l69-string")).toMatchObject({
      name: "L69 String",
      gaugeMm: 0.69,
      image: { verified: true },
    });
  });

  it("keeps catalogue-backed best-of racket images verified", () => {
    expect(racket("vic-drivex-8s").image).toMatchObject({ verified: true });
    expect(racket("vic-jetspeed-12").image).toMatchObject({ verified: true });
    expect(racket("yy-arcsaber-7-tour").image).toMatchObject({ verified: true });
    expect(racket("vic-drivex-12").image).toMatchObject({ verified: true });
    expect(racket("ln-halbertec-9000").image).toMatchObject({ verified: true });
  });

  it("wires flagship brand hub top picks to live PDP shells", () => {
    const exits: Record<string, string> = {
      yonex: "/product/yy-nanoflare-700-play/",
      victor: "/product/vic-drivex-8s/",
      "li-ning": "/product/ln-l69-string/",
      anta: "/product/anta-ah600w/",
      bonny: "/product/bonny-snake-breath/",
      kawasaki: "/product/kawasaki-chocolate-88d/",
      kumpoo: "/product/kumpoo-shura-2/",
    };

    for (const [slug, href] of Object.entries(exits)) {
      expect(CATALOGUE.some((p) => p.id === href.replace(/^\/product\/|\/$/g, ""))).toBe(
        true
      );
      const source = readFileSync(
        resolve(process.cwd(), `src/app/brands/${slug}/page.tsx`),
        "utf8"
      );
      expect(source).toContain(`href: "${href}"`);
    }
  });
});
