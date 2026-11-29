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

Weights (`font-normal/medium/semibold/bold`) and line-heights (`leading-none/tight/snug/normal/relaxed`) map to `--type-weight-*` / `--type-leading-*` tokens. Base styles give h1–h4 and `<body>` their scale sizes even without a class. Highlight words render in italic accent (`<HighlightedText>`).

## Spacing, radii, elevation, layout

- Spacing: Tailwind's 0.25rem scale. Section rhythm: `section-y`, `section-y-sm` utilities.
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

Shared: `Logo`/`LogoMark` (placeholder), `ExternalLink`, `BookingLink`, `PhoneLink`, `SectionHeading`, `FeatureCard`, `Carousel`, `Reveal`, `ProgressRing`, `Breadcrumbs`, `StepList`, `CheckList`, `EmergencyNotice`, `ProseBlock`, `JsonLd`.
Also: `CtaButton` (renders a content-defined `CtaLink`), `InfoCard`.
Sections: `PageHero`, `SplitSection`, `CtaBand`, `ProgressivePage`, `LegalDocument`.

## Buttons — one standard size

All buttons (actions, links styled as buttons, external hand-offs, CTAs, carousel arrows) use `buttonVariants`. There is **one size**, modelled on the navbar "Book Appointment" button: height `--button-height`, horizontal padding `--button-padding-x`, type `text-button` (all in `tokens.css`). `size="icon"` is a square of the same height. Only colour variants differ. Don't add per-call-site heights, paddings or font sizes.

## Logo

- **Interim logo (20 Nov 2026):** `public/images/brand/logo-horizontal.png` (582 × 152) — the **horizontal lockup** cropped from the client's brand-guidelines board (`Aurelia_Approved_Print_Digital_Master_PNG_Matched.png`, panel "03 Horizontal logo", the board's recommended header version). It reads "Aurelia — Medical and Walk-in Clinic" and keeps the board's navy background, so it shows as a rounded navy badge on light surfaces and blends into navy ones (footer). Medium resolution — acceptable only until the real files arrive.
- Configured in `src/config/brand.ts` (`brandAssets.logo`, alt = `siteConfig.name`) and rendered by `<Logo size="sm|md|lg">` with `next/image` (AVIF/WebP, preloaded in the header). Heights: `sm` 40 px (mobile drawer), `md` 44 → 48 px (header), `lg` 64 px (footer).
- The old stacked "Aurelia Medical Clinic" files were removed (wrong name).
- `LogoMark` (vector approximation) is kept only for decorative watermarks; `src/app/icon.svg` is still the interim favicon.
- 🚧 **Launch blocker:** the client must supply the real **horizontal logo** (true SVG + transparent PNG, white/gold version), the **icon** (SVG + PNG) and the **favicon package**. Then: drop the files in `public/images/brand/`, update `brandAssets.logo` (`src`, `width`, `height`), replace `src/app/icon.svg` / add `apple-icon.png`, and remove the badge rounding if the new file is transparent.
- The site name is **"Aurelia Medical and Walk-in Clinic"** (`siteConfig.name`); the OG image wordmark comes from `brandWordmark` in `src/config/brand.ts`.

## Imagery

At the client's request, the doctor directory and gallery currently use **free Unsplash stock photos** for a realistic preview (licence records in each `credit` field). They must be replaced with the clinic's own photography before launch. The hero still uses the branded composition (`HeroVisual`); `DoctorAvatar` falls back to a monogram when a doctor has no `photo`. Supplying `hero.image` or `doctor.photo` in data switches to `next/image` automatically.
