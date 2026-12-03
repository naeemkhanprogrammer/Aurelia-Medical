import Image from "next/image";
import { useId } from "react";

import { brandAssets, brandWordmark, logoMark, logoSource } from "@/config/brand";
import { cn } from "@/lib/cn";

/**
 * `LogoMark` — vector of the brand mark (geometry in config/brand.ts#logoMark), used for the
 * home-hero graphic and decorative watermarks (hero/CTA backgrounds, avatars, 404). Follows
 * design tokens (metallic gold gradient: --logo-gold-highlight → --logo-gold → --logo-gold-shadow). The full logo (`Logo`) is the client's raster file.
 */
export function LogoMark({ className }: { className?: string }) {
  // One gradient per instance (the mark appears several times per page); ids must be unique.
  const gradientId = `logo-gold-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const paint = `url(#${gradientId})`;
  const { gradient } = logoMark;
  const stopColors = ["var(--logo-gold-highlight)", "var(--logo-gold)", "var(--logo-gold-shadow)"];

  return (
    <svg
      viewBox={logoMark.viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1={gradient.x1}
          y1={gradient.y1}
          x2={gradient.x2}
          y2={gradient.y2}
        >
          {gradient.stops.map((offset, index) => (
            <stop key={offset} offset={offset} style={{ stopColor: stopColors[index] }} />
          ))}
        </linearGradient>
      </defs>
      <path d={logoMark.arc} stroke={paint} strokeWidth={logoMark.arcWidth} strokeLinecap="round" />
      <path d={logoMark.letter} fill={paint} />
      <path d={logoMark.serifs} fill={paint} />
      <path d={logoMark.baseline} fill={paint} />
      <path
        d={logoMark.pulse}
        stroke={paint}
        strokeWidth={logoMark.pulseWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export interface LogoProps {
  /** Placement size: `sm` mobile menu, `md` header, `lg` footer. */
  size?: "sm" | "md" | "lg";
  /** `inverse` on navy surfaces (footer). Only affects the code-built lockup. */
  tone?: "default" | "inverse";
  /** Load eagerly (use for the above-the-fold header logo only). Image logo only. */
  preload?: boolean;
  className?: string;
}

/** Image-logo height classes + matching `sizes` hints (rendered width = height × aspect ratio 1.6). */
const imageSize: Record<NonNullable<LogoProps["size"]>, { className: string; sizes: string }> = {
  sm: { className: "h-14", sizes: "90px" },
  md: { className: "h-14 sm:h-16", sizes: "(min-width: 640px) 103px, 90px" },
  lg: { className: "h-24", sizes: "154px" },
};

/**
 * Site logo. `logoSource` in config/brand.ts picks the code-built horizontal lockup or the
 * image file (`brandAssets.logo`) — a one-line switch (docs/03-design-system.md § Logo).
 */
export function Logo({ size = "md", tone = "default", preload, className }: LogoProps) {
  if (logoSource === "lockup") return <LogoLockup size={size} tone={tone} className={className} />;

  const { logo } = brandAssets;
  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      preload={preload}
      sizes={imageSize[size].sizes}
      className={cn("w-auto rounded-md", imageSize[size].className, className)}
    />
  );
}

/**
 * Horizontal logo built from the vector mark + live text (brand board "03 Horizontal logo"):
 * mark · divider · AURELIA over the tagline. Sizes/colours come from tokens (tokens.css § 7,
 * `.logo-lockup` in globals.css); no background, so it works on light and navy surfaces.
 */
function LogoLockup({
  size,
  tone,
  className,
}: Required<Pick<LogoProps, "size" | "tone">> & {
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={brandAssets.logo.alt}
      data-size={size}
      data-tone={tone}
      className={cn("logo-lockup", className)}
    >
      <LogoMark className="logo-lockup__mark" />
      <span aria-hidden className="logo-lockup__divider" />
      <span aria-hidden className="logo-lockup__text">
        <span className="logo-lockup__wordmark">
          {[...brandWordmark.primary].map((letter, index) => (
            <span key={index}>{letter}</span>
          ))}
        </span>
        <span className="logo-lockup__tagline">{brandWordmark.secondary}</span>
      </span>
    </span>
  );
}
