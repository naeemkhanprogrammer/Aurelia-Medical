import Image from "next/image";

import { LogoMark } from "@/components/shared/logo";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { HeroContent } from "@/types/content";

/**
 * Right-hand hero visual. Shows the configured photo when provided; until then a
 * branded composition (brand mark + concentric rings + info cards) is used, so
 * no stock photography of fake doctors ships.
 */
export function HeroVisual({ hero }: { hero: HeroContent }) {
  if (hero.image) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl lg:aspect-[5/4]">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          preload
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  const [first, second] = hero.visualBadges;

  return (
    <div
      aria-hidden
      className="relative mx-auto hidden aspect-square w-full max-w-xs sm:block lg:max-w-hero-visual"
    >
      <div className="absolute inset-0 rounded-full border border-inverse-border" />
      <div className="absolute inset-[11%] rounded-full border border-inverse-border" />
      <div className="absolute inset-[22%] rounded-full border border-accent/30 bg-inverse-raised/40" />
      <div className="absolute inset-[28%] grid place-items-center">
        <LogoMark className="size-full drop-shadow-[0_0_40px_color-mix(in_srgb,var(--brand-accent)_35%,transparent)]" />
      </div>

      {first && <VisualBadge badge={first} iconClassName="bg-accent" className="top-0 -left-6" />}
      {second && (
        <VisualBadge badge={second} iconClassName="bg-accent-soft" className="-right-6 bottom-0" />
      )}
    </div>
  );
}

/**
 * Floating info card on the hero visual. Both cards share one fixed width so they are the same
 * size, and sit inside the graphic (top-left / bottom-right) so neither collides with the
 * clinic-hours card below the hero.
 */
function VisualBadge({
  badge,
  iconClassName,
  className,
}: {
  badge: HeroContent["visualBadges"][number];
  iconClassName: string;
  className: string;
}) {
  return (
    <div
      className={cn(
        "absolute hidden w-64 items-center gap-3 rounded-lg border border-inverse-border bg-inverse-raised/80 p-3.5 shadow-floating backdrop-blur sm:flex",
        className,
      )}
    >
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-full text-accent-foreground",
          iconClassName,
        )}
      >
        <Icon name={badge.icon} className="size-5" />
      </span>
      <span>
        <span className="block text-body-sm font-semibold text-inverse-foreground">
          {badge.title}
        </span>
        <span className="block text-caption text-inverse-muted">{badge.caption}</span>
      </span>
    </div>
  );
}
