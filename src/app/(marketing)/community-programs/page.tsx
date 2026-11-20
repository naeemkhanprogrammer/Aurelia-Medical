import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProgressivePage } from "@/components/sections/progressive-page";
import { isRouteVisible, routes } from "@/config/routes";
import { communityProgramsPageContent as content } from "@/data/pages/progressive";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  ...content.seo,
  path: routes.communityPrograms,
  noIndex: !content.published,
});

export default function CommunityProgramsPage() {
  if (!isRouteVisible(routes.communityPrograms)) notFound();

  const breadcrumbs = buildBreadcrumbs({
    name: content.hero.title,
    path: routes.communityPrograms,
  });
  return <ProgressivePage content={content} breadcrumbs={breadcrumbs} />;
}
