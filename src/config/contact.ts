import type { ContactConfig } from "@/types/site";

/**
 * Clinic contact details.
 *  ✅ Address & geo: confirmed by the clinic (Nov 2026).
 *  ⚠️ Phone, fax, email, hours, parking/transit notes: still PLACEHOLDERS — confirm before launch.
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
      label: "Mon – Thu",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "08:00",
      closes: "18:00",
    },
    { label: "Friday", days: ["Friday"], opens: "08:00", closes: "16:00" },
    { label: "Saturday", days: ["Saturday"] },
    { label: "Sunday", days: ["Sunday"] },
  ],
  hoursNote: "Urgent care by appointment",
  visitInfo: [
    {
      title: "Parking",
      description:
        "Free patient parking is available on site, including accessible stalls near the entrance.",
    },
    {
      title: "Accessibility",
      description:
        "Step-free, wheelchair-accessible entrance, elevator access and accessible washrooms.",
    },
    {
      title: "Public transit",
      description:
        "Located in the Clearview Market area of northeast Red Deer, served by Red Deer Transit.",
    },
  ],
  map: {
    embedUrl:
      "https://www.google.com/maps?q=125-47+Clearview+Market+Way,+Red+Deer,+AB+T4P+0M9&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=125-47+Clearview+Market+Way,+Red+Deer,+AB+T4P+0M9",
    title: "Map showing the location of Aurelia Medical Group in Red Deer, Alberta",
  },
};
