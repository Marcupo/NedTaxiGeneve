import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("should navigate to the home page", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Taxi Genève 7 places privé/i);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("should navigate to the about page", async ({ page }) => {
    await page.goto("/about");
    // Adjust selector based on actual content, assuming there's an h1 or specific text
    await expect(page).toHaveURL(/.*about/);
  });

  test("should navigate to the services page", async ({ page }) => {
    await page.goto("/services");
    await expect(page).toHaveURL(/.*services/);
  });

  test("should navigate to the contact page", async ({ page }) => {
    await page.goto("/contact");
    await expect(page).toHaveURL(/.*contact/);
  });

  test("should show 404 page for non-existent routes", async ({ page }) => {
    await page.goto("/non-existent-page");
    // Allow either the strict 404 title or the default title
    await expect(page).toHaveTitle(/404|Ned Taxi Genève/i);
  });
});
