import type { SiteConfig } from "@/types/site";

export const siteConfig = {
  name: "Aurelia Medical and Walk-in Clinic",
  shortName: "Aurelia",
  legalName: "Aurelia Medical and Walk-in Clinic", // PLACEHOLDER — confirm registered legal name
  tagline: "Exceptional care. For every stage of life.",
  description:
    "Aurelia Medical and Walk-in Clinic is a multidisciplinary family-practice and walk-in clinic in Red Deer, Alberta, offering family medicine, internal medicine and allied health services.",
  /** Confirmed production domain (Nov 2026). Canonical URLs still come from `env.siteUrl`. */
  domain: "aureliamedical.ca",
  locale: "en_CA",
  language: "en-CA",
  foundingYear: 2026,
  keywords: [
    "Red Deer clinic",
    "walk-in clinic Red Deer",
    "family doctor Red Deer",
    "internal medicine Red Deer",
    "medical clinic Alberta",
  ],
} as const satisfies SiteConfig;
