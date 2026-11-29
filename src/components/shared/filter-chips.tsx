"use client";

import { cn } from "@/lib/cn";

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterChipsProps {
  options: readonly FilterOption[];
  value: string;
  onChange: (value: string) => void;
  /** Accessible name for the group. */
  label: string;
  /** `inverse` for navy surfaces (e.g. the footer). */
  tone?: "default" | "inverse";
  className?: string;
}

/** Single-select toggle chips (`aria-pressed`) — used by the doctor directory and gallery. */
export function FilterChips({
  options,
  value,
  onChange,
  label,
  tone = "default",
  className,
}: FilterChipsProps) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {options.map((option) => {
        const pressed = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={pressed}
            onClick={() => onChange(option.value)}
            className={cn(
              "h-button-h rounded-full border px-button-x text-button transition-colors",
              tone === "inverse"
                ? pressed
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-inverse-border text-inverse-muted hover:border-inverse-foreground hover:text-inverse-foreground"
                : pressed
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border-strong bg-surface text-muted-foreground hover:border-primary hover:text-heading",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
