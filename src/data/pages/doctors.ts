import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";

export const doctorsPageContent = {
  seo: {
    title: "Our Team",
    description: `Meet the family physicians, nurse practitioner and clinic team at ${siteConfig.name} in Red Deer, Alberta.`,
  },
  hero: {
    eyebrow: "Our Team",
    title: "Meet our team",
    highlight: "team",
    description:
      "Family physicians, a nurse practitioner and our clinic team working together to provide coordinated care for you and your family.",
  },
  /** Profile sections switched off for every team member (client feedback, 20 Nov 2026). */
  display: { education: false, yearsOfExperience: false },
  filterLabel: "Filter by specialty",
  allSpecialtiesLabel: "All specialties",
  resultsLabel: (count: number) => `${count} ${count === 1 ? "team member" : "team members"}`,
  emptyState: "No team members match this specialty yet. Please check back soon.",
  profile: {
    backLabel: "Our team",
    aboutTitle: "About",
    focusTitle: "Areas of focus",
    languagesTitle: "Languages",
    educationTitle: "Education & training",
    servicesTitle: "Services",
    bookTitle: "Book with our team",
    bookDescription: "Appointments are booked through our secure booking partner.",
    referralNote:
      "Specialist appointments require a referral from your physician or nurse practitioner.",
    referralLinkLabel: "Referral information",
    referralHref: routes.referrals,
  },
} as const;
