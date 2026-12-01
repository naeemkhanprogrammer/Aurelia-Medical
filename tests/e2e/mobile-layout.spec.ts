import { expect, test } from "@playwright/test";

/** Phone widths from small Android up to common iPhones; desktop project only (sets its own viewport). */
const WIDTHS = [320, 360, 390];
const PAGES = ["/", "/about", "/doctors", "/services", "/contact", "/faqs", "/patient-resources"];

test.describe("phones", () => {
  test.skip(({ isMobile }) => isMobile, "runs once with explicit phone viewports");

  for (const width of WIDTHS) {
    test(`no horizontal overflow and hamburger top-right at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 660 });
      for (const path of PAGES) {
        await page.goto(path);
        const { scrollWidth, innerWidth, burger } = await page.evaluate(() => {
          const button = document.querySelector('header button[aria-label="Open menu"]')!;
          const r = button.getBoundingClientRect();
          return {
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            burger: { right: r.right, top: r.top },
          };
        });
        expect(scrollWidth, path).toBeLessThanOrEqual(innerWidth);
        expect(burger.right, path).toBeLessThanOrEqual(innerWidth);
        expect(burger.right, path).toBeGreaterThan(innerWidth - 40);
        expect(burger.top, path).toBeLessThan(40);
      }
    });
  }

  test("clinic-hours card and first day tile on the first screen at 390×660", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 660 });
    await page.goto("/");
    const toggleBottom = await page
      .locator("section[aria-labelledby=clinic-hours-heading]")
      .getByRole("button", { name: "Each day" })
      .boundingBox();
    expect(toggleBottom!.y + toggleBottom!.height).toBeLessThanOrEqual(660);
    // The whole first day tile (label + full times) is on the first screen too.
    const firstTile = await page
      .locator("section[aria-labelledby=clinic-hours-heading] li")
      .first()
      .boundingBox();
    expect(firstTile!.y + firstTile!.height).toBeLessThanOrEqual(660);
  });

  test("hero hides the secondary CTA on phones only", async ({ page }) => {
    const meet = page.getByRole("link", { name: "Meet our team" });
    await page.setViewportSize({ width: 390, height: 660 });
    await page.goto("/");
    await expect(meet).toBeHidden();
    await page.setViewportSize({ width: 768, height: 900 });
    await expect(meet).toBeVisible();
  });
});
