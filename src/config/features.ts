import "server-only";

import { env } from "./env";

/**
 * Feature flags — switch sections on/off without code changes.
 * Override per environment with env vars (see .env.example / Vercel project settings).
 */
export const features = {
  /**
   * Patient testimonials. ⚠️ CPSA (College of Physicians & Surgeons of Alberta) advertising
   * standards restrict testimonials. Off: the clinic marked them "not required" (20 Nov 2026).
   */
  testimonials: env.readFlag(process.env.FEATURE_TESTIMONIALS, false),
  /**
   * Home-page "Aurelia at a glance" band. Off until the clinic supplies its 3 verified figures
   * (edit `data/pages/home.ts#stats.items`, then enable).
   */
  stats: env.readFlag(process.env.FEATURE_STATS, false),
  /** Google Maps iframe on the Contact page (third-party; sets cookies). */
  mapEmbed: env.readFlag(process.env.FEATURE_MAP_EMBED, true),
} as const;

export type FeatureFlag = keyof typeof features;
