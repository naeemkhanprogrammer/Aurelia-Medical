import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Every type-scale token from tokens.css (§ 4). tailwind-merge must know them, otherwise it
 * treats e.g. `text-caption` like a colour and drops it when merged with `text-muted-foreground`.
 * Keep in sync with the `--text-*` utilities in globals.css.
 */
export const TYPE_SCALE = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "title",
  "lead",
  "prose",
  "body",
  "body-sm",
  "caption",
  "label",
  "eyebrow",
  "button",
  "micro",
  "monogram",
] as const;

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: [...TYPE_SCALE] }],
    },
  },
});

/** Compose class names; later Tailwind classes win over earlier conflicting ones. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
