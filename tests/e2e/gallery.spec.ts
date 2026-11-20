import { expect, test } from "@playwright/test";

import { galleryCategories, galleryImages } from "../../src/data/gallery";

// Derived from the data file so swapping photos or hiding categories never breaks these tests.
const visibleCategories = galleryCategories.filter((c) => !c.hidden);
const images = galleryImages.filter((image) =>
  visibleCategories.some((c) => c.id === image.categoryId),
);
const total = images.length;
const first = images[0]!;
const category = visibleCategories.find((c) => images.some((image) => image.categoryId === c.id))!;
const categoryCount = images.filter((image) => image.categoryId === category.id).length;
const plural = (n: number) => `${n} ${n === 1 ? "photo" : "photos"}`;

test.describe("gallery", () => {
  test("filters by category", async ({ page }) => {
    await page.goto("/gallery");
    await expect(page.getByText(plural(total), { exact: true })).toBeVisible();
    await page.getByRole("button", { name: category.label }).click();
    await expect(page.getByRole("button", { name: category.label })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.getByText(plural(categoryCount), { exact: true })).toBeVisible();
  });

  test("lightbox opens, navigates with arrow keys and closes with Escape", async ({ page }) => {
    await page.goto("/gallery");
    await page
      .getByRole("button", { name: `Open image: ${first.caption}` })
      .locator("visible=true")
      .click();
    const dialog = page.getByRole("dialog", { name: "Image viewer" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(`1 / ${total}`)).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByText(`2 / ${total}`)).toBeVisible();
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(dialog.getByText(`${total} / ${total}`)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});
