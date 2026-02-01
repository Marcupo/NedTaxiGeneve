import { test, expect } from "@playwright/test";

test.describe("Mobile Responsiveness", () => {
  test.use({ viewport: { width: 375, height: 667 } }); // iPhone SE size

  test("should show hamburger menu on mobile", async ({ page }) => {
    await page.goto("/");

    // Assuming there is a hamburger menu button visible only on mobile
    const menuButton = page.getByRole("button", { name: /menu|navigation/i });
    // You might need to adjust the selector if it's an icon without accessible name,
    // but good practice is to have an aria-label.

    // If the menu button is not found by role, we might need a specific class or ID.
    // For now, I'll assume standard accessibility practices.
    await expect(menuButton).toBeVisible();
    await menuButton.click();
    // The navigation might be the ul or the div wrapper.
    // In NavBar.tsx: <div id="navbar-sticky" className="..."> <ul ...>
    // The ul doesn't have role navigation by default unless added.
    // The nav element is the parent <nav>.
    // But we want to check if the menu *content* is visible.
    // The menu content has id "navbar-sticky".
    const menuContent = page.locator("#navbar-sticky");
    await expect(menuContent).toBeVisible();
  });
});
