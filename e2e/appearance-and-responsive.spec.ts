import { expect, test, type Page } from "@playwright/test";

const AUTH_COOKIE_NAME = "token";
const LANGUAGE_STORAGE_KEY = "dashboard_lang";
const THEME_STORAGE_KEY = "dashboard_factory_theme_v1";

const PROTECTED_ROUTES = ["/", "/orders", "/customers", "/profile", "/appearance"] as const;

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

async function setLanguage(page: Page, lang: "ar" | "en"): Promise<void> {
  await page.addInitScript(
    ({ key, value }: { key: string; value: string }) => {
      window.localStorage.setItem(key, value);
    },
    { key: LANGUAGE_STORAGE_KEY, value: lang },
  );
}

async function expectNoHorizontalOverflow(page: Page, route: string, lang: "ar" | "en"): Promise<void> {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));

  expect(
    scrollWidth,
    `Horizontal overflow detected on "${route}" (${lang}): scrollWidth=${scrollWidth} > clientWidth=${clientWidth}`,
  ).toBeLessThanOrEqual(clientWidth);
}

test.describe("Responsive Layout Overflow Audit", () => {
  for (const lang of ["ar", "en"] as const) {
    const expectedDir = lang === "ar" ? "rtl" : "ltr";

    test(`has zero horizontal overflow on /login in ${lang.toUpperCase()} (${expectedDir})`, async ({
      page,
    }) => {
      await mockOfflineApi(page);
      await setLanguage(page, lang);

      await page.goto("/login");
      const html = page.locator("html");
      await expect(html).toHaveAttribute("lang", lang);
      await expect(html).toHaveAttribute("dir", expectedDir);
      await expect(page.locator('button[type="submit"]')).toBeVisible();

      await expectNoHorizontalOverflow(page, "/login", lang);
    });

    test(`has zero horizontal overflow on authenticated routes in ${lang.toUpperCase()} (${expectedDir})`, async ({
      page,
    }) => {
      await mockOfflineApi(page);
      await setAuthSession(page);
      await setLanguage(page, lang);

      for (const route of PROTECTED_ROUTES) {
        await page.goto(route);
        const html = page.locator("html");
        await expect(html).toHaveAttribute("lang", lang);
        await expect(html).toHaveAttribute("dir", expectedDir);
        await page.waitForLoadState("domcontentloaded");

        await expectNoHorizontalOverflow(page, route, lang);
      }
    });
  }
});

test.describe("Appearance Studio End-to-End", () => {
  test("applies presets, custom hex, dark mode, radius, persists across reload, and resets cleanly", async ({
    page,
  }) => {
    await mockOfflineApi(page);
    await setAuthSession(page);

    await page.goto("/appearance");
    const html = page.locator("html");

    const getCssVar = async (name: string): Promise<string> =>
      page.evaluate((varName) => {
        return getComputedStyle(document.documentElement)
          .getPropertyValue(varName)
          .trim()
          .toLowerCase();
      }, name);

    const initialPrimary = await getCssVar("--primary");

    // 1. Click preset-burgundy -> verify --primary CSS variable changes
    await page.getByTestId("preset-burgundy").click();
    await expect
      .poll(() => getCssVar("--primary"))
      .not.toBe(initialPrimary);
    await expect.poll(() => getCssVar("--primary")).toBe("#550b30");

    // 2. Enter a custom hex in custom-primary-hex -> verify it applies
    const customHex = "#123456";
    const primaryInput = page.getByTestId("custom-primary-hex");
    await primaryInput.fill(customHex);
    await expect.poll(() => getCssVar("--primary")).toBe(customHex);

    // 3. Click mode-dark -> verify html.dark class is present
    await page.getByTestId("mode-dark").click();
    await expect(html).toHaveClass(/\bdark\b/);

    // 4. Click radius-xl -> verify --radius is 1.125rem
    await page.getByTestId("radius-xl").click();
    await expect.poll(() => getCssVar("--radius")).toBe("1.125rem");

    // 5. Reload page -> verify localStorage persisted dark mode and custom theme
    await page.reload();
    await expect(html).toHaveClass(/\bdark\b/);
    await expect.poll(() => getCssVar("--radius")).toBe("1.125rem");

    const persistedRaw = await page.evaluate(
      (key) => window.localStorage.getItem(key),
      THEME_STORAGE_KEY,
    );
    expect(persistedRaw).not.toBeNull();
    const persisted = JSON.parse(persistedRaw ?? "{}") as {
      mode?: string;
      presetId?: string;
      radius?: string;
      colors?: { primary?: string };
    };
    expect(persisted.mode).toBe("dark");
    expect(persisted.presetId).toBe("custom");
    expect(persisted.radius).toBe("xl");
    expect(persisted.colors?.primary).toBe(customHex);

    // 6. Click reset-theme -> verify html returns to light mode and default preset
    await page.getByTestId("reset-theme").click();
    await expect(html).not.toHaveClass(/\bdark\b/);
    await expect.poll(() => getCssVar("--primary")).toBe("#0071e3");
    await expect
      .poll(() => getCssVar("--radius"))
      .toBe("0.875rem");
    await expect(page.getByTestId("preset-cupertino")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});
