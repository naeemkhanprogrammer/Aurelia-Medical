/**
 * Every internal route in one place. Components never hardcode paths.
 */
export const routes = {
  home: "/",
  about: "/about",
  doctors: "/doctors",
  doctor: (slug: string) => `/doctors/${slug}`,
  services: "/services",
  service: (slug: string) => `/services/${slug}`,
  bookAppointment: "/book-appointment",
  insurance: "/insurance",
  patientResources: "/patient-resources",
  careers: "/careers",
  contact: "/contact",
  gallery: "/gallery",
  faqs: "/faqs",
  privacyPolicy: "/privacy-policy",
  // Progressive ("coming soon") pages
  referrals: "/referrals",
  newPatients: "/new-patients",
  telemedicine: "/telemedicine",
  communityPrograms: "/community-programs",
} as const;

/**
 * Pages switched off at the clinic's request (feedback, 20 Nov 2026). A hidden route 404s and is
 * removed from navigation, content links and the sitemap. Remove an entry to re-enable the page.
 */
export const hiddenRoutes: readonly string[] = [
  routes.careers,
  routes.referrals,
  routes.communityPrograms,
];

export function isRouteVisible(href: string): boolean {
  return !hiddenRoutes.includes(href);
}

type RouteValue = (typeof routes)[keyof typeof routes];
/** Static (non-parameterised) routes, used by the sitemap. */
export type StaticRoute = Extract<RouteValue, string>;
