"use client";

import { clinicHoursContent as t } from "@/data/clinic-hours";
import { uiStrings } from "@/data/common";
import { useCurrentMinute } from "@/hooks/use-current-minute";
import { cn } from "@/lib/cn";
import { formatTime } from "@/lib/format";
import { getZonedNow, hoursForView } from "@/lib/opening-hours";
import { selectHoursView, useUiStore } from "@/store/ui-store";
import type { OpeningHours } from "@/types/site";

export interface HoursTilesProps {
  hours: readonly OpeningHours[];
  timeZone: string;
  className?: string;
}

/** Grid per view: grouped rows (3 today) vs one tile per weekday (7). */
const gridByView = {
  grouped: "grid-cols-2 sm:grid-cols-3",
  daily: "grid-cols-2 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4",
} as const;

/**
 * Opening hours as tiles, in the grouped or per-day view chosen in the shared store. After
 * hydration, today's tile is highlighted (in the clinic's time zone). Only colours change, so
 * there is no layout shift.
 */
export function HoursTiles({ hours, timeZone, className }: HoursTilesProps) {
  const now = useCurrentMinute();
  const today = now ? getZonedNow(now, timeZone).day : null;
  const view = useUiStore(selectHoursView);
  const rows = hoursForView(hours, view);

  return (
    <ul className={cn("grid gap-3", gridByView[view], className)}>
      {rows.map((entry) => {
        const isToday = today !== null && entry.days.includes(today);
        const isOpenDay = Boolean(entry.opens && entry.closes);
        return (
          <li
            key={entry.label}
            aria-current={isToday ? "date" : undefined}
            className={cn(
              "relative flex flex-col rounded-lg border px-4 py-3 transition-colors duration-300 sm:py-3.5",
              isToday
                ? "border-primary bg-primary text-primary-foreground shadow-raised"
                : "border-border bg-canvas",
            )}
          >
            {isToday && (
              <span className="absolute -top-2.5 right-3 rounded-full bg-accent px-2.5 py-0.5 text-micro text-accent-foreground uppercase shadow-xs ring-2 ring-surface">
                {t.today}
              </span>
            )}
            <span
              className={cn(
                "text-label uppercase",
                isToday ? "text-accent-soft" : "text-accent-ink",
              )}
            >
              {entry.label}
            </span>
            {isOpenDay && entry.opens && entry.closes ? (
              <span
                className={cn(
                  "mt-1.5 text-body-sm font-semibold",
                  isToday ? "text-inverse-foreground" : "text-heading",
                )}
              >
                <span className="whitespace-nowrap">{formatTime(entry.opens)}</span>
                <span aria-hidden> – </span>
                <span className="sr-only"> to </span>
                <span className="whitespace-nowrap">{formatTime(entry.closes)}</span>
              </span>
            ) : (
              <span
                className={cn(
                  "mt-1.5 text-body-sm font-medium",
                  isToday ? "text-inverse-muted" : "text-muted-foreground",
                )}
              >
                {uiStrings.closed}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
