import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Lang } from "@/lib/i18n/config";

/** Merge conditional class names and resolve Tailwind conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format an ISO date into a stable, human-readable label. */
export function formatDate(
  iso: string,
  lang: Lang = "el",
  options?: Intl.DateTimeFormatOptions,
) {
  return new Intl.DateTimeFormat(lang === "el" ? "el-GR" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
    ...options,
  }).format(new Date(iso));
}

export function daysUntil(iso: string, from: Date = new Date()): number {
  const target = new Date(`${iso}T00:00:00Z`).getTime();
  const start = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  return Math.max(0, Math.round((target - start) / 86_400_000));
}

export function initials(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

export function minutesLabel(minutes: number, lang: Lang = "el") {
  const m = lang === "el" ? "λ" : "m";
  const h = lang === "el" ? "ω" : "h";
  if (minutes < 60) return `${minutes}${m}`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours}${h}` : `${hours}${h} ${rest}${m}`;
}

export function clamp(value: number, min = 0, max = 100) {
  return Math.min(max, Math.max(min, value));
}

export function greeting(date: Date = new Date(), lang: Lang = "el") {
  const hour = date.getHours();
  if (lang === "el") {
    if (hour < 12) return "Καλημέρα";
    if (hour < 18) return "Καλό απόγευμα";
    return "Καλησπέρα";
  }
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}
