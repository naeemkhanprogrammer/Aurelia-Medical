import { expect, test } from "@playwright/test";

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
