# Feature — Our Team

**Purpose:** introduce the whole team — physicians, nurse practitioner and clinic staff; let patients find the right provider.
**Menu label:** "Our Team" (URL stays `/doctors`, client feedback 20 Nov 2026).
**Routes:** `/doctors` (directory), `/doctors/[slug]` (profile, statically generated).

## Components

| Component                                                           | Location                       | Type              |
| ------------------------------------------------------------------- | ------------------------------ | ----------------- |
| `DoctorDirectory` (filter + grid)                                   | `features/doctors/components/` | client            |
| `DoctorCard`                                                        | `features/doctors/components/` | server-compatible |
| `DoctorAvatar` (photo or monogram)                                  | `features/doctors/components/` | server-compatible |
| `PageHero`, `CtaBand`, `CheckList`, `ProseBlock`, `EmergencyNotice` | shared/sections                | server            |

## Data

`data/doctors.ts` (real team only — the 4 dummy profiles and their stock photos were removed) via `features/doctors/api.ts` (`getDoctors`, `getDoctorBySlug`, `getDoctorsByService`, `getDoctorSlugs`, `getFeaturedDoctors`). Copy: `data/pages/doctors.ts`. Doctor ↔ service link via `doctor.serviceSlugs`.

## State

Specialty filter = local `useState` in `DoctorDirectory` (see docs/04). Filter options only include specialties that have at least one doctor.

## UX

- Profile: hero with monogram/photo + credential badges; main column (About, Areas of focus, Education); sidebar (services, languages, booking card, referral note for specialists, emergency notice).
- "Accepting new patients" badge driven by data.

## Performance

Static; profile avatar uses `preload`. The directory copy is imported inside the client component because it contains a formatter function (functions can't be passed from Server to Client Components).

## Accessibility

Filter chips `aria-pressed` in a labelled group; live result count; card = single stretched link; monogram has `role="img"` + name.

## SEO

Per-doctor title `Name, Credentials — Title`; `Physician` (or `Person` for nurse practitioners) + `BreadcrumbList` JSON-LD; all profiles in sitemap.

## Redirects

`booking` (pre-selects the doctor's first service; none when `serviceSlugs` is empty).

## Team data model (client feedback, 20 Nov 2026)

The `Doctor` type describes **any team member**:

- `providerType`: `"physician"` → `Physician` JSON-LD · `"nurse-practitioner"` / `"staff"` (non-clinical, e.g. Clinic Manager) → `Person` + `jobTitle`. Only physicians get "Dr." in `name`.
- `credentials` may be empty (staff) — the badge/line is hidden and titles read "Name — Title".
- `serviceSlugs` may be empty (staff) — the profile's Services block is hidden; they don't appear under a specialty filter.
- `acceptingNewPatients`: `"yes"` (success badge) · `"no"` ("Not currently accepting" badge) · `"not-applicable"` (staff, no badge) · omitted = unknown (no badge).
- **Education & training** and **Years of experience** are hidden for everyone via `doctorsPageContent.display` (`education: false`, `yearsOfExperience: false`). Flip to `true` to show them again.
- Home "Meet our team" and About "Meet the team" show every `featured` member (all five, in a carousel).
- Directory count reads "N providers" (includes NPs).

## Current team

| Order | Name                | Role               | Credentials                                                                                         | Languages                     | Accepting     |
| ----- | ------------------- | ------------------ | --------------------------------------------------------------------------------------------------- | ----------------------------- | ------------- |
| 1     | Dr. Saima Tehsin    | Family Physician   | MD, CCFP, MCPS, FCPS                                                                                | English, Urdu, Punjabi, Hindi | Yes           |
| 2     | Dr. Basma Salman    | Family Physician   | MD, CCFP                                                                                            | English, Urdu, Hindi          | Yes           |
| 3     | Dr. Jawaria Qureshi | Physiatrist        | MD, MRCP(UK), PGCert MedEd, FEBPRM, CCT Physical & Rehabilitation Medicine and Stroke Medicine (UK) | English, Urdu, Punjabi, Hindi | not specified |
| 4     | Tabitha Williams    | Nurse Practitioner | MN, NP (existing; confirm)                                                                          | English                       | not specified |
| 5     | Bryttani Kendall    | Clinic Manager     | —                                                                                                   | English                       | N/A           |

Bios are the clinic's wording; Tabitha's existing bio was rewritten in the present tense (decision confirmed). Clinicians are listed before staff. All show initials (no headshots yet).

**Dr. Jawaria Qureshi (added Dec 2026):** bio is the clinic's single paragraph, unpadded. ⏳ `shortBio` and `focusAreas` were drafted from that bio — clinic to confirm. ⏳ `serviceSlugs` is empty for now: the site has no Physiatry / Physical & Rehabilitation Medicine service, and the clinic hasn't said whether to add one or map her to an existing one. Until then she's in the team list and "All" filter only, with no Services block or referral note on her profile. ⏳ "Accepting new patients" was cut off in the clinic's form, so the field is omitted (no badge).

## Photos

- ⏳ Real headshots + written consent pending. Files go in `public/images/doctors/<slug>.jpg`, cropped to a consistent **4:5 portrait** (1000×1250) with the face in frame; cards and the profile hero use `object-top`.
- Each `photo` has a `blurDataURL` (tiny WebP) for blur-up loading. Remove a `photo` entry and the branded monogram fallback is shown instead.

## TODO

Real profiles & headshots — replace `photo` (`src`, `width`, `height`, `alt`; regenerate or drop `blurDataURL`; delete `credit`), CPSA registration numbers if desired, booking deep-link per physician if the platform supports it.
