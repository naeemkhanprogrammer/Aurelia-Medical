import type { HoursView } from "@/types/site";

/**
 * How clinic hours are shown (home card, footer, Contact, Booking).
 * TEMPORARY (client feedback round 2): the toggle lets the clinic compare the grouped view
 * (Mon – Fri) with the per-day view. Once they choose, set `defaultView` to their pick and
 * `showViewToggle: false` — the toggle disappears everywhere.
 */
export const hoursDisplay: { defaultView: HoursView; showViewToggle: boolean } = {
  defaultView: "grouped",
  showViewToggle: true,
};
