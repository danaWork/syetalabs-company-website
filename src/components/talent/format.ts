import type { Profile } from "@/lib/talent/profile";

const DAY = 86_400_000;

export function availabilityText(p: Pick<Profile, "availability" | "available_from">) {
  if (p.availability === "no") return "Not available";
  if (p.availability === "unknown") return "Availability not confirmed";
  if (p.availability === "from" && p.available_from && !availableNow(p)) {
    return `From ${new Date(`${p.available_from}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}`;
  }
  return "Available now";
}

export function availableNow(p: Pick<Profile, "availability" | "available_from">) {
  return p.availability === "now" || (p.availability === "from" && (p.available_from ?? "") <= new Date().toISOString().slice(0, 10));
}

export function rateText(p: Pick<Profile, "hourly_usd" | "monthly_usd">) {
  return [p.hourly_usd && `$${p.hourly_usd}/hour`, p.monthly_usd && `$${p.monthly_usd.toLocaleString("en-US")}/month`]
    .filter(Boolean)
    .join(", ") || "Rate not given";
}

export function updatedText(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / DAY);
  return days < 1 ? "Updated today" : days === 1 ? "Updated yesterday" : `Updated ${days} days ago`;
}

export function dateText(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Colombo" });
}
