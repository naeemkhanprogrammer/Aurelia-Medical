import { expect, type Page, test } from "@playwright/test";

test.describe("navigation", () => {
  test("home renders the hero and primary landmarks", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Compassionate care");
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
  });

  test("doctor card navigates to the profile", async ({ page }) => {
    await page.goto("/doctors");
    await page.getByRole("link", { name: "Dr. Saima Tehsin" }).click();
    await expect(page).toHaveURL(/\/doctors\/saima-tehsin$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Dr. Saima Tehsin");
  });

  test("non-physician staff have a profile without clinical sections", async ({ page }) => {
    await page.goto("/doctors/bryttani-kendall");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bryttani Kendall");
    await expect(page.getByText("Clinic Manager").first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Services" })).toHaveCount(0);
    await expect(page.getByText("Accepting new patients")).toHaveCount(0);
  });

  test("unknown routes show the 404 page", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("couldn't find");
  });
});

test.describe("mobile menu", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("opens and closes with the global-state toggle", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});

test.describe("scroll position", () => {
  const journeys = [
    { from: "/about", to: "Home", url: /\/$/ },
    { from: "/contact", to: "About Us", url: /\/about$/ },
    { from: "/", to: "Contact", url: /\/contact$/ },
  ];

  /** The reset must be instant (no smooth animation that can stop mid-page). */
  async function expectAtTop(page: Page) {
    await page.waitForTimeout(150);
    expect(await page.evaluate(() => window.scrollY)).toBeLessThan(10);
    await expect(page.locator("h1")).toBeInViewport();
  }

  for (const { from, to, url } of journeys) {
    test(`navigating ${from} → ${to} opens the new page at the top`, async ({ page, isMobile }) => {
      test.skip(isMobile, "desktop nav");
      await page.goto(from);
      await page.mouse.wheel(0, 3000);
      await page.waitForTimeout(600);
      await page
        .getByRole("navigation", { name: "Main" })
        .getByRole("link", { name: to, exact: true })
        .click();
      await expect(page).toHaveURL(url);
      await expectAtTop(page);
    });
  }

  test("navigating from the mobile menu opens the new page at the top", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "mobile menu");
    await page.goto("/about");
    await page.evaluate(() => window.scrollTo({ top: 2500, behavior: "instant" }));
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("dialog").getByRole("link", { name: "Home", exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
    await expectAtTop(page);
  });
});
