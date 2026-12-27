import { expect, test } from "@playwright/test";

test("reviews hub filters narrow the list", async ({ page }) => {
  await page.goto("/review/");

  await expect(
    page.getByRole("heading", {
      name: /Badminton reviews and rules explainers/i,
    })
  ).toBeVisible();

  const search = page.getByPlaceholder("Search titles…");
  await search.fill("Astrox");
  await expect(page.getByText(/Showing \d+ of/i)).toBeVisible();

  await page.getByRole("button", { name: /^In catalog$/i }).click();
  await expect(page.getByText(/Showing \d+ of/i)).toBeVisible();

  await page.getByRole("button", { name: /^Rackets$/i }).click();
  await expect(page.getByRole("link").filter({ hasText: /Astrox/i }).first()).toBeVisible();

  await page.getByPlaceholder("Search titles…").fill("");
  await page.getByRole("button", { name: /^All$/i }).first().click();
  await page.getByRole("button", { name: /^All gear$/i }).click();
  await page.getByLabel(/Original pieces only/i).check();
  await expect(page.getByText(/Showing \d+ of/i)).toBeVisible();
  await expect(
    page.getByRole("link", { name: /3×15 scoring explained/i }).first()
  ).toBeVisible();
});
