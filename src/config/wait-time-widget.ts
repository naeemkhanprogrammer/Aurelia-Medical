import { externalLinks } from "./external-links";

export type WaitTimeWidgetMode = "placeholder" | "embed" | "hidden";

/**
 * Right-hand slot of the home clinic-hours card, reserved for the clinic's third-party walk-in
 * wait-time widget (e.g. Medimap). ⏳ PENDING: the clinic will supply the embed.
 * To go live: set `embedUrl` (externalLinks.waitTimes), `mode: "embed"`, and allow the provider's
 * origin in `frame-src` (next.config.ts CSP). `"hidden"` lets the hours span the whole card.
 */
export const waitTimeWidget: { mode: WaitTimeWidgetMode; embedUrl: string; height: string } = {
  mode: "placeholder",
  embedUrl: externalLinks.waitTimes.url,
  /** Slot height: the iframe's height when embedded and the placeholder's desktop min-height. */
  height: "20rem",
};
