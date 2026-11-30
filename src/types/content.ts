import type { CtaLink, IconName, ImageAsset, InternalLink, SectionIntro } from "./common";

/* ── Services ─────────────────────────────────────────────────────────────── */

/** schema.org MedicalSpecialty enumeration members used for structured data. */
export type SchemaMedicalSpecialty =
  | "PrimaryCare"
  | "Pulmonary"
  | "RespiratoryTherapy"
  | "Psychiatric"
  | "Pediatric"
  | "Cardiovascular"
  | "Endocrine"
  | "Renal"
  | "Physiotherapy"
  | "DietNutrition"
  | "Nursing"
  | "CommunityHealth";

export interface ServiceStep {
  title: string;
  description: string;
}

export interface Service {
  slug: string;
  name: string;
  icon: IconName;
  /** schema.org specialties for JSON-LD (SEO). */
  schemaSpecialties: readonly SchemaMedicalSpecialty[];
  /** One line for cards. */
  shortDescription: string;
  /** 1–2 sentences for listings & meta description. */
  summary: string;
  overview: readonly string[];
  conditions: readonly string[];
  whoItsFor: readonly string[];
  whatToExpect: readonly ServiceStep[];
  /** Shows a "Referral required" notice and links to referral info. */
  referralRequired: boolean;
  /** Hides the service everywhere (listings, detail route, sitemap, JSON-LD) without deleting it. */
  hidden?: boolean;
  /** Priority services are highlighted first. */
  priority: boolean;
  order: number;
  image?: ImageAsset;
}

/* ── Doctors ──────────────────────────────────────────────────────────────── */

/** Drives structured data (Physician vs Person) and wording. */
/** `staff` = non-clinical team members (e.g. Clinic Manager). */
export type ProviderType = "physician" | "nurse-practitioner" | "staff";

export type AcceptingNewPatients = "yes" | "no" | "not-applicable";

/**
 * A team-member profile (physicians, nurse practitioners and clinic staff).
 * Optional fields are hidden in the UI when not supplied — never invent them.
 */
export interface Doctor {
  slug: string;
  /** Display name; include "Dr." only for physicians. */
  name: string;
  providerType: ProviderType;
  /** Post-nominal letters, e.g. "MD, CCFP"; empty for staff without credentials. */
  credentials: string;
  title: string;
  /** Slugs of services this provider practises in (empty for staff). */
  serviceSlugs: readonly string[];
  yearsOfExperience?: number;
  shortBio: string;
  bio: readonly string[];
  focusAreas: readonly string[];
  languages: readonly string[];
  education: readonly string[];
  /** Omit when unknown. "not-applicable" for staff. Only "yes" / "no" show a badge. */
  acceptingNewPatients?: AcceptingNewPatients;
  photo?: ImageAsset;
  featured: boolean;
  order: number;
  /** True for dummy/sample profiles that must be removed before launch. */
  isPlaceholder?: boolean;
}

/* ── Testimonials ─────────────────────────────────────────────────────────── */

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context?: string;
  rating: 1 | 2 | 3 | 4 | 5;
}

/* ── Home page blocks ─────────────────────────────────────────────────────── */

export interface Stat {
  id: string;
  icon: IconName;
  value: number;
  /** Rendered after the value, e.g. "%", "+", "k+" */
  suffix?: string;
  /** Smaller unit shown beside the value, e.g. "Days" */
  unit?: string;
  label: string;
  /** 0–100, drives the progress ring. */
  progress: number;
}

export interface HighlightItem {
  icon: IconName;
  title: string;
  description: string;
  link: InternalLink;
}

export interface TrustPoint {
  icon: IconName;
  label: string;
}

/** One slide of the home-hero text carousel. */
export interface HeroSlide {
  eyebrow: string;
  /** Rendered one per line from `lg` up — keep each line short enough to fit. */
  titleLines: readonly string[];
  /** Words within the title shown in italic gold. */
  highlight: string;
  description: string;
}

export interface HeroContent {
  /** Text carousel; slide 1's title is the page's <h1>. */
  slides: readonly HeroSlide[];
  primaryCtaLabel: string;
  secondaryCta: InternalLink;
  trustPoints: readonly TrustPoint[];
  image?: ImageAsset;
  /** Floating cards shown on the decorative hero visual when no photo is provided. */
  visualBadges: readonly { icon: IconName; title: string; caption: string }[];
}

export interface ClinicHoursPanelContent {
  title: string;
  bookLabel: string;
  /** Text before the phone number, e.g. "Call". */
  callPrefix: string;
  directionsLabel: string;
}

export interface CtaBandContent {
  title: string;
  description: string;
  primaryLabel: string;
  phoneLabel: string;
}

export interface HomeContent {
  hero: HeroContent;
  clinicHours: ClinicHoursPanelContent;
  services: SectionIntro;
  doctors: SectionIntro;
  resources: SectionIntro & { items: readonly HighlightItem[] };
  testimonials: SectionIntro;
  stats: { title: string; items: readonly Stat[] };
  ctaBand: CtaBandContent;
}

/* ── Generic content blocks ───────────────────────────────────────────────── */

/** Icon + title + description with no link (values, benefits, highlights). */
export interface InfoItem {
  icon: IconName;
  title: string;
  description: string;
}

/* ── FAQs ─────────────────────────────────────────────────────────────────── */

export interface FaqItem {
  id: string;
  question: string;
  /** Plain-text paragraphs. */
  answer: readonly string[];
  /** Optional internal link shown under the answer. */
  link?: { label: string; href: string };
}

export interface FaqCategory {
  id: string;
  title: string;
  items: readonly FaqItem[];
}

/* ── Careers ──────────────────────────────────────────────────────────────── */

export type EmploymentType = "Full-time" | "Part-time" | "Casual" | "Contract" | "Locum";

export interface CareerPosition {
  id: string;
  title: string;
  department: string;
  employmentType: EmploymentType;
  location: string;
  summary: string;
  responsibilities: readonly string[];
  requirements: readonly string[];
}

/* ── Patient resources ────────────────────────────────────────────────────── */

export interface ResourceDocument {
  id: string;
  title: string;
  description: string;
  category: string;
  /** Removes the document from the list without deleting it. */
  hidden?: boolean;
  /** Path under /public (e.g. /documents/intake-form.pdf). Omit until the file is supplied. */
  file?: { href: string; format: "PDF" | "DOCX"; sizeLabel: string };
}

export interface ExternalResource {
  title: string;
  description: string;
  href: string;
  organization: string;
}

/* ── Insurance ────────────────────────────────────────────────────────────── */

export interface FeeItem {
  service: string;
  /** Optional clarification shown under the service name. */
  detail?: string;
  /** Display string so the clinic can write "$25", "From $40" or "$50 per 15 min". */
  fee: string;
}

export interface FeeGroup {
  title: string;
  items: readonly FeeItem[];
}

/* ── Legal ────────────────────────────────────────────────────────────────── */

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: readonly string[];
  list?: readonly string[];
}

/* ── Progressive ("coming soon") pages ────────────────────────────────────── */

export interface ProgressivePageContent {
  seo: { title: string; description: string };
  /** `false` → page is marked noindex and left out of the sitemap until real content ships. */
  published: boolean;
  hero: { eyebrow: string; title: string; highlight?: string; description: string };
  statusLabel: string;
  intro: readonly string[];
  highlights: readonly InfoItem[];
  actions: readonly CtaLink[];
  noticeTitle: string;
  notice: string;
}

/* ── Gallery ──────────────────────────────────────────────────────────────── */

export interface GalleryCategory {
  id: string;
  label: string;
  /** Hides the category and all of its images. */
  hidden?: boolean;
}

export interface GalleryImage extends ImageAsset {
  id: string;
  caption: string;
  categoryId: string;
}
