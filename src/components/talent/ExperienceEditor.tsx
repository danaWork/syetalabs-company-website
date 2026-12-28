"use client";

import type { Job } from "@/lib/talent/text";
import { fieldClass, quietButtonClass } from "./ui";

/** Edits a list of jobs. Points are typed one on each line. */
export default function ExperienceEditor({ jobs, onChange }: { jobs: Job[]; onChange: (jobs: Job[]) => void }) {
  const set = (i: number, change: Partial<Job>) => onChange(jobs.map((j, k) => (k === i ? { ...j, ...change } : j)));
  const small = `${fieldClass} px-3 py-2`;
  return (
    <div className="space-y-4">
      {jobs.map((j, i) => (
        <div key={i} className="rounded-lg border border-line p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <input aria-label={`Job ${i + 1} title`} placeholder="Job title" maxLength={120} value={j.title} onChange={(e) => set(i, { title: e.target.value })} className={`${small} sm:col-span-2`} />
            <input aria-label={`Job ${i + 1} company`} placeholder="Company" maxLength={120} value={j.company} onChange={(e) => set(i, { company: e.target.value })} className={small} />
            <input aria-label={`Job ${i + 1} dates`} placeholder="Jan 2021 to now" maxLength={60} value={j.dates} onChange={(e) => set(i, { dates: e.target.value })} className={small} />
          </div>
          <textarea
            aria-label={`Job ${i + 1} work, one point on each line`} placeholder="What you did and the result, one point on each line"
            rows={Math.min(9, Math.max(3, j.points.join("\n").length / 75 + j.points.length / 2))} value={j.points.join("\n")}
            onChange={(e) => set(i, { points: e.target.value.split("\n") })} className={`${small} mt-3`}
          />
          <button type="button" onClick={() => onChange(jobs.filter((_, k) => k !== i))} className="mt-1 text-sm font-medium text-ink-soft underline underline-offset-2 hover:text-clay">
            Remove this job
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...jobs, { title: "", company: "", dates: "", points: [] }])} className={quietButtonClass}>
        Add a job
      </button>
    </div>
  );
}
