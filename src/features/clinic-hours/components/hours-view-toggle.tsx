"use client";

import { FilterChips } from "@/components/shared/filter-chips";
import { hoursDisplay } from "@/config/hours-display";
import { clinicHoursContent as t } from "@/data/clinic-hours";
import { selectHoursView, selectSetHoursView, useUiStore } from "@/store/ui-store";
import type { HoursView } from "@/types/site";

/**
 * TEMPORARY switch between the grouped (Mon – Fri) and per-day hours views, so the clinic can
 * compare both. Hidden everywhere with `hoursDisplay.showViewToggle = false`.
 */
export function HoursViewToggle({
  tone,
  className,
}: {
  tone?: "default" | "inverse";
  className?: string;
}) {
  const view = useUiStore(selectHoursView);
  const setView = useUiStore(selectSetHoursView);
  if (!hoursDisplay.showViewToggle) return null;

  const options = (Object.keys(t.viewOptions) as HoursView[]).map((value) => ({
    value,
    label: t.viewOptions[value],
  }));

  return (
    <FilterChips
      label={t.viewToggleLabel}
      value={view}
      onChange={(value) => setView(value as HoursView)}
      options={options}
      tone={tone}
      className={className}
    />
  );
}
