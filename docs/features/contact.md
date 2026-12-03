# Feature — Contact Us

**Purpose:** every way to reach and find the clinic, with privacy-safe enquiry options.
**Route:** `/contact`

## Sections & components

| Section         | Components                                              | Notes                                                                                    |
| --------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Contact methods | local `ContactMethod` card                              | click-to-call, `mailto:`, fax; secure enquiry hidden (`externalLinks.enquiries.enabled`) |
| Clinic hours    | `OpenStatus` (shared, `features/clinic-hours`) + `<dl>` | live Open/Closed in **America/Edmonton** time                                            |
| Visit info      | inverse card                                            | address, parking, accessibility, transit (stop list)                                     |
| Map             | `MapEmbed` (client)                                     | click-to-load facade, behind `FEATURE_MAP_EMBED`                                         |
| Emergency       | `EmergencyNotice`                                       |                                                                                          |

Source order is heading → methods → hours/visit → map (the mobile order). On desktop the "Get in touch" heading spans the full width on its own row, so the contact cards (left) and the Clinic hours card (right) start on the same row with aligned tops; the sidebar then spans the methods + map rows (client feedback, Dec 2026).

## Data / config

`config/contact.ts` (phone, fax, email, address, `timeZone`, hours, `visitInfo`, `map.embedUrl`, `map.directionsUrl`), `config/external-links.ts#enquiries`, `data/pages/contact.ts`.

## State

- `MapEmbed`: local `loaded` flag.
- `OpenStatus`: `useSyncExternalStore` with a 1-minute clock. Server snapshot is `null`, so the static HTML has no time-dependent markup (no hydration mismatch); the pill appears after hydration. Logic is a pure function in `lib/opening-hours.ts` (unit tested, incl. time-zone edge cases).

## Performance & privacy decisions

- **Map facade:** the Google iframe (~0.5 MB+ of third-party JS, cookies, IP disclosure) loads **only after the visitor clicks "Load map"**. "Get directions" works without it. The iframe is sandboxed and lazy.
- CSP `frame-src` allows only `https://www.google.com` and `https://maps.google.com`.
- Email card warns not to send health information by email.

## SEO

BreadcrumbList; NAP matches `MedicalClinic` JSON-LD (single source: `config/contact.ts`).

## Address

**Unit 125, 47 Clearview Market Way, Red Deer, AB T4P 0M9** — confirmed by the clinic (Nov 2026). Geo is approximate (OpenStreetMap) until the Google Business Profile exists. Map embed + directions URLs updated.

## Hours & visit info (client feedback, 20 Nov 2026)

- **Hours:** Mon–Fri 9:00 a.m.–4:00 p.m. · Saturday 9:00 a.m.–1:00 p.m. · Sunday closed. **Statutory holidays closed** is shown as `holidayNote` under the hours (no longer a row/card — round 2). The live Open/Closed pill does not know the holiday calendar.
- **Hours note:** "Urgent care by phone during clinic hours" (`hoursNote`).
- **Visit info:** `visitInfo` items take a `description` and/or an `items` list. Parking: free on-site, front and back. Accessibility: step-free entrance, accessible washrooms and parking. Transit: three nearby stops rendered as a list.
- **Social links** are hidden (empty `socialLinks`); the footer omits the list when it is empty.

## TODO

⏳ Real phone/fax/email — **one** placeholder number in `config/contact.ts`, never hardcoded in copy. The client must pick between 403-222-5555 (in their FAQ draft) and 403-356-0222 (external listing). ⏳ Real Google Maps embed URL / Google Business Profile link.

## Hours view

The Contact page uses the shared `HoursList` + temporary `HoursViewToggle` — see docs/features/home.md § Clinic hours.
