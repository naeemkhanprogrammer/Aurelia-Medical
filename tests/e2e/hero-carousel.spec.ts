import { expect, type Page, test } from "@playwright/test";

const carousel = (page: Page) => page.getByRole("region", { name: "Clinic highlights" });
const slide = (page: Page, n: number) =>
  carousel(page).locator(`[aria-roledescription="slide"][aria-label="${n} of 4"]`);

test.describe("home hero carousel", () => {
  test("has carousel semantics, four slides and one h1", async ({ page }) => {
    await page.goto("/");
    await expect(carousel(page)).toHaveAttribute("aria-roledescription", "carousel");
    await expect(carousel(page).locator('[aria-roledescription="slide"]')).toHaveCount(4);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(slide(page, 1)).toHaveAttribute("aria-current", "true");
  });

  test("stays inside the hero panel (no overflow from the slide track)", async ({ page }) => {
    await page.goto("/");
    const fits = await page.evaluate(() => {
      const region = document.querySelector('[aria-roledescription="carousel"]')!;
      const panel = document.querySelector("#hero-heading")!.closest(".rounded-2xl")!;
      const cta = panel.querySelector("a")!;
      const r = region.getBoundingClientRect();
      const p = panel.getBoundingClientRect();
      return r.right <= p.right && cta.getBoundingClientRect().right <= p.right;
    });
    expect(fits).toBe(true);
  });

  test("dots switch slides without changing the hero height", async ({ page }) => {
    await page.goto("/");
    const viewport = page.locator("[data-hero-viewport]");
    const height = (await viewport.boundingBox())?.height;
    for (const n of [3, 2, 4, 1]) {
      await page.getByRole("button", { name: `Show slide ${n}` }).click();
      await expect(slide(page, n)).toHaveAttribute("aria-current", "true");
      await expect(page.getByRole("button", { name: `Show slide ${n}` })).toHaveAttribute(
        "aria-current",
        "true",
      );
      expect((await viewport.boundingBox())?.height).toBe(height);
    }
  });

  test("arrow keys move between slides", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Show slide 1" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(slide(page, 2)).toHaveAttribute("aria-current", "true");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(slide(page, 4)).toHaveAttribute("aria-current", "true");
  });

  test("has no pause/play button (dots only)", async ({ page }) => {
    await page.goto("/");
    await expect(carousel(page).getByRole("button", { name: /slideshow/i })).toHaveCount(0);
    await expect(carousel(page).getByRole("button", { name: /Show slide/ })).toHaveCount(4);
  });

  test("any interaction stops autoplay for the visit", async ({ page, isMobile }) => {
    test.skip(isMobile, "timing test runs once (desktop)");
    await page.goto("/");
    await page.getByRole("button", { name: "Show slide 2" }).click();
    await page.mouse.move(0, 0);
    await page.locator("body").focus();
    await page.waitForTimeout(7000);
    await expect(slide(page, 2)).toHaveAttribute("aria-current", "true");
  });

  test("autoplay advances when idle", async ({ page, isMobile }) => {
    test.skip(isMobile, "timing test runs once (desktop)");
    await page.goto("/");
    await page.mouse.move(0, 0);
    await expect(slide(page, 2)).toHaveAttribute("aria-current", "true", { timeout: 9000 });
  });

  test("reduced motion: no autoplay", async ({ page, isMobile }) => {
    test.skip(isMobile, "timing test runs once (desktop)");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.mouse.move(0, 0);
    await page.waitForTimeout(7000);
    await expect(slide(page, 1)).toHaveAttribute("aria-current", "true");
  });

  // Whole card on 900 px-tall screens; on shorter ones the 20 rem wait-time slot (client request)
  // pushes the card's bottom past the fold, so only the hours tiles must be visible.
  for (const [width, height, target] of [
    [1440, 900, "card"],
    [1536, 864, "card"],
    [1366, 768, "tiles"],
    [1280, 800, "tiles"],
  ] as const) {
    test(`hero + clinic-hours ${target} fit the first screen at ${width}×${height}`, async ({
      page,
      isMobile,
    }) => {
      test.skip(isMobile, "desktop viewport");
      await page.setViewportSize({ width, height });
      await page.goto("/");
      const bottom = await page.evaluate((target) => {
        const card = document.querySelector("section[aria-labelledby=clinic-hours-heading] > div")!;
        return (target === "card" ? card : card.querySelector("li")!).getBoundingClientRect()
          .bottom;
      }, target);
      expect(bottom).toBeLessThanOrEqual(height);
    });
  }
});
