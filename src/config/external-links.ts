import type { ExternalLinkKey } from "@/types/common";

export interface ExternalLinkConfig {
  url: string;
  /** Name of the third-party platform (shown in "You're leaving this site" copy & docs). */
  provider: string;
  description: string;
  /** Query-string keys the platform accepts for pre-selection (optional). */
  params?: Readonly<Record<string, string>>;
  /** True until the clinic supplies the real URL — surfaces a warning in development. */
  isPlaceholder: boolean;
  /** False hides every button/link to this platform (the clinic doesn't use it yet). */
  enabled: boolean;
}

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * ALL outbound patient actions live here. We never collect patient data on our
 * own infrastructure — every booking, registration, referral, application and
 * enquiry is handed off to the clinic's designated third-party platform.
 *
 * ⚠️ URLs below are PLACEHOLDERS. Replace `url`, set `isPlaceholder: false`.
 * `enabled: false` = hidden at the clinic's request (feedback, 20 Nov 2026).
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const externalLinks = {
  booking: {
    url: "https://booking.example.com/aurelia-medical",
    provider: "Online booking platform (TBC)",
    description: "Book, reschedule or cancel an appointment.",
    params: { service: "service" },
    isPlaceholder: true,
    enabled: true,
  },
  patientRegistration: {
    url: "https://register.example.com/aurelia-medical",
    provider: "Patient registration platform (TBC)",
    description: "Register as a new patient.",
    isPlaceholder: true,
    enabled: false, // registration is done by phone / in clinic
  },
  referral: {
    url: "https://referrals.example.com/aurelia-medical",
    provider: "eReferral platform (TBC)",
    description: "Secure referral submission for healthcare providers.",
    isPlaceholder: true,
    enabled: false, // referrals are sent through the EMR
  },
  careers: {
    url: "https://careers.example.com/aurelia-medical",
    provider: "Careers / applicant tracking platform (TBC)",
    description: "Apply for open positions.",
    isPlaceholder: true,
    enabled: false, // not required for now
  },
  enquiries: {
    url: "https://contact.example.com/aurelia-medical",
    provider: "Secure enquiry form (TBC)",
    description: "Send a general, non-urgent enquiry.",
    isPlaceholder: true,
    enabled: false, // not required for now
  },
  newsletter: {
    url: "https://newsletter.example.com/aurelia-medical",
    provider: "Newsletter platform (TBC)",
    description: "Subscribe to clinic updates and health tips.",
    isPlaceholder: true,
    enabled: false, // not required for now
  },
  telemedicine: {
    url: "https://virtual.example.com/aurelia-medical",
    provider: "Virtual care platform (TBC)",
    description: "Join a scheduled virtual appointment.",
    isPlaceholder: true,
    enabled: false, // virtual care is by phone only for now (no video platform)
  },
  // ⏳ PENDING from the clinic — not rendered yet. The home clinic-hours card is the reserved slot.
  waitTimes: {
    url: "https://waittimes.example.com/aurelia-medical",
    provider: "Walk-in wait-time widget (TBC)",
    description: "Live walk-in wait times.",
    isPlaceholder: true,
    enabled: false,
  },
  // ⏳ PENDING — Google Business Profile (map & reviews). Also refine contact.geo / map URLs from it.
  googleBusinessProfile: {
    url: "https://www.google.com/maps/search/?api=1&query=Aurelia+Medical+and+Walk-in+Clinic+Red+Deer",
    provider: "Google Business Profile (TBC)",
    description: "Our listing on Google Maps.",
    isPlaceholder: true,
    enabled: false,
  },
} as const satisfies Record<ExternalLinkKey, ExternalLinkConfig>;
