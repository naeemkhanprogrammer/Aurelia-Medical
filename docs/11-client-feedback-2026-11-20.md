# 11 — Client feedback (20 Nov 2026): status

Source: the clinic's completed "Website Content Guide" + brand files (`../Feedback 20 nov 2026/`).
Implemented in six commits on `main` (global → visibility → content → team → logo → QA).

## Done

| Area       | What changed                                                                                                                                                                                                                                                                                         | Where                                                                  |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Name       | "Aurelia Medical and Walk-in Clinic" everywhere (single source)                                                                                                                                                                                                                                      | `config/site.ts`                                                       |
| Hours      | Mon–Fri 9–4 · Sat 9–1 · Sun + stat holidays closed · "Urgent care by phone during clinic hours"                                                                                                                                                                                                      | `config/contact.ts`                                                    |
| Visit info | Parking, accessibility, 3 transit stops                                                                                                                                                                                                                                                              | `config/contact.ts`                                                    |
| Hidden     | Social links, stats band, testimonials, Careers + Community Programs pages (404), Referrals page (unlisted: live, noindex, out of all nav), registration / eReferral / careers / enquiry / newsletter / video platforms, Respirology + Child Psychiatry, 2 PDFs, Gallery "Patient Care" + "Our Team" | see docs/05 § Hidden routes, `externalLinks.*.enabled`, `hidden` flags |
| Content    | Home hero + trust points, About Us, Allied Health, booking, insurance, 8 FAQs, New Patients, Telemedicine (phone only), Privacy Policy wording                                                                                                                                                       | `data/**`                                                              |
| Team       | Dr. Saima Tehsin, Dr. Basma Salman, Tabitha Williams NP, Bryttani Kendall (Clinic Manager); "Our Team" label; staff role + yes/no/N/A accepting                                                                                                                                                      | `data/doctors.ts`, docs/features/doctors.md                            |
| Logo       | Interim horizontal lockup cropped from the brand board                                                                                                                                                                                                                                               | `config/brand.ts`, docs/03 § Logo                                      |

## Decisions applied

| #   | Decision      | Applied                                                                                                   |
| --- | ------------- | --------------------------------------------------------------------------------------------------------- |
| 1   | Phone number  | One placeholder in `config/contact.ts`; no number in copy. Clinic to choose 403-222-5555 or 403-356-0222. |
| 2   | Tabitha's bio | Rewritten in the present tense.                                                                           |
| 3   | Careers       | Hidden (404) and removed from main, mobile and footer nav.                                                |
| 4   | Team label    | "Our Team"; URL stays `/doctors`.                                                                         |
| 5   | Telemedicine  | Phone appointments only; video platform link disabled.                                                    |
| 6   | "Botox"       | "Cosmetic injections (botulinum toxin)" — ⚠️ clinic to confirm.                                           |
| 7   | Walk-in hours | None added; TODO in `config/contact.ts` — ask the clinic whether walk-in hours differ.                    |

## ⏳ Pending from the clinic (placeholders in place)

| Item                                                                 | Placeholder                                                                                          |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Phone, fax, email                                                    | `config/contact.ts`                                                                                  |
| Online booking link                                                  | `externalLinks.booking` (`isPlaceholder: true`)                                                      |
| Wait-time / walk-in widget                                           | `externalLinks.waitTimes` (disabled); home clinic-hours card is the reserved slot                    |
| Google Business Profile link                                         | `externalLinks.googleBusinessProfile` (disabled); also refine `contact.geo` + `map.embedUrl` from it |
| New patient guide, medical history form, records release form (PDFs) | `data/resources.ts` — shown as "Coming soon" until `file` is set                                     |
| Real photos (facility, team, headshots) + written consent            | `data/gallery.ts` (stock Facility photos), `data/doctors.ts#photo`                                   |
| Privacy Officer name/title/email, legal approver + date              | `data/pages/privacy-policy.ts`                                                                       |
| Stats (physicians, patients served, wait time)                       | `data/pages/home.ts#stats` — then `FEATURE_STATS=true`                                               |
| Team / facility photo for About                                      | `data/pages/about.ts`                                                                                |
| Telemedicine "how to prepare" copy                                   | `data/pages/progressive.ts`                                                                          |
| Tabitha's credentials and accepting-patients status                  | `data/doctors.ts`                                                                                    |

## 🚧 Launch blockers

1. Real logo files (horizontal SVG + transparent PNG, icon, favicon package).
2. Phone number and/or booking link — every Book / Call button needs a real destination.
3. Privacy Policy legal review (HIA, PIPA, PIPEDA).
4. Physician sign-off on services and FAQ answers.
5. Stock gallery photos replaced with real photos (with consent).

## Before deploying

- Vercel production env: `FEATURE_STATS` and `FEATURE_TESTIMONIALS` must be unset or `false` (an old `true` overrides the new defaults).
- Set `NEXT_PUBLIC_SITE_URL=https://aureliamedical.ca` only once the domain resolves.
