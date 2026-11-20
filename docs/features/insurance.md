# Feature — Insurance & Billing

**Route:** `/insurance`
**Purpose:** explain AHCIP coverage, uninsured services/fees, what to bring and payment methods.

## Sections

AHCIP coverage (prose) + out-of-province card · uninsured-services **table** (`<caption>`, `scope` headers, horizontal scroll wrapper on small screens) · what-to-bring checklist · payment methods · billing questions (click-to-call).

## Fee schedule (clinic-supplied, Nov 2026)

| Service                                     | Fee            |
| ------------------------------------------- | -------------- |
| Driver's medical                            | $75            |
| Sick note / work absence note               | $20            |
| Short forms (EI, pregnancy leave, etc.)     | From $40       |
| Complex forms (tax credit, insurance, etc.) | From $60       |
| AISH forms                                  | From $80       |
| Transfer of records                         | From $25       |
| Non-insured patient — Canadian              | $50 per 15 min |
| Non-insured patient — out of country        | $75 per 15 min |

Rendered as one table with two group header rows (`<tbody>` per group, `scope="colgroup"`). The earlier placeholder "missed appointment" fee was removed (not in the clinic's list).

## Data

`data/pages/insurance.ts` (`uninsured.groups: FeeGroup[]`, each `FeeItem` has `service`, optional `detail`, `fee` — fee is a display string so the clinic can write "$25", "From $40", "Varies").

## State

None; fully static, no client JS.

## Content (client feedback, 20 Nov 2026)

Fee table, AHCIP coverage and out-of-province (reciprocal billing, Québec excluded) kept as approved. Payment methods: Cash, Debit, Visa, Mastercard. What to bring: health card, photo ID, medication list (preferable). Billing questions go to the main clinic phone (from `config/contact.ts`).
