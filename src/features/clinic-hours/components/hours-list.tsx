"use client";

import { contactConfig } from "@/config/contact";
import { uiStrings } from "@/data/common";
import { cn } from "@/lib/cn";
import { formatHours } from "@/lib/format";
import { hoursForView } from "@/lib/opening-hours";
import { selectHoursView, useUiStore } from "@/store/ui-store";

export interface HoursListProps {
  tone?: "default" | "inverse";
  className?: string;
}

/**
 * Clinic hours as a definition list (footer, Contact, Booking). Shows the grouped or per-day
 * view chosen in the shared store, plus the statutory-holiday note.
 */
export function HoursList({ tone = "default", className }: HoursListProps) {
  const view = useUiStore(selectHoursView);
  const rows = hoursForView(contactConfig.hours, view);
  const inverse = tone === "inverse";

  return (
    <div className={className}>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-body-sm">
        {rows.map((entry) => (
          <div key={entry.label} className="contents">
            <dt className={inverse ? "text-inverse-foreground" : "font-medium text-heading"}>
              {entry.label}
            </dt>
            <dd className={inverse ? "text-inverse-muted" : "text-muted-foreground"}>
              {formatHours(entry, uiStrings.closed)}
            </dd>
          </div>
        ))}
      </dl>
      <p
        className={cn(
          "mt-3 text-caption",
          inverse ? "text-inverse-muted" : "text-muted-foreground",
        )}
      >
        {contactConfig.holidayNote}
      </p>
    </div>
  );
}
