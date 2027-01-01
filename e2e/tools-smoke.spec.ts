import { expect, test } from "@playwright/test";

test("tools index lists interactive toolkit", async ({ page }) => {
  await page.goto("/tools/");

  await expect(
    page.getByRole("heading", { name: /Badminton tools/i })
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Skill-level converter/i })
  ).toBeVisible();
});

test("skill-level converter renders", async ({ page }) => {
  await page.goto("/tools/skill-level-converter/");

  await expect(
    page.getByRole("heading", { name: /Badminton skill-level converter/i })
  ).toBeVisible();
});

test("score checker opens a shared 15-point score", async ({ page }) => {
  await page.goto("/tools/scoring-checker/?format=15&game=2&a=15&b=14");

  await expect(
    page.getByRole("heading", { name: /Badminton score checker/i })
  ).toBeVisible();
  await expect(page.getByLabel("Side A")).toHaveValue("15");
  await expect(page.getByLabel("Side B")).toHaveValue("14");
  await expect(page.getByText(/not by two/i)).toBeVisible();
});

test("score checker adds a rally and shows the service court", async ({
  page,
}) => {
  await page.goto("/tools/scoring-checker/?format=15&game=1&a=0&b=0");

  await page.getByRole("button", { name: /Side A serving/i }).click();
  await expect(
    page.getByText(/Side A is serving.*right service court/i)
  ).toBeVisible();

  await page.getByRole("button", { name: /Point to A/i }).click();
  await expect(page.getByLabel("Side A")).toHaveValue("1");
  await expect(
    page.getByText(/Side A is serving.*left service court/i)
  ).toBeVisible();
});
