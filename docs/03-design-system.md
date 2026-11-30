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

| Utility         | Use                                                       |
| --------------- | --------------------------------------------------------- |
| `text-display`  | Home hero headline only                                   |
| `text-h1`       | Inner-page hero titles (one per page)                     |
| `text-h2`       | Section headings                                          |
| `text-h3`       | Card / sub-section headings (serif)                       |
| `text-h4`       | Small serif headings (doctor card names)                  |
| `text-title`    | Sans card titles (feature cards, steps, values, contacts) |
| `text-lead`     | Section intros, inner-hero paragraphs, contact values     |
| `text-body`     | Default paragraph (also the `<body>` default)             |
| `text-body-sm`  | Secondary text, nav links, card descriptions, lists       |
| `text-caption`  | Fine print, meta, notes                                   |
| `text-label`    | Small uppercase labels (pair with `uppercase`)            |
| `text-eyebrow`  | Section eyebrows                                          |
| `text-button`   | Buttons (via `buttonVariants`)                            |
| `text-micro`    | Tiny pill labels ("Today")                                |
| `text-monogram` | Avatar initials                                           |

`tests/e2e/design-system.spec.ts` fails if any visible text on a page uses a size outside this scale, or a standard button deviates from the button tokens.

Weights (`font-normal/medium/semibold/bold`) and line-heights (`leading-none/tight/snug/normal/relaxed`) map to `--type-weight-*` / `--type-leading-*` tokens. Base styles give h1–h4 and `<body>` their scale sizes even without a class. Highlight words render in italic accent (`<HighlightedText>`).

## Spacing, radii, elevation, layout

- Spacing: Tailwind's 0.25rem scale for component internals. **Vertical page rhythm is token-driven** (`tokens.css` § 6 Spacing) — change one value and every page follows:
  | Token                                                                                                  | Utility                                   | Used by                                                                                                                  |
  | ------------------------------------------------------------------------------------------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
  | `--space-section`                                                                                      | `section-y` (`<Section>` default)         | every standard section (~40 px mobile → ~62 px desktop)                                                                  |
  | `--space-section-sm`                                                                                   | `section-y-sm` (`<Section spacing="sm">`) | compact bands (stats, CTA band)                                                                                          |
  | `--space-hero-y`                                                                                       | `py-hero-y` / `pt-hero-y`                 | CTA band                                                                                                                 |
  | `--space-hero-top`                                                                                     | `pt-hero-top`                             | home hero top padding (~32 px mobile → ~38 px desktop)                                                                   |
  | `--space-hero-stack`                                                                                   | `mt-hero-stack`                           | gaps between home-hero blocks (title → description → controls → buttons → trust points)                                  |
  | `--hero-visual-size`                                                                                   | `lg:max-w-hero-visual`                    | home hero logo graphic width (22 rem; 18.5 rem on short desktop screens)                                                 |
  | `--space-hero-inner-y`                                                                                 | `py-hero-inner-y`                         | inner-page hero panel (`PageHero`, ~24 px mobile → ~29 px desktop)                                                       |
  | `--space-after-hero`                                                                                   | (CSS rule, `[data-page-hero] + section`)  | top padding of the first section after an inner-page hero (~20 px mobile → ~28 px desktop); other section gaps unchanged |
  | `--space-hero-overlap`                                                                                 | `-mt-hero-overlap`                        | how far the home clinic-hours card overlaps the hero                                                                     |
  | `--space-hero-gap`                                                                                     | (in `pb-hero-bottom`)                     | gap between hero content and the overlapping card                                                                        |
  | Home hero bottom padding = overlap + gap (`pb-hero-bottom`), so there is no empty band above the card. |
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

- **Current logo (client file, 26 Nov 2026):** `public/images/brand/logo.jpeg` — the stacked **primary logo** ("Aurelia — Medical and Walk-in Clinic"), 518 × 323 JPEG on a navy background. Configured in `src/config/brand.ts` (`brandAssets.logo`, alt = `siteConfig.name`) and rendered by `<Logo size="sm|md|lg">` with `next/image` (AVIF/WebP, preloaded in the header) in the header (`md`), mobile menu (`sm`) and footer (`lg`). Heights are set in `components/shared/logo.tsx`.
- ⚠️ **Known limitations of the JPEG** (flagged to the client):
  - No transparency — it renders as a rounded navy badge on the light header.
  - Its navy (`#021B37`) is darker than the brand navy (`#0B2346`), so on the navy footer the badge edge is visible as a slightly darker rectangle.
  - Stacked layout + 518 px width: at header height the "Medical and Walk-in Clinic" line is very small.
  - **Ask:** the horizontal logo as SVG (or transparent PNG @2×) in the gold/white version, plus the icon (SVG) and favicon package.
- **`LogoMark`** (`components/shared/logo.tsx`) is a hand-drawn **vector** of the new mark (serif A, heartbeat baseline, open arc) that follows design tokens (`currentColor`). It is the home-hero graphic and all decorative watermarks; the OG image uses the same paths. It was traced by eye from the JPEG — replace it with the client's real icon SVG when supplied (`src/app/icon.svg` is still the old favicon approximation).
- The site name is **"Aurelia Medical and Walk-in Clinic"** (`siteConfig.name`); the OG image wordmark comes from `brandWordmark` in `src/config/brand.ts`.

## Imagery

At the client's request, the doctor directory and gallery currently use **free Unsplash stock photos** for a realistic preview (licence records in each `credit` field). They must be replaced with the clinic's own photography before launch. The hero still uses the branded composition (`HeroVisual`); `DoctorAvatar` falls back to a monogram when a doctor has no `photo`. Supplying `hero.image` or `doctor.photo` in data switches to `next/image` automatically.
