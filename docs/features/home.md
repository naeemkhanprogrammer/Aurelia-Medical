# Feature — Home

**Purpose:** premium landing page that builds trust and drives booking.
**Route:** `/` → `src/app/(marketing)/page.tsx`

## Sections (top → bottom)

| Section                                     | Component                                                        | Location                            |
| ------------------------------------------- | ---------------------------------------------------------------- | ----------------------------------- |
| Hero                                        | `HomeHero` + `HeroVisual`                                        | `features/home/components/`         |
| Clinic hours panel (overlaps hero)          | `ClinicHoursPanel` → `OpenStatus` + `HoursTiles` (client leaves) | `features/clinic-hours/components/` |
| Services                                    | `ServicesHighlight` → `SplitSection` + `FeatureCard`             |                                     |
| Stats (flag `stats`, **off**)               | `StatsBand` + `ProgressRing`                                     |                                     |
| Our team (all staff)                        | `FeaturedDoctors` → `Carousel` + `DoctorCard`                    |                                     |
| Patient resources                           | `ResourcesHighlight`                                             |                                     |
| Testimonials (flag `testimonials`, **off**) | `TestimonialsSection` + `TestimonialCard`                        |                                     |
| CTA band                                    | `CtaBand`                                                        | `components/sections/`              |

## Data / config

`data/pages/home.ts` (all copy), `features/services/api.ts#getServices`, `features/doctors/api.ts#getFeaturedDoctors`, `data/testimonials.ts`, `config/features.ts`, `config/external-links.ts#booking`, `config/contact.ts` (phone).

## State

No global state. `OpenStatus` / `HoursTiles` read a shared minute clock (`hooks/use-current-minute.ts`, `useSyncExternalStore`, `null` on the server so static HTML has no time-dependent markup). `Carousel` keeps local edge state.

## UX decisions

- **Clinic hours panel** (client request, replaces the earlier quick-booking bar): live "Open now / Closed now" + next change, weekly hours as tiles with **today highlighted** (clinic time zone, America/Edmonton), Book Appointment + click-to-call, address with Get directions, urgent-care note ("Urgent care by phone during clinic hours"), and a "Times shown in Mountain Time (Red Deer)" note (`TimeZoneNote`) so out-of-town viewers understand why "today" may differ from their local day. No form — the clinic will add its third-party booking / wait-time widget later; this card is the reserved slot for it.
- Status height is reserved (`min-h-7`) and today's highlight only changes colours, so hydration causes no layout shift (CLS 0).
- Hero uses a branded composition instead of stock doctor photos; set `hero.image` to use a real photo.
- Highlight word ("closer") in italic gold, matching the mock's accent word.

## Performance

Page is static. Client JS: clinic-hours status/tiles (tiny), carousels, reveal animations (LazyMotion). No images yet (SVG/CSS visuals).

## Accessibility

Single `h1` in hero; each section `aria-labelledby` its heading; stats use a `<dl>`; carousels labelled; booking link announces new tab.

## SEO

Absolute title with location keywords; `MedicalClinic` JSON-LD.

## External redirects

`booking` (hero, quick bar, CTA band, header).

## Open questions / TODO

- Real hero photo?
- **Stats** are hidden (`FEATURE_STATS` defaults to `false`). When the clinic sends real numbers, the band shows **3 figures** — Physicians, Patients served, Wait time — edited in `data/pages/home.ts#stats.items` (value / suffix / unit / label / ring %), then redeploy (or set `FEATURE_STATS=true` in Vercel). The clinic decides how often to update them; each change is a data edit + redeploy.
- **Testimonials** hidden (`FEATURE_TESTIMONIALS` defaults to `false`) — client: not required (CPSA advertising rules).
- Resources cards linking to hidden or unlisted routes (Referrals) are filtered out.

## Content (client feedback, 20 Nov 2026)

Hero headline "Compassionate care for every stage of life" (highlight "every stage"); hero description unchanged; trust points: Multidisciplinary team · Comprehensive care · Conveniently local. Hero badges no longer name hidden services.

## Hero layout (client feedback round 2, Nov 2026)

- Headline sits on **two lines** on desktop (`titleLines`, `text-display`; each line stays on one line from `lg`, the text column is wider than the visual).
- Sub-paragraph uses `text-body` (smaller than the lead used before).
- Right-hand graphic = the vector `LogoMark` of the new logo inside the rings.
- **Mobile:** the graphic and its info badges are hidden below `sm` and the headline also fits on two lines (`--type-display` minimum), so the hero is much shorter and more content shows on the first screen.

## Clinic hours — grouped vs per-day view (client feedback round 2)

- **Data:** `config/contact.ts#hours` (grouped rows, e.g. Mon – Fri). Stat holidays are no longer a row/card; `holidayNote` ("Closed on statutory holidays") is shown with the hours instead.
- **Per-day view:** `expandHoursByDay()` (`lib/opening-hours.ts`, unit-tested) derives Monday…Sunday from the same data, so per-day differences only need data edits (add one row per day).
- **Shared components** (`features/clinic-hours`): `HoursTiles` (home card), `HoursList` (footer, Contact page, Booking page) and `HoursViewToggle`. All read the view from `useUiStore#hoursView`, so every instance switches together.
- **Temporary toggle:** `config/hours-display.ts` — `defaultView: "grouped" | "daily"` and `showViewToggle`. When the client picks a view: set `defaultView` to it and `showViewToggle: false` (one line each; the toggle disappears everywhere).
