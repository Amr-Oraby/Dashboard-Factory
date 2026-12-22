import { expect, test, type Page } from "@playwright/test";

const AUTH_COOKIE_NAME = "token";

async function mockOfflineApi(page: Page): Promise<void> {
  await page.route("**/api/**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ data: [], permissions: ["*"] }),
    });
  });
}

async function setAuthSession(page: Page): Promise<void> {
  await page.context().addCookies([
    {
      name: AUTH_COOKIE_NAME,
      value: "e2e-mock-token",
      domain: "127.0.0.1",
      path: "/",
      sameSite: "Strict",
    },
  ]);
}

function trackConsoleAndPageErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => {
    errors.push(`pageerror: ${error.message}`);
  });
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      errors.push(`console.error: ${msg.text()}`);
    }
  });
  return errors;
}

async function expectNoHorizontalOverflow(page: Page, route: string): Promise<void> {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));

  expect(
    scrollWidth,
    `Horizontal overflow detected on "${route}": scrollWidth=${scrollWidth} > clientWidth=${clientWidth}`,
  ).toBeLessThanOrEqual(clientWidth);
}

test.describe("CRUD Reference Modules & Mock Login", () => {
  test("Mock Login Flow navigates to dashboard with Bento KPI cards and chart", async ({
    page,
  }) => {
    const errors = trackConsoleAndPageErrors(page);
    await mockOfflineApi(page);

    await page.goto("/login");

    const fillMockButton = page.getByRole("button", {
      name: /fill mock data|تعبئة بيانات تجريبية/i,
    });
    await expect(fillMockButton).toBeVisible();
    await fillMockButton.click();

    const emailInput = page.locator("#email");
    const passwordInput = page.locator("#password");
    await expect(emailInput).not.toHaveValue("");
    await expect(passwordInput).not.toHaveValue("");

    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/$/);

    // Bento KPI cards & chart should be visible inside main content
    await expect(page.locator("main")).toBeVisible();
    await expect(
      page.locator("main .recharts-responsive-container, main .recharts-wrapper, main svg.recharts-surface").first(),
    ).toBeVisible();
    await expectNoHorizontalOverflow(page, "/");

    expect(errors, `Unexpected runtime errors: ${errors.join("\n")}`).toEqual([]);
  });

  test("Orders Reference Module supports search, bulk selection, and detail view", async ({
    page,
  }) => {
    const errors = trackConsoleAndPageErrors(page);
    await mockOfflineApi(page);
    await setAuthSession(page);

    await page.goto("/orders");
    await page.waitForLoadState("domcontentloaded");

    const tableRows = page.locator("tbody tr");
    await expect(tableRows.first()).toBeVisible();

    // Test search input interaction if present
    const searchInput = page.locator('input[type="search"], input[placeholder*="Search" i], input[placeholder*="بحث" i]').first();
    if (await searchInput.isVisible()) {
      await searchInput.fill("100");
      await expect(searchInput).toHaveValue("100");
      await searchInput.clear();
      await expect(searchInput).toHaveValue("");
    }

    // Select a row checkbox and verify floating bulk action bar appears
    const firstRowCheckbox = tableRows.first().locator('button[role="checkbox"], input[type="checkbox"]').first();
    await expect(firstRowCheckbox).toBeVisible();
    await firstRowCheckbox.click();
    await expect(
      page.locator('[role="toolbar"], [data-testid="bulk-action-bar"], [class*="fixed"]')
        .filter({ hasText: /selected|محدد/i })
        .first(),
    ).toBeVisible();

    // Navigate into an order detail page
    const firstOrderLink = page.locator('a[href*="/orders/show/"]').first();
    if (await firstOrderLink.isVisible()) {
      await firstOrderLink.click();
    } else {
      await page.goto("/orders/show/1001");
    }

    await expect(page).toHaveURL(/\/orders\/show\//);
    await expect(page.locator("main")).toBeVisible();
    await expectNoHorizontalOverflow(page, page.url());

    expect(errors, `Unexpected runtime errors: ${errors.join("\n")}`).toEqual([]);
  });

  test("Customers Reference Module supports create modal and detail view", async ({
    page,
  }) => {
    const errors = trackConsoleAndPageErrors(page);
    await mockOfflineApi(page);
    await setAuthSession(page);

    await page.goto("/customers");
    await page.waitForLoadState("domcontentloaded");

    const tableRows = page.locator("tbody tr");
    await expect(tableRows.first()).toBeVisible();

    // Open Create Customer modal
    const createButton = page.getByRole("button", {
      name: /add customer|create customer|new customer|إضافة عميل|إنشاء عميل|عميل جديد/i,
    }).first();
    await expect(createButton).toBeVisible();
    await createButton.click();

    const dialog = page.locator('[role="dialog"]').first();
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("input").first()).toBeVisible();

    // Close modal
    const closeButton = dialog.getByRole("button", {
      name: /cancel|close|إلغاء|إغلاق/i,
    }).first();
    if (await closeButton.isVisible()) {
      await closeButton.click();
    } else {
      await page.keyboard.press("Escape");
    }
    await expect(dialog).toBeHidden();

    // Navigate to customer detail page
    const firstCustomerLink = page.locator('a[href*="/customers/show/"]').first();
    if (await firstCustomerLink.isVisible()) {
      await firstCustomerLink.click();
    } else {
      await page.goto("/customers/show/1");
    }

    await expect(page).toHaveURL(/\/customers\/show\//);
    await expect(page.locator("main")).toBeVisible();
    await expectNoHorizontalOverflow(page, page.url());

    expect(errors, `Unexpected runtime errors: ${errors.join("\n")}`).toEqual([]);
  });
});
