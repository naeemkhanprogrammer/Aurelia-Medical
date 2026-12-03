import { expect, test } from "@playwright/test";

test("booking CTAs hand off to the external platform in a new tab", async ({ page }) => {
  await page.goto("/book-appointment");
  const links = page.locator('main a[target="_blank"]');
  await expect(links.first()).toBeVisible();
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(await link.getAttribute("href")).toMatch(/^https:\/\//);
  }
});

test("home clinic-hours panel shows live status, weekly hours, Call and the wait-time slot", async ({
  page,
}) => {
  await page.goto("/");
  const panel = page.locator("section", {
    has: page.getByRole("heading", { name: "Clinic hours" }),
  });
  await expect(panel.getByRole("status")).toHaveText(/Open now|Closed now/);
  await expect(panel.getByRole("listitem")).toHaveCount(3);
  await expect(panel.locator('[aria-current="date"]')).toHaveCount(1);
  // Booking lives in the hero/header; the card keeps Call + the wait-time widget slot.
  await expect(panel.getByRole("link", { name: /Book Appointment/ })).toHaveCount(0);
  await expect(panel.getByRole("link", { name: /Call/ })).toHaveAttribute("href", /^tel:/);
  await expect(panel.getByRole("heading", { name: "Live walk-in wait times" })).toBeVisible();
});

test("hours view toggle switches the home card and the footer together", async ({ page }) => {
  await page.goto("/");
  const panel = page.locator("section", {
    has: page.getByRole("heading", { name: "Clinic hours" }),
  });
  const footerHours = page.locator("footer dl").first();
  await expect(footerHours.locator("dt")).toHaveCount(3);

  await panel.getByRole("button", { name: "Each day" }).click();
  await expect(panel.getByRole("listitem")).toHaveCount(7);
  await expect(footerHours.locator("dt")).toHaveCount(7);
  await expect(footerHours.locator("dt").first()).toHaveText("Monday");

  await panel.getByRole("button", { name: "Mon – Fri" }).click();
  await expect(panel.getByRole("listitem")).toHaveCount(3);
});
