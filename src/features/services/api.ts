import "server-only";

import { services } from "@/data/services";
import type { Service } from "@/types/content";

/**
 * Service data access. Async by design: today it reads static data, later it can
 * call a CMS/API without changing any caller (see docs/01-architecture.md).
 */
const byOrder = (a: Service, b: Service) => a.order - b.order;

/** Hidden services (`hidden: true`) are invisible to every caller. */
const visibleServices = services.filter((service) => !service.hidden);

export async function getServices(): Promise<readonly Service[]> {
  return [...visibleServices].sort(byOrder);
}

export async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  return visibleServices.find((service) => service.slug === slug);
}

export async function getServicesBySlugs(slugs: readonly string[]): Promise<readonly Service[]> {
  return visibleServices.filter((service) => slugs.includes(service.slug)).sort(byOrder);
}

export async function getServiceSlugs(): Promise<readonly string[]> {
  return visibleServices.map((service) => service.slug);
}
