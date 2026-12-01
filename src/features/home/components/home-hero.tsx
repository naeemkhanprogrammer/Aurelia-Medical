import { UserRound } from "lucide-react";

import { Container } from "@/components/layout/container";
import { BookingLink } from "@/components/shared/booking-link";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { HeroContent } from "@/types/content";

import { HeroCarousel } from "./hero-carousel";
import { HeroVisual } from "./hero-visual";

export function HomeHero({ hero }: { hero: HeroContent }) {
  return (
    <section aria-labelledby="hero-heading" className="pt-4 sm:pt-6">
      <Container>
        <div className="relative isolate overflow-hidden rounded-2xl bg-inverse-glow px-6 pt-hero-top pb-hero-bottom sm:px-12 lg:px-16">
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-[1.5fr_1fr]">
            {/* min-w-0: the carousel track (4 slides side by side) must not widen the column. */}
            <div className="min-w-0">
              <HeroCarousel slides={hero.slides} />

              <div className="mt-hero-stack flex flex-col gap-3 sm:flex-row">
                <BookingLink variant="accent" label={hero.primaryCtaLabel} />
                <ButtonLink
                  href={hero.secondaryCta.href}
                  variant="outline-inverse"
                  className="hidden sm:inline-flex"
                >
                  <UserRound aria-hidden />
                  {hero.secondaryCta.label}
                </ButtonLink>
              </div>

              <ul className="mt-hero-stack hidden flex-wrap gap-x-7 gap-y-3 text-body-sm text-inverse-muted sm:flex">
                {hero.trustPoints.map((point) => (
                  <li key={point.label} className="inline-flex items-center gap-2">
                    <Icon name={point.icon} className="size-4.5 text-accent" />
                    {point.label}
                  </li>
                ))}
              </ul>
            </div>

            <HeroVisual hero={hero} />
          </div>
        </div>
      </Container>
    </section>
  );
}
