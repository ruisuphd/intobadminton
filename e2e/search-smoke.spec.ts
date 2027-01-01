import { expect, test } from "@playwright/test";

test("site search returns results for a product query", async ({ page }) => {
  await page.goto("/search/?q=nanoflare");

  await expect(page.getByRole("heading", { name: /Search reviews, guides, and tools/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /nanoflare/i }).first()).toBeVisible();
});

test("site search finds budget rackets guide", async ({ page }) => {
  await page.goto("/search/?q=budget%20rackets%20under%20100");

  await expect(
    page.getByRole("link", { name: /rackets under \$100/i }).first()
  ).toBeVisible();
});

test("site search finds review by body keyword BG80", async ({ page }) => {
  await page.goto("/search/?q=BG80");

  await expect(page.getByRole("heading", { name: /Search reviews, guides, and tools/i })).toBeVisible();
  await expect(
    page.getByRole("link", { name: /l69|BG80|string/i }).first()
  ).toBeVisible();
});

test("header search navigates to results page", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");

  const searchbox = page.locator("header").getByPlaceholder(/search rackets/i);
  await searchbox.fill("string tension");
  await searchbox.press("Enter");

  await page.waitForURL(/\/search\/\?q=/);
  await expect(page.getByRole("link", { name: /string tension/i }).first()).toBeVisible();
});

test("site search suggestion links run the query", async ({ page }) => {
  await page.goto("/search/");
  await page.getByRole("link", { name: /^line call$/ }).click();
  await expect(page).toHaveURL(/\/search\/\?q=line(%20|\+)call/);
  await expect(
    page.getByPlaceholder("Search reviews, guides, tools…")
  ).toHaveValue("line call");
  await expect(
    page.getByRole("link", { name: /Automated line calls explained/i }).first()
  ).toBeVisible();
});

test("tools filter keeps review cards out of tool results", async ({ page }) => {
  await page.goto("/search/?q=score");
  await page.getByRole("button", { name: /^Tools$/ }).click();
  await expect(
    page.getByRole("link", { name: /Badminton score checker/i }).first()
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Kumpoo JS-63 Sound Boom string review/i })
  ).toHaveCount(0);
});

test("site search tolerates common typos", async ({ page }) => {
  await page.goto("/search/?q=badmintn%20string%20tenson");

  await expect(
    page.getByRole("link", { name: /string tension/i }).first()
  ).toBeVisible();
});

test("site search shows body-match snippet for review terms", async ({ page }) => {
  await page.goto("/search/?q=interceptions");

  const hit = page
    .getByRole("link")
    .filter({ hasText: /racket balance|swing speed/i })
    .first();
  await expect(hit).toBeVisible();
  await expect(hit).toContainText(/interception/i);
});
