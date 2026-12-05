# 03 — Design system

Visual direction: layout skeleton from the approved homepage mock (split intro/grid sections, rounded hero panel, overlapping booking bar, stats rings, doctor carousel, CTA band, navy footer), colours & type from the **Aurelia brand guide**.

## Colour — one place to re-theme

`src/styles/tokens.css` has three layers:

1. **Brand primitives** (the only hex values in the codebase)
   | Token                 | Value     | Brand name     |
   | --------------------- | --------- | -------------- |
   | `--brand-primary`     | `#0B2346` | Midnight Navy  |
   | `--brand-accent`      | `#C9A14A` | Royal Gold     |
   | `--brand-accent-soft` | `#E6D3A3` | Champagne Gold |
   | `--brand-canvas`      | `#F8F7F3` | Soft Ivory     |
2. **Derived scales** — `--primary-50…950`, `--accent-50…800` computed with `color-mix(in oklab, …)`.
3. **Semantic tokens** — `canvas`, `surface`, `surface-muted`, `foreground`, `heading`, `muted-foreground`, `primary`, `accent`, `accent-ink`, `inverse*`, `border`, `ring`…

**Change `--brand-primary` and the whole site (buttons, hero, footer, borders, shadows, focus rings) updates.** Components only use semantic utilities (`bg-primary`, `text-muted-foreground`), never hex values. The default Tailwind palette is removed (`--color-*: initial`) so off-brand colours can't creep in.

Multiple themes later: add `[data-theme="x"] { --brand-primary: …; }` overriding layer 1 only.

`src/config/theme.ts` mirrors the primitives for places CSS can't reach (browser `theme-color`, favicon). Keep in sync.

### Contrast rules (WCAG AA)

- Gold (`accent`) on ivory is only ~2.1:1 → **never use for text on light backgrounds.** Use `text-accent-ink` (darkened gold, ≥4.5:1).
- Gold on navy ≈ 6.7:1 ✓ — fine for text/buttons on inverse surfaces.
- Button pairs: `primary` (navy/ivory), `accent` (gold/navy).

## Typography — one shared type scale

| Role            | Font                   | Utility                               |
| --------------- | ---------------------- | ------------------------------------- |
| Headings / logo | Cormorant Garamond 600 | automatic on h1–h4, or `font-heading` |
| Body / UI       | Montserrat             | `font-sans` (default)                 |

**Every font size, line-height, weight and letter-spacing comes from `src/styles/tokens.css` § Typography** (`--type-*`). `globals.css` resets Tailwind's default `text-*`, `font-weight-*` and `leading-*` scales and maps only these tokens, so ad-hoc sizes (`text-sm`, `text-[13px]`) don't exist. Change a token → the whole site updates.

| Utility         | Use                                                                                             |
| --------------- | ----------------------------------------------------------------------------------------------- |
| `text-display`  | Home hero headline only                                                                         |
| `text-h1`       | Inner-page hero titles (one per page)                                                           |
| `text-h2`       | Section headings                                                                                |
| `text-h3`       | Card / sub-section headings (serif)                                                             |
| `text-h4`       | Small serif headings (doctor card names)                                                        |
| `text-title`    | Sans card titles (feature cards, steps, values, contacts)                                       |
| `text-lead`     | Hero-banner paragraphs (inner-page hero, CTA band), contact values                              |
| `text-prose`    | Content paragraphs: section intros, prose blocks, mission/vision (one step below the hero text) |
| `text-body`     | Default paragraph (also the `<body>` default)                                                   |
| `text-body-sm`  | Secondary text, nav links, card descriptions, lists                                             |
| `text-caption`  | Fine print, meta, notes                                                                         |
| `text-label`    | Small uppercase labels (pair with `uppercase`)                                                  |
| `text-eyebrow`  | Section eyebrows                                                                                |
| `text-button`   | Buttons (via `buttonVariants`)                                                                  |
| `text-micro`    | Tiny pill labels ("Today")                                                                      |
| `text-monogram` | Avatar initials                                                                                 |

`tests/e2e/design-system.spec.ts` fails if any visible text on a page uses a size outside this scale, or a standard button deviates from the button tokens.

**Paragraph alignment:** every `<p>` is justified with automatic hyphenation (`--paragraph-align: justify`, `--paragraph-hyphens: auto` in `tokens.css`, applied in `globals.css` base styles; client feedback Dec 2026). The last line stays left-aligned; `text-center` and other alignment utilities still override it. **Phones (< 640 px):** left-aligned without hyphenation (the phone token block) — justified ~300 px columns left large word gaps. **Short card captions** (`FeatureCard`, document list, `DoctorCard` title/credentials/meta lines) are `text-start` everywhere — 1–2-line labels justify into gaps.

Weights (`font-normal/medium/semibold/bold`) and line-heights (`leading-none/tight/snug/normal/relaxed`) map to `--type-weight-*` / `--type-leading-*` tokens. Base styles give h1–h4 and `<body>` their scale sizes even without a class. Highlight words render in italic accent (`<HighlightedText>`).

## Spacing, radii, elevation, layout

- Spacing: Tailwind's 0.25rem scale for component internals. **Vertical page rhythm is token-driven** (`tokens.css` § 6 Spacing) — change one value and every page follows:

  | Token                  | Utility                                   | Used by                                                                                                                  |
  | ---------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
  | `--space-section`      | `section-y` (`<Section>` default)         | every standard section (~40 px mobile → ~62 px desktop)                                                                  |
  | `--space-section-sm`   | `section-y-sm` (`<Section spacing="sm">`) | compact bands (stats, CTA band)                                                                                          |
  | `--space-hero-y`       | `py-hero-y` / `pt-hero-y`                 | CTA band                                                                                                                 |
  | `--space-hero-top`     | `pt-hero-top`                             | home hero top padding (~32 px mobile → ~38 px desktop)                                                                   |
  | `--space-hero-stack`   | `mt-hero-stack`                           | gaps between home-hero blocks (title → description → controls → buttons → trust points)                                  |
  | `--hero-visual-size`   | `lg:max-w-hero-visual`                    | home hero logo graphic width (22 rem; 17 rem on short desktop screens)                                                   |
  | `--space-hero-inner-y` | `py-hero-inner-y`                         | inner-page hero panel (`PageHero`, ~24 px mobile → ~29 px desktop)                                                       |
  | `--space-after-hero`   | (CSS rule, `[data-page-hero] + section`)  | top padding of the first section after an inner-page hero (~20 px mobile → ~28 px desktop); other section gaps unchanged |
  | `--space-hero-overlap` | `-mt-hero-overlap`                        | how far the home clinic-hours card overlaps the hero                                                                     |
  | `--space-hero-gap`     | (in `pb-hero-bottom`)                     | gap between hero content and the overlapping card                                                                        |

  Home hero bottom padding = overlap + gap (`pb-hero-bottom`), so there is no empty band above the card. A `(min-width: 64rem) and (max-height: 56.25rem)` block (≤ 900 px tall) in `tokens.css` overrides the home-hero tokens on short desktop screens (see docs/features/home.md § First-screen fit).

- **Card grid** (`card-grid` utility, tokens `--card-grid-max-cols` 4, `--card-grid-min` 10 rem, `--card-grid-gap`): at most 4 cards per row, and the columns always stretch to the full width — 3 cards share the row in thirds, 4 make one full row, a 5th wraps to the next row. Narrow screens fall back to fewer columns (2 on phones). Used by every `FeatureCard` grid: home Services and Patient Resources sections, the Patient Resources page's Quick links and the "Other services" list on service pages. (Profile/photo grids such as the team directory keep fixed columns, so a single card never stretches full width.)
- Container: `container-site` (max 80rem, fluid gutters).
- Radii: `rounded-sm/md/lg/xl/2xl` (0.5 → 2rem). Cards `xl`, hero panels `2xl`, buttons `full`.
- Shadows (navy-tinted): `shadow-xs`, `shadow-card`, `shadow-raised`, `shadow-floating`.
- Decorative navy backdrop: `bg-inverse-glow`.

## Components

| Primitive                              | File               | Variants                                                                                    |
| -------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------- |
| Button / ButtonLink / `buttonVariants` | `ui/button.tsx`    | primary, accent, outline, outline-inverse, soft, ghost, link · **one size** (`md`) + `icon` |
| Card                                   | `ui/card.tsx`      | default, flat, muted, inverse · interactive · padding                                       |
| Badge                                  | `ui/badge.tsx`     | accent, primary, success, inverse, neutral                                                  |
| Eyebrow                                | `ui/eyebrow.tsx`   | default, inverse                                                                            |
| Select                                 | `ui/select.tsx`    | native select, styled                                                                       |
| Accordion                              | `ui/accordion.tsx` | native `<details>`, optional exclusive group                                                |
| Icon                                   | `ui/icon.tsx`      | name-based registry (`constants/icons.ts`)                                                  |

Shared: `Logo`/`LogoMark` (placeholder), `ExternalLink`, `BookingLink`, `PhoneLink`, `SectionHeading`, `FeatureCard`, `Carousel`, `Reveal`, `ProgressRing`, `StepList`, `CheckList`, `EmergencyNotice`, `ProseBlock`, `JsonLd`.
Also: `CtaButton` (renders a content-defined `CtaLink`), `InfoCard`.
Sections: `PageHero`, `SplitSection`, `CtaBand`, `ProgressivePage`, `LegalDocument`.

**Inner-page hero (`PageHero`)** — one shared design for every inner page: navy panel with **title (`text-h1`) + paragraph (`text-lead`) only**. No visual breadcrumb and no eyebrow (client feedback round 2); `intro.eyebrow` in page data is ignored here. Optional `children` (CTA buttons / badges) and `aside` (e.g. doctor avatar). On a team profile the role (e.g. "Family Physician") moves into the badge row.

## Buttons — one standard size

All buttons (actions, links styled as buttons, external hand-offs, CTAs, carousel arrows) use `buttonVariants`. There is **one size**, modelled on the navbar "Book Appointment" button: height `--button-height`, horizontal padding `--button-padding-x`, type `text-button` (all in `tokens.css`). `size="icon"` is a square of the same height. Only colour variants differ. Don't add per-call-site heights, paddings or font sizes.

## Logo

**Which logo renders is one line:** `logoSource` in `src/config/brand.ts`.

| `logoSource`         | Renders                                                                                                                                |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `"lockup"` (current) | Code-built **horizontal logo** (`LogoLockup` in `components/shared/logo.tsx`)                                                          |
| `"image"`            | The file in `brandAssets.logo` — today `public/images/brand/logo.jpeg` (stacked, navy background); later the designer's horizontal SVG |

**Horizontal lockup** (client feedback, Nov 2026 — the JPEG's tagline rendered ~2–3 px tall in the header):

- Vector `LogoMark` · thin gold divider · "AURELIA" in Cormorant Garamond SemiBold over "— MEDICAL AND WALK-IN CLINIC —" in Montserrat with gold rules, following the brand board's "03 Horizontal logo". "AURELIA" (~23 px in the header, `--logo-wordmark-ratio` 0.72) is centred above the tagline with fixed tracking (`--logo-wordmark-tracking`) — not stretched to the tagline width (client: the stretched version looked too airy). Text comes from `brandWordmark`.
- **No background.** Colours by surface (`tone`): `default` (white header, mobile menu) — gold mark/rules, navy wordmark, dark-gold (`accent-ink`) tagline for legibility on white; `inverse` (navy footer) — all gold, as on the board.
- **Tokens** (`tokens.css` § 7 Logo): `--logo-size-sm/md/lg` (wordmark size per placement: mobile menu / header / footer), `--logo-mark-ratio`, `--logo-wordmark-ratio` ("AURELIA" size, 0.72), `--logo-wordmark-weight` (Bold 700 — Cormorant 700 is loaded for the wordmark only, to match the approved artwork's heavier strokes), `--logo-wordmark-stroke` (extra stroke in the wordmark's own colour via `-webkit-text-stroke` + `paint-order: stroke fill`, wordmark only; set to `0` to revert), `--logo-tagline-ratio`, `--logo-tagline-min` (tagline never below ~9.5 px), `--logo-tagline-tracking`, `--logo-wordmark-tracking`. Styles: `.logo-lockup` in `globals.css`.
- Accessible: the lockup is `role="img"` with the clinic name; its letters are hidden from screen readers.
- **Phones** (`tokens.css` mobile blocks): 384–639 px the header/menu lockup shrinks to 1.75 rem and the footer one to 2 rem; **below 384 px the tagline is hidden** (mark + "AURELIA" only, wordmark ratio 0.9) so the header fits down to 320 px with no horizontal scroll (e2e-checked at 320/360/390).
- Header fit: the lockup is ~300 px wide (the JPEG was ~100 px), so the desktop nav links use `px-2.5` / `gap-0.5` (`2xl:gap-2`) and the header row `gap-4`. That leaves ~15 px of slack in the 1280 px header container; `design-system.spec.ts` fails if the logo + nav + Book button stop fitting.
- It is a recreation, not the designer's artwork: letterforms and the mark may differ slightly. Swap to the real SVG via `logoSource = "image"` + `brandAssets.logo` when supplied.

**Metallic gold gradient (client feedback, Dec 2026):** `LogoMark` paints its fills and strokes with an SVG `<linearGradient>` (diagonal, champagne `--logo-gold-highlight` → royal gold `--logo-gold` → deep gold `--logo-gold-shadow` = `--brand-accent-deep` #9A7B2E), approximating the approved artwork. Each instance gets a unique gradient id (`useId`). The A's left leg was thickened to match the artwork's weight. The OG image uses the same gradient (`themeMeta.accentDeep`, kept in sync).

**`LogoMark`** (vector of the mark, geometry in `brandAssets`'s neighbour `logoMark`) is also the home-hero graphic, the watermarks and the OG image. `src/app/icon.svg` is still the old favicon approximation. Still needed from the client: horizontal logo SVG, icon SVG, favicon package.

## Imagery

At the client's request, the doctor directory and gallery currently use **free Unsplash stock photos** for a realistic preview (licence records in each `credit` field). They must be replaced with the clinic's own photography before launch. The hero still uses the branded composition (`HeroVisual`); `DoctorAvatar` falls back to a monogram when a doctor has no `photo`. Supplying `hero.image` or `doctor.photo` in data switches to `next/image` automatically.
