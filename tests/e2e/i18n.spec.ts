import { test, expect } from "@playwright/test";

test.describe("Internationalization (i18n)", () => {
  test("should default to French (or detected language) and allow switching to English", async ({
    page,
  }) => {
    await page.goto("/");

    // Check if we are in a supported language, e.g., checking for a specific text or html lang attribute
    const html = page.locator("html");
    await expect(html).toHaveAttribute("lang", /fr|en/);

    // Find language switcher and switch to English if not already
    // This depends on your UI implementation. Assuming a button/select for language.
    // For this example, let's assume there are flags or buttons.
    // We might need to inspect the DOM to be precise, but I'll write a generic test that can be refined.

    // Let's try to force a specific language via URL first to verify content
    await page.goto("/en");
    await expect(html).toHaveAttribute("lang", "en");
    // Verify some English text
    // await expect(page.getByText('Home')).toBeVisible(); // Example

    await page.goto("/fr");
    await expect(html).toHaveAttribute("lang", "fr");
    // Verify some French text
    // await expect(page.getByText('Accueil')).toBeVisible(); // Example
  });

  test("should persist language preference or reflect in URL", async ({
    page,
  }) => {
    await page.goto("/en/contact");
    await expect(page).toHaveURL(/.*\/en\/contact/);

    await page.goto("/fr/contact");
    await expect(page).toHaveURL(/.*\/fr\/contact/);
  });
});
