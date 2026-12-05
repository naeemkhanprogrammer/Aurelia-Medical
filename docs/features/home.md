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

## Hero carousel (Nov 2026)

The hero **text** (eyebrow, title with gold highlight, description) is a 4-slide carousel; the CTA buttons, trust points, logo graphic and info badges stay fixed.

- **Data:** `data/pages/home.ts#hero.slides` (`HeroSlide`: `eyebrow`, `titleLines`, `highlight`, `description`) + `heroCarouselContent` (labels). Slide 1 = the confirmed hero copy; ⚠️ slides 2–4 are placeholder copy drawn from confirmed site content — **clinic to review/approve**.
- **Component:** `features/home/components/hero-carousel.tsx` (client). Embla (`embla-carousel-react` + `embla-carousel-autoplay`, pinned 8.6.0) moves the slides (loop, swipe/drag on touch and mouse); `motion` fades/lifts the title and paragraph of the slide that becomes active.
- **Autoplay:** every 4 s (`heroCarouselContent.autoplayDelay`); pauses while hovered, while focus is inside and when the tab is hidden (resumes when they end). **Any interaction — clicking a dot, swiping/dragging or ←/→ — stops autoplay for the rest of the visit** (this is the WCAG 2.2.2 pause mechanism; the pause/play button was removed at the client's request). **Reduced motion:** no autoplay and no text animation.
- **A11y:** `role="region"` + `aria-roledescription="carousel"`, each slide `role="group"` + `aria-roledescription="slide"` + "n of 4"; slide text is `aria-live="polite"` only while paused; dots are buttons ("Show slide n", `aria-current` on the active one, 24 px targets); ←/→ keys move between slides when focus is in the carousel. Slide 1's title is the page's only `<h1>`; other slide titles are styled `<p>`.
- **No layout shift:** slides sit side by side in a flex row, so the viewport always has the height of the tallest slide (inactive slides stay in layout, just invisible). The first slide renders without an entrance animation (good LCP).
- **Tests:** `tests/e2e/hero-carousel.spec.ts` (dots, interaction stops autoplay, keyboard, stable height, reduced motion).

## First-screen fit (Nov 2026)

At 1440×900 the hero **and** the whole clinic-hours card are visible without scrolling (card ends at ~838 px; e2e-tested). Achieved with tokens only: `--type-display` max 3.25 rem (~51 px at 1440), `--space-hero-top`, `--space-hero-stack` and a smaller `--space-hero-gap` — hero panel 619 → 518 px. Also fits 1536×864 and 1920×1080. **Short desktop screens (≤ 864 px tall, ≥ 1024 px wide — e.g. 1366×768, 1280×800, 1536×864):** a height media query in `tokens.css` compacts the hero (title 2.25 rem, tighter `--space-hero-top/stack/gap`) and shrinks the logo graphic (`--hero-visual-size` 22 → 18.5 rem) so the card ends at ~763 px. The graphic alone couldn't do it — at those sizes the text column, not the graphic, sets the hero height. Screens 900 px+ tall are unaffected. Pure CSS, so no layout jump. e2e-tested at 1440×900, 1366×768 and 1280×800.

**Taller wait-time slot (Dec 2026, client request):** the slot's 20 rem min-height makes the card ~429 px tall (was ~330). The short-desktop block now covers screens up to 900 px tall (`max-height: 56.25rem`, so 1440×900 gets it too) with title 2.125 rem, `--space-hero-top` 1 rem and graphic 17 rem. Card bottom: 846 px at 1440×900 and 1536×864 (fits); 1280×800 ends 46 px below the fold and 1366×768 78 px below. The clinic accepted that in exchange for the taller slot. On those two the hours tiles (bottom at ~602 px) stay on the first screen. e2e: whole card at 1440×900 and 1536×864, tiles at 1366×768 and 1280×800.

## Services & Patient resources cards

Both sections use the shared `card-grid` utility (docs/03 § Spacing, layout): max 4 cards per row, columns stretch to fill the full width whatever the count (3 services today → three equal columns; more services wrap after 4). No per-count code — add a service or resource in data and the grid adapts.

## Mobile hero & clinic-hours card (phones, < 640 px)

- Mobile tokens in `tokens.css`: `--type-display` 1.75 rem, tighter `--space-hero-top/stack/gap`; description `text-body-sm`; the trust-points row and the secondary "Meet our team" button are hidden below `sm` (shown from tablet up; the hours card right below has its own Book + Call buttons). The clinic-hours card therefore starts ~450 px from the top on a 390 px phone (was ~615 px).
- Hours card on phones: tighter padding/gaps (and tiles `py-3`) so the first day tile with its full times shows at 390×660, and the view toggle sits under the open/closed status (a second `HoursViewToggle`, `sm:hidden`; the tablet/desktop one in the right column is `hidden sm:flex` — same shared state, the hidden one is out of the accessibility tree), so heading, status and toggle show on the first screen.
- Tablet and desktop are unchanged.

## Time format (client feedback, Dec 2026)

All clinic times read **"9:00 AM"** (uppercase AM/PM, no periods): day tiles, the "Opens … / Closes …" status, footer, Contact and Booking lists. One formatter (`formatTime` in `lib/format.ts`, labels `uiStrings.timeSuffix`); ranges read "9:00 AM – 4:00 PM" (tiles keep a screen-reader-only "to").

## Clinic-hours card layout (client feedback, Dec 2026)

- **Left — all the hours:** clock + "Clinic hours" with the Mon–Fri / Each day toggle beside it (wraps under it on narrow screens) → open/closed status + time-zone note → compact day tiles (grouped: 2 across on phones, 3 from tablet up; per-day: 2 / 4 across) → **Call** button. One toggle for every screen size (the phone-only duplicate is gone).
- **Right — wait-time widget slot** (`features/clinic-hours/components/wait-time-widget.tsx`), driven by `src/config/wait-time-widget.ts`: `mode: "placeholder"` (tidy "coming soon" panel, copy in `data/clinic-hours.ts#waitTimes`), `"embed"` (renders the provider's iframe, e.g. Medimap, from `embedUrl`) or `"hidden"` (hours span the full card). To go live: set `embedUrl`, `mode: "embed"` and add the provider's origin to `frame-src` in `next.config.ts` (CSP). **Height:** `waitTimeWidget.height` (20 rem, client request Dec 2026) is the single source — exposed as `--wait-time-height` on the slot; the placeholder uses it as its desktop `min-height` (it can still grow with the hours column) and the iframe as its height at every size. On phones the placeholder keeps its natural height. The hours column stays top-aligned, so the extra row height sits below the Call button.
- The card no longer has a "Book Appointment" button (it is in the hero, header and CTA band).
- Phones: the widget slot stacks below the hours; the first day tile stays on the first screen (e2e).

## Hero visual badges

The two floating info cards on the hero graphic (`VisualBadge` in `hero-visual.tsx`) share one fixed width (`w-64`), so they are the same size, and sit inside the graphic (top-left / bottom-right, symmetric) so the lower one never overlaps the clinic-hours card (client feedback, Dec 2026).
