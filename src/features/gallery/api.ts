import "server-only";

import { galleryCategories, galleryImages } from "@/data/gallery";
import type { GalleryCategory, GalleryImage } from "@/types/content";

const visibleCategoryIds = new Set(
  galleryCategories.filter((category) => !category.hidden).map((category) => category.id),
);
/** Images in hidden categories are never shown. */
const visibleImages = galleryImages.filter((image) => visibleCategoryIds.has(image.categoryId));

/** Gallery data access — swap for a CMS / media library later without touching callers. */
export async function getGalleryImages(): Promise<readonly GalleryImage[]> {
  return visibleImages;
}

/** Only visible categories that currently contain at least one image. */
export async function getGalleryCategories(): Promise<readonly GalleryCategory[]> {
  return galleryCategories.filter(
    (category) =>
      visibleCategoryIds.has(category.id) &&
      visibleImages.some((image) => image.categoryId === category.id),
  );
}
