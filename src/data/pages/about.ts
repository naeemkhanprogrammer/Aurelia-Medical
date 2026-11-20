import { routes } from "@/config/routes";
import type { InfoItem } from "@/types/content";
import { siteConfig } from "@/config/site";

/** About page copy — the clinic's own wording (20 Nov 2026). ⏳ Team/facility photo pending. */
export const aboutPageContent = {
  seo: {
    title: "About Us",
    description: `${siteConfig.name} provides compassionate, evidence-informed care for individuals and families in Red Deer and Central Alberta — through every stage of life.`,
  },
  hero: {
    eyebrow: "About Aurelia",
    title: "Exceptional care, for every stage of life",
    highlight: "every stage of life",
    description:
      "A multidisciplinary clinic built around one idea: patients deserve coordinated, unhurried, expert care — close to home.",
  },
  story: {
    eyebrow: "Our Story",
    title: "Why we built Aurelia",
    paragraphs: [
      "At Aurelia Medical in Red Deer, we believe that caring for people means understanding the lives, families, and communities they are part of. Our purpose is to create a welcoming place where individuals and families feel heard, respected, and supported in making decisions about their health.",
      "Our vision for Aurelia is rooted in a commitment to Red Deer and the surrounding Central Alberta communities. Through thoughtful medical care, clear communication, and collaboration, we aim to build lasting relationships with our patients by supporting their health through everyday concerns, changing needs, and different stages of life.",
    ],
    quote: "Caring for you. Supporting your family. Growing with our community.",
    quoteAttribution: siteConfig.name,
  },
  mission: {
    title: "Our mission",
    description:
      "To provide compassionate, evidence-informed care for individuals and families in Red Deer and Central Alberta, building trusted relationships and helping patients feel informed and supported at every step.",
  },
  vision: {
    title: "Our vision",
    description:
      "A healthier, more connected Red Deer and Central Alberta, where individuals and families feel supported through every stage of life.",
  },
  values: {
    eyebrow: "Our Values",
    title: "What guides us",
    items: [
      {
        icon: "users",
        title: "Community and belonging",
        description:
          "We welcome people of all backgrounds and are committed to serving the individuals and families who call Red Deer and Central Alberta home.",
      },
      {
        icon: "hand-heart",
        title: "Listen",
        description:
          "We take the time to truly hear your story, concerns, and goals — treating you as a whole person, not just a set of symptoms.",
      },
      {
        icon: "clipboard",
        title: "Plan",
        description:
          "Our family physicians, nurse practitioners, and specialists collaborate directly to build a clear, coordinated care plan tailored to your needs.",
      },
      {
        icon: "handshake",
        title: "Support",
        description:
          "We stand beside you and your family beyond the exam room, providing ongoing guidance and follow-through as your health evolves.",
      },
    ] satisfies InfoItem[],
  },
  approach: {
    eyebrow: "Our Approach",
    title: "How we care for you",
    steps: [
      {
        title: "Listen & Understand",
        description:
          "We take the time to know you and your family's full health story, not just isolated symptoms, through thorough, unhurried consultations.",
      },
      {
        title: "Coordinate & Connect",
        description:
          "When specialized expertise is needed, our primary care providers and specialists collaborate directly under one roof to streamline referrals, diagnostics, and treatment plans.",
      },
      {
        title: "Support Through Every Stage",
        description:
          "Care doesn't end when you leave the exam room; we stay proactively connected to monitor your progress and support your family's health as life evolves.",
      },
    ],
  },
  team: {
    eyebrow: "Our Physicians",
    title: "Meet the team",
    description: "Experienced family physicians and specialists committed to your health.",
    cta: { label: "View all doctors", href: routes.doctors },
  },
} as const;
