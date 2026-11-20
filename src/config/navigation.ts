import type { NavGroup, NavItem, SocialLink } from "@/types/navigation";

import { isRouteVisible, routes } from "./routes";

const visible = (items: readonly NavItem[]) => items.filter((item) => isRouteVisible(item.href));

export const mainNav: readonly NavItem[] = visible([
  { label: "Home", href: routes.home },
  { label: "About Us", href: routes.about },
  { label: "Doctors", href: routes.doctors, matchNested: true },
  { label: "Services", href: routes.services, matchNested: true },
  { label: "Gallery", href: routes.gallery },
  { label: "Insurance", href: routes.insurance },
  { label: "Resources", href: routes.patientResources },
  { label: "Contact", href: routes.contact },
]);

/** Extra links shown only in the mobile menu, below the main items. */
export const mobileSecondaryNav: readonly NavItem[] = visible([
  { label: "New Patients", href: routes.newPatients },
  { label: "Referrals", href: routes.referrals },
  { label: "FAQs", href: routes.faqs },
  { label: "Careers", href: routes.careers },
]);

export const footerNav: readonly NavGroup[] = (
  [
    {
      title: "Quick Links",
      items: [
        { label: "About Us", href: routes.about },
        { label: "Our Doctors", href: routes.doctors },
        { label: "Services", href: routes.services },
        { label: "Referrals", href: routes.referrals },
        { label: "Patient Resources", href: routes.patientResources },
        { label: "Gallery", href: routes.gallery },
        { label: "Contact", href: routes.contact },
      ],
    },
    {
      title: "Patients",
      items: [
        { label: "New Patients", href: routes.newPatients },
        { label: "Book Appointment", href: routes.bookAppointment },
        { label: "Insurance & Billing", href: routes.insurance },
        { label: "Telemedicine", href: routes.telemedicine },
        { label: "FAQs", href: routes.faqs },
        { label: "Careers", href: routes.careers },
      ],
    },
  ] satisfies NavGroup[]
).map((group) => ({ ...group, items: visible(group.items) }));

export const legalNav: readonly NavItem[] = visible([
  { label: "Privacy Policy", href: routes.privacyPolicy },
  { label: "FAQs", href: routes.faqs },
]);

/**
 * Social profiles — hidden at the clinic's request (20 Nov 2026) until accounts exist.
 * Add `{ platform, label, href }` entries here (label e.g. "<clinic name> on Facebook")
 * and the footer shows them automatically.
 */
export const socialLinks: readonly SocialLink[] = [];
