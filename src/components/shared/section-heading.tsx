import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";
import type { SectionIntro } from "@/types/common";

import { HighlightedText } from "./highlighted-text";

export interface SectionHeadingProps {
  intro: SectionIntro;
  /** Used for `aria-labelledby` on the parent section. */
  headingId?: string;
  as?: "h1" | "h2" | "h3";
  align?: "start" | "center";
  tone?: "default" | "inverse";
  size?: "display" | "h1" | "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  intro,
  headingId,
  as: Heading = "h2",
  align = "start",
  tone = "default",
  size = "h2",
  className,
}: SectionHeadingProps) {
  const inverse = tone === "inverse";
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {intro.eyebrow && <Eyebrow tone={tone}>{intro.eyebrow}</Eyebrow>}
      <Heading
        id={headingId}
        className={cn(
          size === "display" && "text-display",
          size === "h1" && "text-h1",
          size === "h2" && "text-h2",
          size === "h3" && "text-h3",
          inverse && "text-inverse-foreground",
        )}
      >
        <HighlightedText
          text={intro.title}
          highlight={intro.highlight}
          highlightClassName={inverse ? "text-accent" : undefined}
        />
      </Heading>
      {intro.description && (
        <p
          className={cn(
            // Hero banners (h1) keep the larger lead; section intros use the content size.
            Heading === "h1" ? "max-w-prose text-lead" : "max-w-prose text-prose",
            inverse ? "text-inverse-muted" : "text-muted-foreground",
            align === "center" && "mx-auto",
          )}
        >
          {intro.description}
        </p>
      )}
      {intro.cta && (
        <Link
          href={intro.cta.href}
          className={cn(
            buttonVariants({ variant: inverse ? "outline-inverse" : "soft" }),
            "group mt-2 w-fit",
          )}
        >
          {intro.cta.label}
          <ArrowRight aria-hidden className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
