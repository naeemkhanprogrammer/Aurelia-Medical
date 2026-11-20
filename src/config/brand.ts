import type { ImageAsset } from "@/types/common";

import { siteConfig } from "./site";

/**
 * Brand assets. Swap a file here and every usage (header, footer, mobile menu) updates.
 * ⚠️ INTERIM: horizontal logo cropped from the client's brand-guidelines board (navy background,
 * medium resolution). Replace with the real transparent SVG/PNG + favicon package when supplied.
 */
export const brandAssets = {
  logo: {
    src: "/images/brand/logo-horizontal.png",
    alt: siteConfig.name,
    width: 582,
    height: 152,
  },
} as const satisfies Record<string, ImageAsset>;

/** Text lockup used where the raster logo can't be (generated OG image). */
export const brandWordmark = {
  primary: "AURELIA",
  secondary: "MEDICAL AND WALK-IN CLINIC",
} as const;
