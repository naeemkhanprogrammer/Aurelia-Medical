/** Shared copy for clinic-hours UI (home panel + contact page). */
export const clinicHoursContent = {
  openNow: "Open now",
  closedNow: "Closed now",
  opensAt: (time: string) => `Opens ${time}`,
  closesAt: (time: string) => `Closes ${time}`,
  today: "Today",
  timeZoneNote: "Times shown in Mountain Time (Red Deer).",
  /** Temporary view toggle (client preview). */
  viewToggleLabel: "Hours layout",
  viewOptions: { grouped: "Mon – Fri", daily: "Each day" },
  /** Wait-time widget slot (placeholder until the clinic's provider embed is supplied). */
  waitTimes: {
    title: "Live walk-in wait times",
    description: "Check the current walk-in wait here before you visit. Coming soon.",
    badge: "Coming soon",
    iframeTitle: "Live walk-in wait times",
  },
} as const;
