import { Globe } from "lucide-react";

import { clinicHoursContent } from "@/data/clinic-hours";
import { cn } from "@/lib/cn";

/** Clarifies that hours/status use the clinic's local time (helps out-of-town visitors). */
export function TimeZoneNote({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-1.5 text-caption text-muted-foreground",
        className,
      )}
    >
      <Globe aria-hidden className="size-3.5 shrink-0 text-accent-ink" />
      {clinicHoursContent.timeZoneNote}
    </p>
  );
}
