import { Hourglass } from "lucide-react";
import type { CSSProperties } from "react";

import { Badge } from "@/components/ui/badge";
import { waitTimeWidget } from "@/config/wait-time-widget";
import { clinicHoursContent } from "@/data/clinic-hours";
import { cn } from "@/lib/cn";

/**
 * Slot for the clinic's third-party walk-in wait-time widget (config/wait-time-widget.ts):
 * a tidy placeholder today, the provider's iframe once `mode` is "embed".
 */
export function WaitTimeWidget({ className }: { className?: string }) {
  const t = clinicHoursContent.waitTimes;
  if (waitTimeWidget.mode === "hidden") return null;
  /** One height for both: the embed's height and the placeholder's desktop min-height. */
  const style = { "--wait-time-height": waitTimeWidget.height } as CSSProperties;

  if (waitTimeWidget.mode === "embed") {
    return (
      <iframe
        src={waitTimeWidget.embedUrl}
        title={t.iframeTitle}
        loading="lazy"
        style={style}
        className={cn("h-(--wait-time-height) w-full rounded-lg border border-border", className)}
      />
    );
  }

  return (
    <div
      style={style}
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border-strong bg-surface-muted p-6 text-center lg:min-h-(--wait-time-height)",
        className,
      )}
    >
      <span className="grid size-11 place-items-center rounded-full bg-accent-50 text-accent-ink ring-1 ring-accent-200">
        <Hourglass aria-hidden className="size-5" />
      </span>
      <h3 className="font-sans text-title">{t.title}</h3>
      <p className="max-w-xs text-center text-body-sm text-muted-foreground">{t.description}</p>
      <Badge variant="accent">{t.badge}</Badge>
    </div>
  );
}
