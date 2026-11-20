# Feature — Progressive ("coming soon") pages

**Routes:** `/referrals`, `/new-patients`, `/telemedicine`, `/community-programs`

> `/community-programs` is **hidden** (404); `/referrals` is **unlisted** — live and `noindex`, but linked from nowhere (client feedback, 20 Nov 2026). See docs/05-routing.md § Hidden routes. Its copy still describes Respirology / Child Psychiatry referrals and needs updating before it is re-published.
> **Purpose:** ship the essentials now (what it is + the action patients/providers need), with full content later.

## Template

`ProgressivePage` (`components/sections/progressive-page.tsx`): hero with primary/secondary CTAs (`CtaButton` renders internal, external-platform or phone CTAs from data) → status badge → intro → 3 highlight cards → notice → emergency notice.

## Data model

`ProgressivePageContent` (`types/content.ts`), instances in `data/pages/progressive.ts`:
`seo`, `published`, `hero`, `statusLabel`, `intro[]`, `highlights[]`, `actions: CtaLink[]`, `noticeTitle`, `notice`.

## SEO behaviour

`published: false` ⇒ page has `noindex` and is excluded from the sitemap (thin content shouldn't be indexed). Flip to `true` when final copy is in — sitemap and robots update automatically.

## Redirects

| Page               | Primary action                                                                                   |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| Referrals          | `externalLinks.referral` (eReferral) + phone — eReferral disabled (referrals go through the EMR) |
| New Patients       | phone (online registration disabled — done by phone / in clinic)                                 |
| Telemedicine       | `externalLinks.telemedicine` + booking                                                           |
| Community Programs | `externalLinks.newsletter` (disabled)                                                            |

## Out of scope

Blog / News & Announcements — future CMS phase (not scaffolded, per client).

## Disabled external actions

Every `externalLinks` entry has `enabled`. An `external` CTA whose platform is disabled renders nothing (`CtaButton`), so a page never shows a button for a platform the clinic doesn't use. Disabled now: `patientRegistration`, `referral`, `careers`, `enquiries`, `newsletter`.

## Content (client feedback, 20 Nov 2026)

- **New Patients:** register by calling or visiting the clinic; bring health card, photo ID, medication list (preferable); family physicians are accepting new patients. Actions: call the clinic + FAQs.
- **Telemedicine:** **phone appointments only** for now (no video platform — `externalLinks.telemedicine.enabled = false`). Suitable for some follow-ups and prescription renewals. Actions: book + call. ⏳ "How to prepare" copy pending.
