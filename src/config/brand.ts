import type { ImageAsset } from "@/types/common";

import { siteConfig } from "./site";

/**
 * Official brand assets. Swap a file here and every usage (header, footer,
 * mobile menu) updates. Source file: public/images/logo.png (cropped copy below).
 */
export const brandAssets = {
  logo: {
    src: "/images/brand/logo.png",
    alt: siteConfig.name,
    width: 860,
    height: 560,
  },
} as const satisfies Record<string, ImageAsset>;

/** Text lockup used where the raster logo can't be (generated OG image). */
export const brandWordmark = {
  primary: "AURELIA",
  secondary: "MEDICAL AND WALK-IN CLINIC",
} as const;
