import type { FeeGroup } from "@/types/content";
import { siteConfig } from "@/config/site";

/** Fees: supplied by the clinic (Nov 2026). ⚠️ Other wording (coverage, payment methods) still to be confirmed. */
export const insurancePageContent = {
  seo: {
    title: "Insurance & Billing",
    description: `Alberta Health Care coverage, uninsured services, fees and billing information for patients of ${siteConfig.name} in Red Deer.`,
  },
  hero: {
    eyebrow: "Insurance & Billing",
    title: "Clear, simple billing",
    highlight: "simple",
    description:
      "Most physician services are covered by Alberta Health Care. Here's what's covered, what isn't, and what to bring.",
  },
  covered: {
    eyebrow: "Covered services",
    title: "Alberta Health Care Insurance Plan (AHCIP)",
    paragraphs: [
      "Medically necessary physician and specialist services are covered by AHCIP for Alberta residents with a valid Alberta Personal Health Card.",
      "Please bring your health card to every visit and let us know if your address or coverage changes.",
    ],
  },
  outOfProvince: {
    title: "Visiting from another province?",
    description:
      "Most provincial health plans are accepted through reciprocal billing (Québec excluded). Please bring your provincial health card. Patients without coverage are billed privately — see the fees below.",
  },
  uninsured: {
    title: "Uninsured services",
    description:
      "The following services are not covered by AHCIP. Some may be reimbursed by private or employer insurance — check with your provider.",
    serviceHeader: "Service",
    feeHeader: "Fee",
    // Fee schedule supplied by the clinic ("Non Insured Services", Nov 2026).
    groups: [
      {
        title: "Medicals, notes & forms",
        items: [
          { service: "Driver's medical", fee: "$75" },
          { service: "Sick note / work absence note", fee: "$20" },
          { service: "Short forms", detail: "e.g. EI, pregnancy leave", fee: "From $40" },
          { service: "Complex forms", detail: "e.g. tax credit, insurance", fee: "From $60" },
          {
            service: "AISH forms",
            detail: "Assured Income for the Severely Handicapped",
            fee: "From $80",
          },
          { service: "Transfer of records", fee: "From $25" },
        ],
      },
      {
        title: "Visits for patients without Alberta coverage",
        items: [
          {
            service: "Non-insured patient — Canadian",
            detail: "Canadian residents without valid provincial coverage",
            fee: "$50 per 15 min",
          },
          {
            service: "Non-insured patient — out of country",
            detail: "Visitors from outside Canada",
            fee: "$75 per 15 min",
          },
        ],
      },
    ] satisfies FeeGroup[],
    footnote:
      "“From” fees are starting prices; the final fee depends on the length and complexity of the form. All fees are in Canadian dollars.",
  },
  bring: {
    title: "What to bring",
    items: [
      "Alberta Personal Health Card (or provincial health card)",
      "Government-issued photo ID",
      "List of current medications and allergies",
      "Private or employer insurance details (for uninsured services)",
    ],
  },
  payment: {
    title: "Payment methods",
    description: "Debit, Visa and Mastercard are accepted for uninsured services.",
  },
  questions: {
    title: "Billing questions?",
    description: "Our billing team can help with coverage, receipts and fees.",
  },
} as const;
