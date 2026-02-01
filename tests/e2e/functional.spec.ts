import { test, expect } from "@playwright/test";

test.describe("Functional Flows", () => {
  test("should allow filling out the reservation form", async ({ page }) => {
    // Mock Formspree response
    await page.route("https://formspree.io/f/xeolykdq", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          ok: true,
          message: "Votre demande a bien été envoyée.",
        }),
      });
    });

    await page.goto("/contact");
    await page.waitForSelector("#main-content");

    // Fill form
    await page.fill("#prenom", "John");
    await page.fill("#nom", "Doe");
    await page.fill("#email", "john.doe@example.com");
    await page.fill("#tel", "+41 76 123 45 67");

    // Select options
    await page.selectOption("#nbPerson", "2");
    await page.selectOption("#nbBagage", "2");

    // Date: Needs to be in the future.
    // The form has validation: min date is now + 5 mins.
    // Let's set it to tomorrow to be safe.
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(12, 0, 0, 0);

    // Format: YYYY-MM-DDTHH:mm
    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const day = String(tomorrow.getDate()).padStart(2, "0");
    const hours = String(tomorrow.getHours()).padStart(2, "0");
    const minutes = String(tomorrow.getMinutes()).padStart(2, "0");
    const dateString = `${year}-${month}-${day}T${hours}:${minutes}`;

    await page.fill("#date", dateString);

    await page.fill("#addFirst", "Gare Cornavin, Genève");
    await page.fill("#addArrive", "Aéroport Genève");

    await page.fill("#message", "Test reservation via Playwright");

    // Submit
    await page.click('button[type="submit"]');

    // Verify success message
    await expect(
      page.getByText("Votre demande a bien été envoyée."),
    ).toBeVisible();
  });
});
