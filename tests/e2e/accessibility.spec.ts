import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Accessibility", () => {
  test("should not have any automatically detectable accessibility issues on home page", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForSelector("#main-content");
    await expect(page).toHaveTitle(/./);

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("should not have any automatically detectable accessibility issues on contact page", async ({
    page,
  }) => {
    await page.goto("/contact");
    await page.waitForSelector("#main-content");
    await expect(page).toHaveTitle(/./);

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
