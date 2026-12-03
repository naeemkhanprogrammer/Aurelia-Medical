import { uiStrings } from "@/data/common";
import type { OpeningHours, PostalAddress } from "@/types/site";

/** "08:00" → "8:00 AM", "16:30" → "4:30 PM" (12-hour clock, labels from uiStrings). */
export function formatTime(hhmm: string): string {
  const [h = "0", m = "0"] = hhmm.split(":");
  const hours = Number(h);
  const suffix = hours >= 12 ? uiStrings.timeSuffix.pm : uiStrings.timeSuffix.am;
  return `${hours % 12 || 12}:${m.padStart(2, "0")} ${suffix}`;
}

export function formatHours(entry: OpeningHours, closedLabel: string): string {
  if (!entry.opens || !entry.closes) return closedLabel;
  return `${formatTime(entry.opens)} – ${formatTime(entry.closes)}`;
}

export function formatAddressLines(address: PostalAddress): [string, string] {
  return [address.street, `${address.city}, ${address.regionCode} ${address.postalCode}`];
}

export function formatAddress(address: PostalAddress): string {
  return `${address.street}, ${address.city}, ${address.regionCode} ${address.postalCode}, ${address.country}`;
}

/** "Dr. Saima Tehsin, MD, CCFP" — or just the name when there are no credentials. */
export function formatNameWithCredentials(person: { name: string; credentials: string }): string {
  return person.credentials ? `${person.name}, ${person.credentials}` : person.name;
}

/** Initials for monogram avatars: "Dr. Basma Salman" → "BS" */
export function getInitials(name: string): string {
  return name
    .replace(/^Dr\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Split `text` around the first occurrence of `highlight` for accent styling. */
export function splitHighlight(text: string, highlight?: string): [string, string, string] {
  if (!highlight) return [text, "", ""];
  const index = text.indexOf(highlight);
  if (index === -1) return [text, "", ""];
  return [text.slice(0, index), highlight, text.slice(index + highlight.length)];
}
