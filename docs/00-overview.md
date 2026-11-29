# 00 — Product overview

## Summary

Marketing / informational website for **Aurelia Medical and Walk-in Clinic** (renamed from "Aurelia Medical Group" per client feedback, 20 Nov 2026), a multidisciplinary family-practice, specialty & walk-in clinic in **Red Deer, Alberta** (opening soon). Built as a scalable **Next.js 16 (App Router) full-stack app** so back-end features can be added later without refactoring.

**Positioning:** premium, modern, compassionate, trustworthy.
**Priority services:** Family Practice, Respirology, Child Psychiatry (plus Internal Medicine, Allied Health).

## Business goals

Build trust & credibility · strong local SEO · showcase doctors & services · drive appointment requests · educate patients.

## Phases

| Phase  | Scope                                                                                                                                                                                                                                             | Status                                  |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| 1      | Presentation site: Home, About, Doctors, Services, Book Appointment (redirect), Insurance, Patient Resources, Careers (redirect), Contact, FAQs, Privacy Policy + "coming soon" pages (Referrals, New Patients, Telemedicine, Community Programs) | **Done** (content placeholders pending) |
| Future | **Blog / News & Announcements** (CMS-driven dynamic content) — intentionally _not_ built in Phase 1 per client direction. The data-access layer (`src/features/*/api.ts`) is already async so a CMS can plug in.                                  | Planned                                 |
| Future | Back-end features (TanStack Query for server state, authenticated portals, etc.)                                                                                                                                                                  | Planned                                 |

## Critical constraints

1. **No patient health data is collected or stored on our infrastructure.** Booking, registration, referrals, careers applications and enquiries **link out** to the clinic's third-party platforms.
2. All outbound destinations live in **one config file**: `src/config/external-links.ts` (placeholders flagged `isPlaceholder: true`).
3. **No analytics, tracking, or data-capturing third-party embeds** without explicit sign-off (PIPEDA / Alberta HIA context).
   - Fonts are self-hosted via `next/font` (no runtime Google requests).
   - The Google Maps embed (Contact page) is the only third-party embed. It is **click-to-load** (nothing is sent to Google until the visitor opts in) and behind the `FEATURE_MAP_EMBED` flag.

## Compliance notes (to confirm with the clinic)

- **Testimonials:** CPSA advertising standards restrict physician testimonials. The section is behind `FEATURE_TESTIMONIALS` (on in development for design review) — **must be confirmed before production**.
- **Statistics band** (98% satisfaction etc.) uses placeholder figures for a clinic that has not opened — behind `FEATURE_STATS`; replace with verifiable numbers or disable.
- Avoid superlatives ("best", "leading") in copy.

## Placeholder inventory (replace before launch)

Full status of the 20 Nov 2026 client feedback (done / pending / blockers): [11-client-feedback-2026-11-20.md](11-client-feedback-2026-11-20.md). Round 2 (design system, logo, heroes, hours, scroll): [12-client-feedback-round-2.md](12-client-feedback-round-2.md).

| Item                                                                          | Location                                                                               |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 🚧 Logo (interim crop) + favicon (vector approximation)                       | `src/config/brand.ts`, `public/images/brand/`, `src/app/icon.svg`                      |
| Contact details (phone/fax/email) — address, hours, parking/access/transit ✅ | `src/config/contact.ts`                                                                |
| Third-party URLs (booking, wait-time widget, Google Business Profile)         | `src/config/external-links.ts`                                                         |
| Social profiles — hidden (empty list) until the clinic has accounts           | `src/config/navigation.ts` (`socialLinks`)                                             |
| Team headshots (real team in; initials shown until photos + consent arrive)   | `src/data/doctors.ts` (`photo`), `public/images/doctors/`                              |
| Service copy                                                                  | `src/data/services.ts`                                                                 |
| Testimonials (hidden — not required)                                          | `src/data/testimonials.ts`                                                             |
| Stats (hidden until 3 real figures)                                           | `src/data/pages/home.ts`                                                               |
| FAQs, fees, careers, resources, privacy policy                                | `src/data/faqs.ts`, `src/data/pages/*`, `src/data/careers.ts`, `src/data/resources.ts` |
| Downloadable forms (PDFs)                                                     | `public/documents/` + `file` field in `src/data/resources.ts`                          |
| Gallery photos (stock — Facility only)                                        | `public/images/gallery/` + `src/data/gallery.ts`                                       |
| Legal name (domain ✅ aureliamedical.ca — DNS not connected yet)              | `src/config/site.ts`, `NEXT_PUBLIC_SITE_URL`                                           |
