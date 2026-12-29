/** 077 123 4567, +94 77 123 4567 and 0094771234567 all become 94771234567. */
export function normalisePhone(value: string): string {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("+")) return digits;
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.startsWith("0")) return `94${digits.slice(1)}`;
  if (/^7\d{8}$/.test(digits)) return `94${digits}`;
  return digits;
}

export function firstName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  // "W. M. Kasun Perera" goes by Kasun, so skip initials.
  return parts.find((p) => p.replace(/\./g, "").length > 2) ?? parts[0];
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Takes contact details and the person's other names out of text that a client will read,
 * so the client talks to Syeta Labs. It catches the common forms; a person still reads the
 * profile before it is sent.
 */
export function clientSafe(text: string, fullName: string): string {
  let out = text
    .replace(/[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}/gi, "")
    .replace(/\bhttps?:\/\/\S+/gi, "")
    .replace(/\bwww\.\S+/gi, "")
    .replace(/\b(?:[a-z0-9-]+\.)*(?:linkedin|github|gitlab|behance|dribbble|facebook|instagram|upwork|fiverr|medium|wa)\.(?:com|net|me)(?:\/\S*)?/gi, "")
    // Phone numbers: a leading + or 0 and at least 9 digits, with spaces, dots or dashes between.
    .replace(/(?:\+|\b0)(?!\d[.\s-](?:19|20)\d\d)\d(?:[\s().-]?\d){7,13}\b/g, "");

  const first = firstName(fullName);
  for (const part of fullName.trim().split(/\s+/)) {
    const bare = part.replace(/\./g, "");
    if (part === first || bare.length < 3) continue;
    out = out.replace(new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(part)}(?![\\p{L}\\p{N}])`, "giu"), "");
  }
  return out
    .replace(/\(\s*\)/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/ +([.,;:!?])/g, "$1")
    .trim();
}

export type Job = { title: string; company: string; dates: string; points: string[] };

/** The part of a CV that is written for one job, and that we can edit before the PDF is made. */
export type CvContent = { headline: string; summary: string; skills: string[]; experience: Job[]; education: string[] };

/** The other facts printed on the PDF. No surname, contact details, links or rates. */
export type CvFacts = { ref: string; name: string; level: string; years: number; english: string; availability: string; hours: number };

const lines = (text: string) => text.split("\n").map((l) => l.replace(/^\s*[-*•]\s*/, "").trim()).filter(Boolean);

export function safeContent(c: CvContent, fullName: string): CvContent {
  const safe = (t: string) => clientSafe(t, fullName);
  return {
    headline: safe(c.headline),
    summary: safe(c.summary),
    skills: c.skills.map(safe).filter(Boolean),
    experience: c.experience.map((j) => ({
      title: safe(j.title), company: safe(j.company), dates: j.dates, points: j.points.map(safe).filter(Boolean),
    })),
    education: c.education.map(safe).filter(Boolean),
  };
}

export function profileContent(p: {
  full_name: string; headline: string; summary: string; skills: string[]; experience: Job[]; education: string;
}): CvContent {
  return safeContent({ ...p, education: lines(p.education) }, p.full_name);
}

export function cvFacts(p: {
  id: string; full_name: string; level: string; years: number; english: string; availability: string;
  available_from: string | null; hours_per_week: number;
}): CvFacts {
  const from = p.available_from && p.available_from > new Date().toISOString().slice(0, 10) ? p.available_from : null;
  return {
    ref: `SL-${p.id.slice(0, 6).toUpperCase()}`,
    name: firstName(p.full_name),
    level: p.level,
    years: p.years,
    english: p.english,
    availability:
      p.availability === "no" || p.availability === "unknown"
        ? "On request"
        : p.availability === "from" && from
          ? new Date(`${from}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
          : "Now",
    hours: p.hours_per_week,
  };
}

export type Tailored = { headline: string; summary: string; skills: string[]; experience: { index: number; points: string[] }[] };

const words = (t: string) => t.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}+#]*/gu) ?? [];

/**
 * Applies the AI's rewording, but keeps the person's own text wherever the new text claims
 * something the profile doesn't: a new number, a more senior title, or a tool or name that
 * only appears in the job description. Job titles, employers, dates and education never change.
 */
export function applyTailoring(base: CvContent, ai: Tailored, jobText: string): CvContent {
  const known = new Set(
    words([base.headline, base.summary, ...base.skills, ...base.education, ...base.experience.flatMap((j) => [j.title, j.company, j.dates, ...j.points])].join(" ")),
  );
  const wanted = new Set(words(jobText));
  const senior = new Set(["lead", "senior", "principal", "staff", "head", "architect", "manager", "expert", "director"]);

  const honest = (text: string, isTitle = false) =>
    text.split(/(?<=[.!?])\s+/).every((sentence) =>
      (sentence.match(/[\p{L}\p{N}][\p{L}\p{N}+#]*/gu) ?? []).every((w, i) => {
        const lower = w.toLowerCase();
        if (known.has(lower)) return true;
        if (/\d/.test(w)) return false;
        if (senior.has(lower)) return false;
        // The first word of a sentence is capitalised anyway, so it says nothing about being a name.
        return !(wanted.has(lower) && /\p{Lu}/u.test(w) && (isTitle || i > 0));
      }),
    );

  const own = new Map(base.skills.map((k) => [k.toLowerCase(), k]));
  const first = [...new Set(ai.skills.map((k) => own.get(k.trim().toLowerCase())).filter((k) => k !== undefined))];
  return {
    headline: ai.headline.trim() && honest(ai.headline, true) ? ai.headline.trim() : base.headline,
    summary: ai.summary.trim() && honest(ai.summary) ? ai.summary.trim() : base.summary,
    skills: [...first, ...base.skills.filter((k) => !first.includes(k))],
    experience: base.experience.map((job, index) => {
      const points = ai.experience.find((e) => e.index === index)?.points.map((t) => t.trim()).filter(Boolean) ?? [];
      return points.length && points.every((t) => honest(t)) ? { ...job, points } : job;
    }),
    education: base.education,
  };
}

export type Contacts = { email: string; full_name: string; whatsapp: string; linkedin_url: string; portfolio_url: string };

/** Finds contact details in a CV on our own server, so they never go to the AI service. */
export function findContacts(text: string, links: string[], ownEmail = ""): Contacts {
  const all = [...links, ...(text.match(/(?:https?:\/\/|www\.)\S+|(?:linkedin|github)\.com\/\S+/gi) ?? [])]
    .filter((l) => !/^(mailto|tel):/i.test(l))
    .map((l) => l.replace(/[),.;]+$/, ""));
  const phone = text.match(/(?:\+|\b0)(?!\d[.\s-](?:19|20)\d\d)\d(?:[\s().-]?\d){7,13}\b/)?.[0] ??
    links.find((l) => /^tel:/i.test(l))?.slice(4) ?? "";
  const rows = text.split("\n").map((l) => l.replace(/\s+/g, " ").trim());
  const names = (list: string[]) =>
    list.filter(
      (l) =>
        /^(?:[\p{Lu}][\p{L}'’.-]*\s){1,4}[\p{Lu}][\p{L}'’.-]*$/u.test(l) &&
        !/\b(curriculum|resume|vitae|profile|engineer|developer|designer|manager|accountant|summary|experience|address|about|contact|skills|lead|analyst)\b/i.test(l),
    );
  // A name often shows up in the person's own email or profile address. That finds it even when a
  // two-column layout puts it in the middle of the text.
  const handles = [ownEmail, ...links, ...(text.match(/\S+@\S+/g) ?? []), ...all]
    .filter((l) => l.includes("@") || /linkedin\.com\/in\//i.test(l))
    .map((l) => l.replace(/@.*|^mailto:/gi, ""))
    .join(" ")
    .toLowerCase();
  const inHandle = (l: string) => l.toLowerCase().split(/[\s.]+/).some((w) => w.length > 3 && handles.includes(w));
  const name = names(rows).find((l) => l.split(" ").length <= 4 && inHandle(l)) ?? names(rows.slice(0, 12))[0];
  const title = (s: string) => (s === s.toUpperCase() ? s.toLowerCase().replace(/(^|[\s.'-])\p{L}/gu, (c) => c.toUpperCase()) : s);
  return {
    full_name: name ? title(name) : "",
    email: (text.match(/[^\s@<>()|,;:]+@[^\s@<>()|,;:]+\.[a-z]{2,}/i)?.[0] ?? links.find((l) => /^mailto:/i.test(l))?.slice(7).split("?")[0] ?? "").toLowerCase(),
    whatsapp: phone && `+${normalisePhone(phone)}`,
    linkedin_url: all.find((l) => /linkedin\.com\/in\//i.test(l)) ?? "",
    portfolio_url: all.find((l) => /github\.com\/[^/]+\/?$/i.test(l)) ?? all.find((l) => !/linkedin\.com/i.test(l)) ?? "",
  };
}
