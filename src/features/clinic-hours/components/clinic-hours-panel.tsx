import { ArrowUpRight, Clock, MapPin } from "lucide-react";

import { ExternalLink } from "@/components/shared/external-link";
import { PhoneLink } from "@/components/shared/phone-link";
import { buttonVariants } from "@/components/ui/button";
import { contactConfig } from "@/config/contact";
import { cn } from "@/lib/cn";
import { formatAddressLines } from "@/lib/format";
import type { ClinicHoursPanelContent } from "@/types/content";

import { HoursTiles } from "./hours-tiles";
import { HoursViewToggle } from "./hours-view-toggle";
import { OpenStatus } from "./open-status";
import { TimeZoneNote } from "./time-zone-note";
import { WaitTimeWidget } from "./wait-time-widget";

/**
 * Home-page clinic-hours card that overlaps the hero. Left: heading + view toggle, live
 * open/closed status, compact day tiles (today highlighted) and the Call button. Right: the
 * slot for the clinic's third-party wait-time widget (config/wait-time-widget.ts).
 */
export function ClinicHoursPanel({ content }: { content: ClinicHoursPanelContent }) {
  const { hours, timeZone, hoursNote, holidayNote, address, map } = contactConfig;
  const [street, city] = formatAddressLines(address);

  return (
    <section aria-labelledby="clinic-hours-heading" className="relative z-10 -mt-hero-overlap">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-xl border border-border bg-surface shadow-floating">
        {/* Gold accent rule */}
        <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-accent" />

        <div className="grid gap-5 p-5 pt-4 sm:gap-6 sm:p-8 sm:pt-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-8">
          {/* Left: everything about the hours. */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-accent">
                  <Clock aria-hidden className="size-5" />
                </span>
                <h2 id="clinic-hours-heading" className="text-h3">
                  {content.title}
                </h2>
              </div>
              <HoursViewToggle />
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
              <OpenStatus className="min-h-7" />
              <TimeZoneNote />
            </div>
            <HoursTiles hours={hours} timeZone={timeZone} className="mt-3" />
            <PhoneLink
              prefix={content.callPrefix}
              className={cn(buttonVariants({ variant: "outline" }), "mt-3 w-full sm:w-fit")}
            />
          </div>

          {/* Right: reserved for the clinic's walk-in wait-time widget. */}
          <WaitTimeWidget className="lg:h-full" />
        </div>

        <div className="flex flex-col gap-2 border-t border-border bg-surface-muted px-6 py-3 text-body-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="flex items-start gap-2 text-start text-muted-foreground">
            <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-ink" />
            <span>
              {street}, {city}
              <span className="mx-2 text-border-strong" aria-hidden>
                ·
              </span>
              <ExternalLink
                href={map.directionsUrl}
                className="inline-flex items-center gap-1 font-semibold text-heading underline-offset-4 hover:underline"
              >
                {content.directionsLabel}
                <ArrowUpRight aria-hidden className="size-3.5" />
              </ExternalLink>
            </span>
          </p>
          <p className="text-start text-muted-foreground">
            {holidayNote}
            <span className="mx-2 text-border-strong" aria-hidden>
              ·
            </span>
            {hoursNote}
          </p>
        </div>
      </div>
    </section>
  );
}
