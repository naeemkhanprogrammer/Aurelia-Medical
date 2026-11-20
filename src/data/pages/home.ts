import { routes } from "@/config/routes";
import type { HomeContent } from "@/types/content";

/** Home page copy. Hero + trust points confirmed by the clinic (20 Nov 2026). */
export const homeContent: HomeContent = {
  hero: {
    titleLines: ["Compassionate care", "for every stage of life"],
    highlight: "every stage",
    description:
      "Premium, evidence-based, patient-centred care for you and your family in Red Deer, Alberta.",
    primaryCtaLabel: "Book Appointment",
    secondaryCta: { label: "Meet our team", href: routes.doctors },
    trustPoints: [
      { icon: "users", label: "Multidisciplinary team" },
      { icon: "hand-heart", label: "Comprehensive care" },
      { icon: "map-pin", label: "Conveniently local" },
    ],
    visualBadges: [
      {
        icon: "calendar-check",
        title: "New patients welcome",
        caption: "Family physicians accepting new patients",
      },
      {
        icon: "stethoscope",
        title: "Care under one roof",
        caption: "Family · Internal Medicine · Allied Health",
      },
    ],
  },
  clinicHours: {
    title: "Clinic hours",
    bookLabel: "Book Appointment",
    callPrefix: "Call",
    directionsLabel: "Get directions",
  },
  services: {
    eyebrow: "Our Services",
    title: "See what we provide",
    description: "Comprehensive medical care across multiple specialties — all under one roof.",
    cta: { label: "View all services", href: routes.services },
  },
  stats: {
    title: "Aurelia at a glance",
    /**
     * ⏳ PLACEHOLDER figures — hidden by `FEATURE_STATS` until the clinic sends real numbers.
     * The client asked for exactly these 3. To update: edit value/suffix/unit (and the ring
     * `progress` 0–100), redeploy.
     */
    items: [
      {
        id: "physicians",
        icon: "users",
        value: 25,
        suffix: "+",
        label: "Physicians",
        progress: 72,
      },
      {
        id: "patients",
        icon: "map-pin",
        value: 10,
        suffix: "k+",
        label: "Patients served",
        progress: 84,
      },
      {
        id: "wait",
        icon: "clock",
        value: 2.8,
        unit: "Days",
        label: "Average wait time",
        progress: 64,
      },
    ],
  },
  doctors: {
    eyebrow: "Our Team",
    title: "Meet our team",
    description: "Physicians, a nurse practitioner and the clinic team committed to your health.",
    cta: { label: "View our team", href: routes.doctors },
  },
  resources: {
    eyebrow: "Patient Resources",
    title: "We're here to help",
    description: "Access the information and tools you need for your care.",
    cta: { label: "All resources", href: routes.patientResources },
    items: [
      {
        icon: "clipboard",
        title: "Referrals",
        description: "For physicians and healthcare providers.",
        link: { label: "Learn more", href: routes.referrals },
      },
      {
        icon: "file-text",
        title: "Forms & Documents",
        description: "Download patient forms and paperwork.",
        link: { label: "Learn more", href: routes.patientResources },
      },
      {
        icon: "phone",
        title: "Telemedicine",
        description: "Phone appointments for some follow-ups.",
        link: { label: "Learn more", href: routes.telemedicine },
      },
      {
        icon: "user-plus",
        title: "New Patients",
        description: "Everything you need to get started.",
        link: { label: "Learn more", href: routes.newPatients },
      },
      {
        icon: "shield-check",
        title: "Insurance & Billing",
        description: "Coverage info and billing assistance.",
        link: { label: "Learn more", href: routes.insurance },
      },
    ],
  },
  testimonials: {
    eyebrow: "Patients Trust Us",
    title: "What our patients say",
  },
  ctaBand: {
    title: "Your health. Our priority.",
    description: "Book an appointment today and experience compassionate care close to home.",
    primaryLabel: "Book Appointment",
    phoneLabel: "Or call",
  },
};
