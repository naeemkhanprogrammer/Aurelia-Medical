import { siteConfig } from "@/config/site";

export const faqsPageContent = {
  seo: {
    title: "Frequently Asked Questions",
    description: `Answers to common questions about appointments, new patient registration, referrals, billing and privacy at ${siteConfig.name} in Red Deer.`,
  },
  hero: {
    eyebrow: "FAQs",
    title: "Frequently asked questions",
    highlight: "questions",
    description: "Quick answers about booking, referrals, billing and more.",
  },
  jumpToLabel: "Jump to a topic",
  stillQuestions: {
    title: "Still have questions?",
    description: "Our reception team is happy to help during clinic hours.",
    contactLabel: "Contact us",
  },
} as const;
