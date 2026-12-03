import type { ImageAsset } from "@/types/common";

import { siteConfig } from "./site";

/**
 * Brand assets. Swap a file here and every usage (header, footer, mobile menu) updates.
 * Logo: the client's primary logo JPEG (26 Nov 2026). ⚠️ Navy background, no transparency —
 * replace with the real horizontal SVG / transparent PNG + favicon package when supplied.
 */
export const brandAssets = {
  logo: {
    src: "/images/brand/logo.jpeg",
    alt: siteConfig.name,
    width: 518,
    height: 323,
  },
} as const satisfies Record<string, ImageAsset>;

/**
 * Which logo the site renders — ONE LINE to switch:
 *  - "lockup": code-built horizontal logo (vector mark + live text, transparent, token colours)
 *  - "image":  the file in `brandAssets.logo` (logo.jpeg today; the designer's horizontal SVG later)
 */
export const logoSource: "lockup" | "image" = "lockup";

/** Wordmark text — used by the code-built logo lockup and the generated OG image. */
export const brandWordmark = {
  primary: "AURELIA",
  secondary: "MEDICAL AND WALK-IN CLINIC",
} as const;

/**
 * Vector geometry of the logo mark (serif A, heartbeat baseline, open arc), drawn to match the
 * client's logo. Single source for `<LogoMark>` (hero graphic, watermarks) and the OG image.
 * Replace with the client's real icon SVG when supplied.
 */
export const logoMark = {
  viewBox: "0 0 132 105",
  arc: "M21.4 77.2A52.4 52.4 0 1 1 117.6 77.2",
  arcWidth: 1.7,
  letter: "M67 15h4.4L104 94H91L69 36.5 48 94H40Z",
  serifs: "M24.5 93.6h24v3.2h-24ZM84 93.6h29v3.2H84Z",
  baseline: "M10 81 54 80.3v1.4ZM81 80.3l42 .7-42 .7Z",
  pulse: "M53 81h1.5l3-5 3 6.5 7-25.5 2.5 41 6-24.5 3 9.5 2-2h2",
  pulseWidth: 2,
  /** Metallic gradient direction (user space of the viewBox) and stop offsets. */
  gradient: { x1: 24, y1: 8, x2: 112, y2: 100, stops: [0, 0.45, 1] },
} as const;
