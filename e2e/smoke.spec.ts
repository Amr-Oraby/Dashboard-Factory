import { expect, test } from "@playwright/test";

test.describe("Dashboard Starter Smoke Test", () => {
  test("redirects unauthenticated root to /login, renders AR RTL, toggles to EN LTR with zero errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    page.on("pageerror", (error) => {
      pageErrors.push(error.message);
    });

    // 1. Unauthenticated / redirects to /login
    await page.goto("/");
    await expect(page).toHaveURL(/\/login$/);

    // 2. Login page renders cleanly in AR RTL with form inputs and submit button visible
    const html = page.locator("html");
    await expect(html).toHaveAttribute("dir", "rtl");
    await expect(html).toHaveAttribute("lang", "ar");

    const emailInput = page.locator("#email");
    const passwordInput = page.locator("#password");
    const submitButton = page.locator('button[type="submit"]');

    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(submitButton).toBeVisible();

    // 3. Clicking the language toggle switches to EN LTR
    const languageToggle = page.getByRole("button", {
      name: /English|EN|العربية/i,
    });
    await expect(languageToggle).toBeVisible();
    await languageToggle.click();

    await expect(html).toHaveAttribute("dir", "ltr");
    await expect(html).toHaveAttribute("lang", "en");
    await expect(submitButton).toBeVisible();

    // 4. Zero console.error and zero pageerror throughout
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
