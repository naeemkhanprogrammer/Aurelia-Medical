# Feature — Medical Services

**Purpose:** explain each specialty, what it treats, and how to access it.
**Routes:** `/services` (overview), `/services/[slug]` (detail, statically generated).

## Components

| Component                                                | Location                        |
| -------------------------------------------------------- | ------------------------------- |
| `ServiceCard` (overview card)                            | `features/services/components/` |
| `FeatureCard` (compact card, home & "other services")    | `components/shared/`            |
| `StepList`, `CheckList`, `ProseBlock`, `EmergencyNotice` | `components/shared/`            |
| `PageHero`, `CtaBand`                                    | `components/sections/`          |
| `DoctorCard` (care team)                                 | `features/doctors/components/`  |

## Data

`data/services.ts` via `features/services/api.ts`. Each service has: `summary`, `overview[]`, `conditions[]`, `whoItsFor[]`, `whatToExpect[]`, `referralRequired`, `priority`, `order`, `icon`, `schemaSpecialties`. Copy: `data/pages/services.ts`.

Adding a service = add one object to `data/services.ts` (+ an icon name if new). Route, sitemap, nav cards, JSON-LD and booking options update automatically.

**Hiding a service:** set `hidden: true`. `features/services/api.ts` drops it everywhere (listings, home, detail route → 404, sitemap, JSON-LD, doctor/service cross-links). Hidden now (client feedback, 20 Nov 2026): **Respirology**, **Child Psychiatry**.

## State

None (fully server-rendered).

## UX

Detail page: hero with icon + booking CTA; overview; conditions checklist; 3-step "What to expect"; sidebar with audience, referral status card (referral-required vs book directly), emergency notice; care team; other services; CTA band.

## Accessibility / SEO

Section headings labelled; `BreadcrumbList` JSON-LD; title `<Service> in Red Deer`; description = summary.

## Redirects

`booking` with `service=<slug>`; the referral-info link to `/referrals` only shows while that route is listed (currently unlisted).

## Content (client feedback, 20 Nov 2026)

- Family Medicine and Internal Medicine: approved text kept. Family Medicine's "Register" step now says to call or visit the clinic (online registration is disabled).
- **Allied Health Services** = Nursing, Nutrition, Counselling, **Cosmetic injections (botulinum toxin)**. ⚠️ The clinic wrote "Botox"; we use neutral wording because "Botox" is a trademark and Health Canada restricts advertising of prescription drugs to the public — **clinic to confirm the wording**. Physiotherapy and respiratory therapy removed (not offered).

## TODO

⏳ Physician sign-off on all service copy (launch blocker); service photos (optional `image`).
