import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

/**
 * Shared button styling — the ONLY way to style a button. Use with <Button> (actions), <ButtonLink>
 * (internal navigation) or pass `buttonVariants()` to <ExternalLink> (third-party hand-off).
 * Sizing is standardised (see docs/03-design-system.md § Buttons): only colour variants differ.
 */
export const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap",
    "transition-[background-color,color,border-color,box-shadow,translate] duration-200 ease-out-soft",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:size-[1.1em] [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-xs hover:bg-primary-hover",
        accent: "bg-accent text-accent-foreground shadow-xs hover:bg-accent-hover",
        outline:
          "border border-border-strong bg-surface text-heading hover:border-primary hover:bg-primary-50",
        "outline-inverse":
          "border border-inverse-muted/50 text-inverse-foreground hover:border-inverse-foreground hover:bg-inverse-raised",
        soft: "bg-primary-100 text-heading hover:bg-primary-200",
        ghost: "text-heading hover:bg-primary-100",
        link: "h-auto rounded-sm px-0 text-heading underline-offset-4 hover:underline",
      },
      /** One standard size for every button (tokens: --button-height, --button-padding-x, text-button). */
      size: {
        md: "h-button-h px-button-x text-button",
        icon: "size-button-h p-0",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export interface ButtonProps extends ComponentProps<"button">, ButtonVariantProps {}

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}

export interface ButtonLinkProps extends ComponentProps<typeof Link>, ButtonVariantProps {}

export function ButtonLink({ className, variant, size, ...props }: ButtonLinkProps) {
  return <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
