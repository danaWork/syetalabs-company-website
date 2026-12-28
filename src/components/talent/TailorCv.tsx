"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CvContent } from "@/lib/talent/text";
import ExperienceEditor from "./ExperienceEditor";
import { buttonClass, fieldClass, quietButtonClass, send } from "./ui";

type Draft = { job_title: string; missing: string[]; content: CvContent; notice: string };

export default function TailorCv({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [jobText, setJobText] = useState("");
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [cv, setCv] = useState<CvContent | null>(null);
  const [skills, setSkills] = useState("");
  const [missing, setMissing] = useState<string[]>([]);
  const [useId, setUseId] = useState<string | null>(null);
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  async function tailor(e: React.FormEvent) {
    e.preventDefault();
    setBusy("tailor");
    setMessage(null);
    const res = await send<Draft>(`/api/talent/admin/${id}/tailor`, "POST", { job_text: jobText });
    setBusy("");
    if (!res.ok || !res.content) return setMessage({ ok: false, text: res.error ?? "Please try again." });
    setCv(res.content);
    setSkills(res.content.skills.join(", "));
    setTitle(res.job_title ?? "");
    setMissing(res.missing ?? []);
    setUseId(null);
    if (res.notice) setMessage({ ok: false, text: res.notice });
  }

  async function makePdf() {
    if (!cv) return;
    setBusy("pdf");
    setMessage(null);
    const content = {
      ...cv,
      skills: skills.split(",").map((k) => k.trim()).filter(Boolean),
      experience: cv.experience.map((j) => ({ ...j, points: j.points.filter((t) => t.trim()) })),
    };
    const res = await send<{ use_id: string; notified: boolean }>(`/api/talent/admin/${id}/use`, "POST", {
      use_id: useId, job_title: title, company, job_text: jobText, content,
    });
    setBusy("");
    if (!res.ok || !res.use_id) return setMessage({ ok: false, text: res.error ?? "Please try again." });
    setUseId(res.use_id);
    setMessage(
      res.notified
        ? { ok: true, text: `The PDF is downloading, and ${name} has been told by email.` }
        : { ok: false, text: `The PDF is downloading, but the email to ${name} didn't go through. Please tell them on WhatsApp.` },
    );
    window.location.href = `/api/talent/uses/${res.use_id}`;
    router.refresh();
  }

  const area = (label: string, value: string, rows: number, onChange: (v: string) => void) => (
    <label className="block">
      <span className="mb-2 block text-sm font-medium">{label}</span>
      <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} className={fieldClass} />
    </label>
  );

  return (
    <section className="rounded-lg border border-line p-5 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-[-0.02em]">Make a CV for a job</h2>
      <form onSubmit={tailor} className="mt-4">
        <label htmlFor="job_text" className="mb-2 block text-sm font-medium">Job description</label>
        <textarea
          id="job_text" required minLength={30} maxLength={20000} rows={cv ? 4 : 10} value={jobText}
          onChange={(e) => setJobText(e.target.value)} placeholder="Paste the whole job post here" className={fieldClass}
        />
        <button disabled={busy !== ""} className={`${cv ? quietButtonClass : buttonClass} mt-4`}>
          {busy === "tailor" ? "Writing the CV..." : cv ? "Write it again" : "Write the CV"}
        </button>
      </form>

      {cv && (
        <div className="mt-8 space-y-6 border-t border-line pt-7">
          <p className="leading-relaxed text-ink-soft">
            Read it before you send it. It uses only what {name} told us, and leaves out their surname and contact details.
          </p>
          {missing.length > 0 && (
            <div className="rounded-md bg-paper-deep p-4">
              <p className="font-medium">The job asks for these, but {name}&apos;s profile doesn&apos;t show them</p>
              <ul className="mt-1.5 list-disc pl-5 text-ink-soft">{missing.map((m) => <li key={m}>{m}</li>)}</ul>
            </div>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <label>
              <span className="mb-2 block text-sm font-medium">Job title</span>
              <input value={title} maxLength={120} onChange={(e) => setTitle(e.target.value)} className={fieldClass} />
              <span className="mt-1.5 block text-sm text-ink-soft">{name} sees this in the email</span>
            </label>
            <label>
              <span className="mb-2 block text-sm font-medium">Company (optional)</span>
              <input value={company} maxLength={120} onChange={(e) => setCompany(e.target.value)} className={fieldClass} />
              <span className="mt-1.5 block text-sm text-ink-soft">Only you see this</span>
            </label>
          </div>
          {area("Headline", cv.headline, 1, (headline) => setCv({ ...cv, headline }))}
          {area("Summary", cv.summary, 5, (summary) => setCv({ ...cv, summary }))}
          {area("Skills", skills, 3, setSkills)}
          <div>
            <p className="mb-2 text-sm font-medium">Experience</p>
            <ExperienceEditor jobs={cv.experience} onChange={(experience) => setCv({ ...cv, experience })} />
          </div>
          {area("Education, one on each line", cv.education.join("\n"), 3, (v) => setCv({ ...cv, education: v.split("\n") }))}
          <button onClick={makePdf} disabled={busy !== ""} className={buttonClass}>
            {busy === "pdf" ? "Making the PDF..." : useId ? "Download the PDF again" : `Download PDF and tell ${name}`}
          </button>
        </div>
      )}
      {message && (
        <p role="status" className={`mt-5 rounded-md border px-4 py-3 ${message.ok ? "border-leaf/50 bg-leaf/10" : "border-clay/40 bg-clay/10"}`}>
          {message.text}
        </p>
      )}
    </section>
  );
}
