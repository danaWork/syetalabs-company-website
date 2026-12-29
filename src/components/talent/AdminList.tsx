"use client";

import Link from "next/link";
import { useState } from "react";
import { FIELDS, STATUSES } from "@/lib/talent/options";
import type { AdminProfile } from "@/lib/talent/profile";
import { availabilityText, availableNow, rateText, updatedText } from "./format";
import { fieldClass } from "./ui";

export default function AdminList({ profiles }: { profiles: AdminProfile[] }) {
  const [query, setQuery] = useState("");
  const [field, setField] = useState("");
  const [free, setFree] = useState("");
  const [status, setStatus] = useState("");
  const [minYears, setMinYears] = useState("");
  const [maxHourly, setMaxHourly] = useState("");

  const words = query.toLowerCase().split(/[\s,]+/).filter(Boolean);
  const shown = profiles.filter((p) => {
    const text = [p.full_name, p.email, p.headline, p.field, p.level, p.city, p.summary, p.admin_note, ...p.skills, ...p.experience.flatMap((j) => [j.title, j.company, ...j.points])]
      .join(" ")
      .toLowerCase();
    // A monthly-only rate is compared by the hour, at 160 hours a month.
    const hourly = p.hourly_usd ?? (p.monthly_usd ?? 0) / 160;
    return (
      words.every((w) => text.includes(w)) &&
      (!field || p.field === field) &&
      (!free || (free === "now" ? availableNow(p) : p.availability !== "no")) &&
      (status ? p.status === status : p.status !== "hidden") &&
      p.years >= Number(minYears) &&
      (!maxHourly || hourly <= Number(maxHourly))
    );
  });

  const toReview = profiles.filter((p) => p.status === "new").length;

  return (
    <>
      <p className="mt-2 text-ink-soft">
        {profiles.length} {profiles.length === 1 ? "profile" : "profiles"}, {toReview} to review
      </p>
      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.3fr_1.2fr_1.2fr_1fr]">
        <input aria-label="Search" type="search" placeholder="Skills, role or name" value={query} onChange={(e) => setQuery(e.target.value)} className={`${fieldClass} sm:col-span-2 lg:col-span-1`} />
        <input aria-label="Fewest years of experience" type="number" min={0} placeholder="Min years" value={minYears} onChange={(e) => setMinYears(e.target.value)} className={fieldClass} />
        <select aria-label="Field" value={field} onChange={(e) => setField(e.target.value)} className={fieldClass}>
          <option value="">All fields</option>
          {FIELDS.map((f) => <option key={f}>{f}</option>)}
        </select>
        <select aria-label="Availability" value={free} onChange={(e) => setFree(e.target.value)} className={fieldClass}>
          <option value="">Any availability</option>
          <option value="now">Available now</option>
          <option value="soon">Now or later</option>
        </select>
        <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)} className={fieldClass}>
          <option value="">All except hidden</option>
          {Object.entries(STATUSES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <input aria-label="Highest hourly rate in US dollars" type="number" min={0} placeholder="Max $/hour" value={maxHourly} onChange={(e) => setMaxHourly(e.target.value)} className={fieldClass} />
      </div>

      {shown.length === 0 ? (
        <p className="mt-12 text-lg text-ink-soft">
          {profiles.length ? "Nobody matches. Try fewer words or clear a filter." : "No profiles yet. Share syetalabs.org/talent in your WhatsApp group to get the first ones."}
        </p>
      ) : (
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {shown.map((p) => (
            <li key={p.id}>
              <Link href={`/talent/admin/${p.id}`} className="grid gap-x-8 gap-y-3 px-1 py-5 transition hover:bg-paper-deep md:grid-cols-[1.5fr_1.6fr_1fr] md:px-3">
                <div>
                  <p className="text-lg font-semibold">{p.full_name}</p>
                  <p className="text-ink-soft">{p.headline}</p>
                  <p className="mt-1 text-sm text-ink-soft">{p.level}, {p.years} {p.years === 1 ? "year" : "years"}{p.english && `, ${p.english} English`}</p>
                </div>
                <div className="flex flex-wrap content-start gap-1.5">
                  {p.skills.slice(0, 8).map((s) => <span key={s} className="rounded bg-paper-deep px-2 py-0.5 text-sm">{s}</span>)}
                  {p.skills.length > 8 && <span className="py-0.5 text-sm text-ink-soft">and {p.skills.length - 8} more</span>}
                </div>
                <div className="text-sm">
                  <p className={`font-semibold ${availableNow(p) ? "text-moss" : ""}`}>{availabilityText(p)}{p.hours_per_week > 0 && `, ${p.hours_per_week}h a week`}</p>
                  <p className="mt-0.5">{rateText(p)}</p>
                  <p className="mt-0.5 text-ink-soft">{updatedText(p.updated_at)}</p>
                  {p.added_by_us && <p className="mt-0.5 text-ink-soft">Added by our team</p>}
                  {p.status !== "approved" && <p className="mt-0.5 font-medium text-clay">{STATUSES[p.status]}</p>}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
