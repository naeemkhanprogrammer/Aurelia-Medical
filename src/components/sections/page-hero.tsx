import type { ReactNode } from "react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { LogoMark } from "@/components/shared/logo";
import { cn } from "@/lib/cn";
import type { SectionIntro } from "@/types/common";

export interface PageHeroProps {
  /** Only `title`, `highlight` and `description` are shown (no eyebrow, by design). */
  intro: Omit<SectionIntro, "cta">;
  children?: ReactNode;
  /** Optional right-hand visual (e.g. doctor avatar). */
  aside?: ReactNode;
  className?: string;
}

/**
 * Hero banner for every inner page — navy panel with the page H1 + paragraph only (no breadcrumb
 * or eyebrow; breadcrumbs stay in JSON-LD). See docs/03-design-system.md.
 */
export function PageHero({ intro, children, aside, className }: PageHeroProps) {
  const { title, highlight, description } = intro;
  return (
    <div data-page-hero className={cn("pt-4 sm:pt-6", className)}>
      <Container>
        <div className="relative isolate overflow-hidden rounded-2xl bg-inverse-glow px-6 py-hero-inner-y sm:px-12 lg:px-16">
          <LogoMark className="pointer-events-none absolute -right-16 -bottom-24 -z-10 size-96 opacity-[0.07]" />
          <div className={cn("grid items-center gap-10", aside && "lg:grid-cols-[1fr_auto]")}>
            <div>
              <SectionHeading
                intro={{ title, highlight, description }}
                as="h1"
                size="h1"
                tone="inverse"
              />
              {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
            </div>
            {aside}
          </div>
        </div>
      </Container>
    </div>
  );
}
