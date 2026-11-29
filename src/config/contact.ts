import type { ContactConfig } from "@/types/site";

import { siteConfig } from "./site";

/**
 * Clinic contact details.
 *  ✅ Address, hours, parking, accessibility & transit: confirmed by the clinic (20 Nov 2026).
 *  ⏳ Phone, fax, email: still PLACEHOLDERS. Keep ONE phone number here and never hardcode
 *     it in copy — the clinic must choose between 403-222-5555 and 403-356-0222.
 */
export const contactConfig: ContactConfig = {
  phone: { display: "(403) 555-1234", e164: "+14035551234" },
  fax: { display: "(403) 555-1235", e164: "+14035551235" },
  email: "info@aureliamedical.ca",
  address: {
    street: "Unit 125, 47 Clearview Market Way",
    city: "Red Deer",
    region: "Alberta",
    regionCode: "AB",
    postalCode: "T4P 0M9",
    country: "Canada",
    countryCode: "CA",
  },
  // Approximate (OpenStreetMap: Clearview Market Way, T4P 0M9) — refine from the Google Business Profile.
  geo: { latitude: 52.2857, longitude: -113.7699 },
  timeZone: "America/Edmonton",
  hours: [
    {
      label: "Mon – Fri",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "16:00",
    },
    { label: "Saturday", days: ["Saturday"], opens: "09:00", closes: "13:00" },
    { label: "Sunday", days: ["Sunday"] },
  ],
  holidayNote: "Closed on statutory holidays",
  // TODO(clinic): are walk-in hours different from booked-appointment hours? None given yet,
  // so no separate walk-in hours are shown (decision 7, 20 Nov 2026).
  hoursNote: "Urgent care by phone during clinic hours",
  visitInfo: [
    {
      title: "Parking",
      description: "Free on-site parking in front of and towards the back of the clinic.",
    },
    {
      title: "Accessibility",
      description: "Step-free entrance, accessible washrooms, and accessible parking.",
    },
    {
      title: "Public transit",
      description: "Nearby Red Deer Transit stops:",
      items: ["EB Carrington Dr @ Carleton Av", "67 St @ Carleton Av", "WB 67 St @ Threfall Gt"],
    },
  ],
  map: {
    embedUrl:
      "https://www.google.com/maps?q=125-47+Clearview+Market+Way,+Red+Deer,+AB+T4P+0M9&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=125-47+Clearview+Market+Way,+Red+Deer,+AB+T4P+0M9",
    title: `Map showing the location of ${siteConfig.name} in Red Deer, Alberta`,
  },
};
