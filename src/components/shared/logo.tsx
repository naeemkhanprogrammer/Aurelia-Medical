import Image from "next/image";

import { brandAssets, logoMark } from "@/config/brand";
import { cn } from "@/lib/cn";

/**
 * `LogoMark` — vector of the brand mark (geometry in config/brand.ts#logoMark), used for the
 * home-hero graphic and decorative watermarks (hero/CTA backgrounds, avatars, 404). Follows
 * design tokens via `currentColor`. The full logo (`Logo`) is the client's raster file.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox={logoMark.viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      focusable="false"
      className={cn("text-accent", className)}
    >
      <path
        d={logoMark.arc}
        stroke="currentColor"
        strokeWidth={logoMark.arcWidth}
        strokeLinecap="round"
      />
      <path d={logoMark.letter} fill="currentColor" />
      <path d={logoMark.serifs} fill="currentColor" />
      <path d={logoMark.baseline} fill="currentColor" />
      <path
        d={logoMark.pulse}
        stroke="currentColor"
        strokeWidth={logoMark.pulseWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export interface LogoProps {
  /** Visual size; the image keeps its aspect ratio. */
  size?: "sm" | "md" | "lg";
  /** Load eagerly (use for the above-the-fold header logo only). */
  preload?: boolean;
  className?: string;
}

/** Height classes + matching `sizes` hints (rendered width = height × aspect ratio 1.6). */
const sizeConfig: Record<NonNullable<LogoProps["size"]>, { className: string; sizes: string }> = {
  sm: { className: "h-14", sizes: "90px" },
  md: { className: "h-14 sm:h-16", sizes: "(min-width: 640px) 103px, 90px" },
  lg: { className: "h-24", sizes: "154px" },
};

/**
 * Brand logo (client JPEG with a navy background — see config/brand.ts). Rendered with
 * next/image so it is served as AVIF/WebP at the exact size needed. Rounded so it sits as a
 * badge on light surfaces.
 */
export function Logo({ size = "md", preload, className }: LogoProps) {
  const { logo } = brandAssets;
  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      preload={preload}
      sizes={sizeConfig[size].sizes}
      className={cn("w-auto rounded-md", sizeConfig[size].className, className)}
    />
  );
}
