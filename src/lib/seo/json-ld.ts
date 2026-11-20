import "server-only";

import type {
  BreadcrumbList,
  Person,
  FAQPage,
  ImageGallery,
  MedicalClinic,
  Physician,
  WithContext,
} from "schema-dts";

import { contactConfig } from "@/config/contact";
import { env } from "@/config/env";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { formatNameWithCredentials } from "@/lib/format";
import type { Doctor, FaqCategory, GalleryImage, Service } from "@/types/content";

const absolute = (path: string) => new URL(path, env.siteUrl).toString();

const specialties = (services: readonly Service[]) => [
  ...new Set(
    services.flatMap((s) =>
      s.schemaSpecialties.map((name) => `https://schema.org/${name}` as const),
    ),
  ),
];
const ORG_ID = () => `${absolute(routes.home)}#organization`;

const DAY_MAP = {
  Monday: "https://schema.org/Monday",
  Tuesday: "https://schema.org/Tuesday",
  Wednesday: "https://schema.org/Wednesday",
  Thursday: "https://schema.org/Thursday",
  Friday: "https://schema.org/Friday",
  Saturday: "https://schema.org/Saturday",
  Sunday: "https://schema.org/Sunday",
} as const;

export function medicalClinicJsonLd(services: readonly Service[]): WithContext<MedicalClinic> {
  const { address, geo, phone, email, hours } = contactConfig;
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": ORG_ID(),
    name: siteConfig.name,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    url: absolute(routes.home),
    logo: absolute("/icon.svg"),
    telephone: phone.e164,
    email,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.regionCode,
      postalCode: address.postalCode,
      addressCountry: address.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: geo.latitude, longitude: geo.longitude },
    openingHoursSpecification: hours
      .filter((h) => h.opens && h.closes)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days.map((d) => DAY_MAP[d]),
        opens: h.opens,
        closes: h.closes,
      })),
    medicalSpecialty: specialties(services),
    availableService: services.map((s) => ({
      "@type": "MedicalTherapy",
      name: s.name,
      url: absolute(routes.service(s.slug)),
    })),
    areaServed: { "@type": "City", name: address.city },
    isAcceptingNewPatients: true,
  };
}

/**
 * Structured data for a team member: `Physician` for doctors, `Person` (with job title)
 * for nurse practitioners and staff — schema.org has no nurse-practitioner type.
 * Unknown fields (languages, accepting patients) are omitted, never guessed.
 */
export function providerJsonLd(
  doctor: Doctor,
  services: readonly Service[],
): WithContext<Physician> | WithContext<Person> {
  const common = {
    name: formatNameWithCredentials(doctor),
    description: doctor.shortBio,
    url: absolute(routes.doctor(doctor.slug)),
    ...(doctor.languages.length > 0 && { knowsLanguage: [...doctor.languages] }),
    ...(doctor.photo && { image: absolute(doctor.photo.src) }),
  };

  if (doctor.providerType !== "physician") {
    return {
      "@context": "https://schema.org",
      "@type": "Person",
      ...common,
      jobTitle: doctor.title,
      worksFor: { "@id": ORG_ID() },
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    ...common,
    medicalSpecialty: specialties(services),
    ...((doctor.acceptingNewPatients === "yes" || doctor.acceptingNewPatients === "no") && {
      isAcceptingNewPatients: doctor.acceptingNewPatients === "yes",
    }),
    parentOrganization: { "@id": ORG_ID() },
  };
}

export function breadcrumbJsonLd(
  items: readonly { name: string; path: string }[],
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function faqPageJsonLd(categories: readonly FaqCategory[]): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: categories.flatMap((category) =>
      category.items.map((item) => ({
        "@type": "Question" as const,
        name: item.question,
        acceptedAnswer: { "@type": "Answer" as const, text: item.answer.join(" ") },
      })),
    ),
  };
}

export function imageGalleryJsonLd(
  name: string,
  images: readonly GalleryImage[],
): WithContext<ImageGallery> {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name,
    url: absolute(routes.gallery),
    about: { "@id": ORG_ID() },
    image: images.map((image) => ({
      "@type": "ImageObject" as const,
      contentUrl: absolute(image.src),
      caption: image.caption,
      description: image.alt,
      width: `${image.width}`,
      height: `${image.height}`,
    })),
  };
}
