# 12 — Client feedback round 2 (Nov 2026): status

Source: client review of the preview (home hero, about hero and clinic-hours screenshots). One commit per area on `main`.

| Area               | What changed                                                                                                                                                                                                  | Where / docs                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| A. Design system   | One token-driven type scale (`--type-*`) and one standard button size (`--button-height`, `--button-padding-x`, `text-button`); Tailwind's default text/weight/leading scales reset; every component migrated | `styles/tokens.css`, `styles/globals.css`, `ui/button.tsx`, docs/03 § Typography, § Buttons |
| B. Logo            | Header, mobile menu, footer use `public/images/brand/logo.jpeg`; `LogoMark` redrawn as a vector of the new mark (hero graphic, watermarks, OG image)                                                          | `config/brand.ts`, `shared/logo.tsx`, docs/03 § Logo                                        |
| C. Home hero       | Headline on two lines (390–1920 px), sub-paragraph `text-body`, mobile hero 912 → 592 px (graphic hidden below `sm`)                                                                                          | docs/features/home.md § Hero layout                                                         |
| D. Inner-page hero | Title + paragraph only on every inner page (no breadcrumb, no eyebrow); BreadcrumbList JSON-LD kept                                                                                                           | `sections/page-hero.tsx`, docs/03, docs/06                                                  |
| E. Clinic hours    | Stat-holiday card removed (now a note); per-day view; temporary toggle on the home card, footer and Contact page (shared state)                                                                               | `config/hours-display.ts`, docs/features/home.md § Clinic hours                             |
| F. Scroll position | Pages open at the top after navigation (`data-scroll-behavior="smooth"`)                                                                                                                                      | docs/05 § Scroll position                                                                   |
| G. Consistency     | Automated e2e guard: every text element on every page uses a type token; every standard button has the token size                                                                                             | `tests/e2e/design-system.spec.ts`                                                           |

## Waiting on the client

- **Hero carousel copy (slides 2–4)** in `data/pages/home.ts#hero.slides` — placeholder copy drawn from confirmed site content; needs the clinic's approval like other medical copy (docs/features/home.md § Hero carousel).

- **Pick an hours layout** (grouped "Mon – Fri" or "Each day"). Then: `config/hours-display.ts` → `defaultView: <choice>`, `showViewToggle: false`.
- **Logo files.** The JPEG works but has no transparency, its navy (`#021B37`) is darker than the brand navy (visible box on the footer), and the stacked layout makes "Medical and Walk-in Clinic" tiny in the header. Needed: horizontal logo as **SVG** (or transparent PNG @2×), gold/white version; icon SVG; favicon package. `LogoMark` is traced by eye — swap in the real icon SVG when supplied.

Earlier pending items and launch blockers: docs/11-client-feedback-2026-11-20.md.
