"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { AVAILABILITY, ENGLISH, FIELDS, LEVELS, MAX_CV_BYTES } from "@/lib/talent/options";
import type { Profile } from "@/lib/talent/profile";
import type { Job } from "@/lib/talent/text";
import DeleteProfile from "./DeleteProfile";
import ExperienceEditor from "./ExperienceEditor";
import { buttonClass, fieldClass, quietButtonClass, send } from "./ui";

function Field({ name, label, help, error, children }: {
  name: string; label: string; help?: string; error?: string; children: React.ReactNode;
}) {
  return (
    <div id={`field-${name}`} className="scroll-mt-40">
      <label htmlFor={name} className="mb-2 block text-sm font-medium">{label}</label>
      {children}
      {error ? (
        <p id={`${name}-note`} className="mt-1.5 text-sm font-medium text-clay">{error}</p>
      ) : (
        help && <p id={`${name}-note`} className="mt-1.5 text-sm text-ink-soft">{help}</p>
      )}
    </div>
  );
}

function Group({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-8">
      <legend className="float-left w-full text-xl font-semibold">{title}</legend>
      <div className="clear-both">
        {note && <p className="pt-1 leading-relaxed text-ink-soft">{note}</p>}
        <div className="mt-5 space-y-6">{children}</div>
      </div>
    </fieldset>
  );
}

const row = "grid gap-6 sm:grid-cols-2";

/** Values the form starts with: a saved profile, what we read from a CV, or nothing. */
type Values = Partial<Omit<Profile, "updated_at">>;
type Parsed = { values: Values; notice: string };

/**
 * Asks for the CV first, then shows the form with the CV's details filled in. With `team`, someone at
 * Syeta Labs is filling it in for a person who sent us their CV, and details we don't know can stay empty.
 */
export default function ProfileEditor({ profile, team = false }: { profile: Profile | null; team?: boolean }) {
  const [values, setValues] = useState<Values | null>(profile);
  const [cv, setCv] = useState<File | null>(null);
  const [version, setVersion] = useState(0);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  async function read(file: File, typed: Values) {
    if (file.size > MAX_CV_BYTES) return setNotice({ ok: false, text: "The CV must be smaller than 4 MB." });
    setBusy(true);
    setNotice(null);
    const body = new FormData();
    body.set("cv", file);
    if (team) body.set("for", "other");
    const res = await send<Parsed>("/api/talent/parse", "POST", body);
    setBusy(false);
    if (!res.ok) return setNotice({ ok: false, text: res.error ?? "Please try again." });
    const found = Object.fromEntries(Object.entries(res.values ?? {}).filter(([, v]) => (Array.isArray(v) ? v.length : v !== "")));
    // Contact details the person already typed win over what we found in the CV.
    const own = Object.fromEntries(
      (["email", "full_name", "whatsapp", "linkedin_url", "portfolio_url"] as const).filter((k) => typed[k]).map((k) => [k, typed[k]]),
    );
    setCv(file);
    setValues({ ...typed, ...found, ...own });
    setVersion((v) => v + 1);
    setNotice({ ok: !res.notice, text: res.notice ?? (team ? "The form is filled in from the CV. Check it, then save." : "We filled in the form from your CV. Check it, add your availability and rate, then save.") });
  }

  return (
    <>
      {!values && (
        <div className="mt-8 rounded-lg border-2 border-dashed border-line bg-paper-deep p-7 sm:p-10">
          <label htmlFor="first-cv" className="text-xl font-semibold">{team ? "Upload their CV" : "Upload your CV"}</label>
          <p className="mt-1.5 leading-relaxed text-ink-soft">
            PDF or Word (.docx), up to 4 MB.
            {!team && ' No CV ready? Open your LinkedIn profile on a computer, choose Resources, then "Save to PDF", and upload that file.'}
          </p>
          <input
            id="first-cv" type="file" accept=".pdf,.docx" disabled={busy}
            onChange={(e) => e.target.files?.[0] && read(e.target.files[0], {})}
            className="mt-5 block w-full file:mr-4 file:rounded-full file:border-0 file:bg-ink file:px-6 file:py-3 file:font-medium file:text-white"
          />
          <p className="mt-5 text-sm leading-relaxed text-ink-soft">
            We remove the phone number, email and links, then an AI service (Groq) reads the text to fill in the form. Nothing
            is saved until you press Save.
          </p>
        </div>
      )}
      <div role="status" className="mt-6 empty:hidden">
        {busy && <p className="rounded-md bg-paper-deep px-4 py-3 font-medium">Reading the CV. This can take up to 30 seconds...</p>}
        {!busy && notice && (
          <p className={`rounded-md border px-4 py-3 ${notice.ok ? "border-leaf/50 bg-leaf/10" : "border-clay/40 bg-clay/10"}`}>{notice.text}</p>
        )}
      </div>
      {!values && !busy && (
        <button onClick={() => setValues({})} className="mt-6 text-sm font-medium text-moss underline underline-offset-2">
          Fill in the form myself
        </button>
      )}
      {values && <ProfileForm key={version} values={values} saved={Boolean(profile)} team={team} cv={cv} reading={busy} onCv={read} />}
    </>
  );
}

function ProfileForm({ values: p, saved, team, cv, reading, onCv }: {
  values: Values; saved: boolean; team: boolean; cv: File | null; reading: boolean; onCv: (file: File, typed: Values) => void;
}) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [availability, setAvailability] = useState<string>(
    team ? (p.availability ?? "unknown") : p.availability === "unknown" ? "" : (p.availability ?? "now"),
  );
  const [experience, setExperience] = useState<Job[]>(p.experience ?? []);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [added, setAdded] = useState<{ id: string; text: string } | null>(null);
  const t = (own: string, their: string) => (team ? their : own);

  // Shared props for each input: name, saved value, and the link to its note or error.
  const input = (name: string, saved?: string | number | null) => ({
    id: name,
    name,
    defaultValue: saved ?? "",
    className: `${fieldClass} ${errors[name] ? "border-clay" : ""}`,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": `${name}-note`,
  });

  function showErrors(fields: Record<string, string>, text: string) {
    setErrors(fields);
    setMessage({ ok: false, text });
    const first = [...document.querySelectorAll<HTMLElement>("[id^=field-]")].find((el) => fields[el.id.slice(6)]);
    first?.scrollIntoView({ block: "start" });
  }

  function changeCv(file: File) {
    const typed = Object.fromEntries(new FormData(form.current!)) as Record<string, string>;
    onCv(file, {
      ...typed,
      availability: availability as Profile["availability"],
      years: typed.years ? Number(typed.years) : undefined,
      hours_per_week: typed.hours_per_week ? Number(typed.hours_per_week) : undefined,
      hourly_usd: typed.hourly_usd ? Number(typed.hourly_usd) : null,
      monthly_usd: typed.monthly_usd ? Number(typed.monthly_usd) : null,
      skills: typed.skills.split(",").map((k) => k.trim()).filter(Boolean),
      experience,
      cv_filename: p.cv_filename,
      id: p.id,
      added_by_us: p.added_by_us,
    });
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.set("experience", JSON.stringify(experience));
    if (cv) data.set("cv", cv);
    setBusy(true);
    setMessage(null);
    if (team && p.id) data.set("id", p.id);
    const res = await send<{ id: string; emailed: boolean | null }>(team ? "/api/talent/admin/profiles" : "/api/talent/profile", "POST", data);
    setBusy(false);
    if (!res.ok) return showErrors(res.fields ?? {}, res.error ?? "Please try again.");
    setErrors({});
    if (team && saved) return router.push(`/talent/admin/${res.id}`);
    if (team && res.id) {
      window.scrollTo({ top: 0 });
      const name = String(data.get("full_name"));
      return setAdded({
        id: res.id,
        text: `${name} is in the talent pool.${res.emailed ? " We emailed them a link to check their profile." : res.emailed === false ? " The email to them didn't go through, so please tell them yourself." : ""}`,
      });
    }
    setMessage({ ok: true, text: "Saved. We'll email you each time we use your CV for a job." });
    router.refresh();
  }

  if (added) {
    return (
      <div className="mt-8 rounded-lg border border-leaf/50 bg-leaf/10 p-7">
        <p role="status" className="text-lg font-medium">{added.text}</p>
        <div className="mt-5 flex flex-wrap items-center gap-5">
          <button onClick={() => window.location.reload()} className={buttonClass}>Add another CV</button>
          <Link href={`/talent/admin/${added.id}`} className="font-medium text-moss underline underline-offset-2">Open the profile</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {!team && p.added_by_us && (
        <p className="mt-6 rounded-md border border-leaf/50 bg-leaf/10 px-4 py-3">
          We created this profile from the CV you sent us. Check it, add your availability and rate, and save it to make it yours.
        </p>
      )}
      <div id="field-cv" className="mt-8 flex scroll-mt-40 flex-wrap items-center justify-between gap-4 rounded-lg bg-paper-deep p-5">
        <p className="min-w-0 break-words">
          <span className="block text-sm text-ink-soft">{t("Your CV", "Their CV")}</span>
          {cv ? (
            <span className="font-medium">{cv.name}</span>
          ) : p.cv_filename ? (
            <a href={team ? `/api/talent/admin/${p.id}/cv` : "/api/talent/cv"} className="font-medium text-moss underline underline-offset-2">{p.cv_filename}</a>
          ) : (
            <span className="font-medium">Not added yet</span>
          )}
          {errors.cv && <span className="mt-1 block text-sm font-medium text-clay">{errors.cv}</span>}
        </p>
        <label className={`${quietButtonClass} cursor-pointer focus-within:outline-2 focus-within:outline-leaf ${reading ? "opacity-60" : ""}`}>
          {cv || p.cv_filename ? "Upload a new CV" : "Upload CV"}
          <input
            type="file" accept=".pdf,.docx" disabled={reading} className="sr-only"
            onChange={(e) => e.target.files?.[0] && changeCv(e.target.files[0])}
          />
        </label>
      </div>
      <form ref={form} onSubmit={submit} noValidate className="mt-10 space-y-10">
        <Group title="Availability and rate" note={t("Only the Syeta Labs team sees your rate. We add our own fee on top when we quote a client.", "Leave out what you don't know. They can add it when they check their profile.")}>
          <Field name="availability" label={t("Are you free for work?", "Are they free for work?")} error={errors.availability}>
            <select {...input("availability", availability)} onChange={(e) => setAvailability(e.target.value)}>
              {availability === "" && <option value="">Choose one</option>}
              {Object.entries(AVAILABILITY).filter(([k]) => team || k !== "unknown").map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </Field>
          <div className={row}>
            {availability === "from" && (
              <Field name="available_from" label="Start date" error={errors.available_from}>
                <input type="date" {...input("available_from", p.available_from)} />
              </Field>
            )}
            <Field name="hours_per_week" label={t("Hours you can give per week", "Hours per week")} help="40 is full time" error={errors.hours_per_week}>
              <input type="number" inputMode="numeric" min={1} max={60} {...input("hours_per_week", p.hours_per_week || "")} />
            </Field>
          </div>
          <div className={row}>
            <Field name="hourly_usd" label="Hourly rate (USD)" help={t("What you want to be paid. Fill in at least one rate.", "What they want to be paid")} error={errors.hourly_usd}>
              <input type="number" inputMode="decimal" step="0.5" min={0} {...input("hourly_usd", p.hourly_usd)} />
            </Field>
            <Field name="monthly_usd" label="Full-time monthly rate (USD)" error={errors.monthly_usd}>
              <input type="number" inputMode="numeric" min={0} {...input("monthly_usd", p.monthly_usd)} />
            </Field>
          </div>
        </Group>

        <Group title={t("Your work", "Their work")} note={t("We build your CV for each job from this part, so check it carefully.", "We build their CV for each job from this part, so check it carefully.")}>
          <Field name="headline" label={t("Your role", "Role")} help="For example: Senior backend engineer, Node.js and AWS" error={errors.headline}>
            <input type="text" maxLength={80} {...input("headline", p.headline)} />
          </Field>
          <div className={row}>
            <Field name="field" label="Field" error={errors.field}>
              <select {...input("field", p.field)}>
                <option value="">Choose one</option>
                {FIELDS.map((f) => <option key={f}>{f}</option>)}
              </select>
            </Field>
            <Field name="level" label="Level" error={errors.level}>
              <select {...input("level", p.level)}>
                <option value="">Choose one</option>
                {LEVELS.map((f) => <option key={f}>{f}</option>)}
              </select>
            </Field>
            <Field name="years" label="Years of experience" error={errors.years}>
              <input type="number" inputMode="numeric" min={0} max={60} {...input("years", p.years)} />
            </Field>
            <Field name="english" label={t("Spoken English", "Spoken English (optional)")} error={errors.english}>
              <select {...input("english", p.english)}>
                <option value="">{t("Choose one", "Not known")}</option>
                {ENGLISH.map((f) => <option key={f}>{f}</option>)}
              </select>
            </Field>
          </div>
          <Field name="skills" label="Skills" help="Separate them with commas. Put the strongest first." error={errors.skills}>
            <textarea rows={2} maxLength={1000} {...input("skills", p.skills?.join(", "))} />
          </Field>
          <Field name="summary" label={t("About your work", "About their work")} help={t("Two to four sentences: what you do, for how long, and what you're best at.", "Two to four sentences")} error={errors.summary}>
            <textarea rows={5} maxLength={900} {...input("summary", p.summary)} />
          </Field>
          <div id="field-experience" className="scroll-mt-40">
            <p className="mb-2 text-sm font-medium">Work history</p>
            <ExperienceEditor jobs={experience} onChange={setExperience} />
            {errors.experience && <p className="mt-1.5 text-sm font-medium text-clay">Shorten the work history: up to 15 jobs, 15 points for each job.</p>}
          </div>
          <Field name="education" label="Education and certificates (optional)" help="One on each line" error={errors.education}>
            <textarea rows={3} maxLength={1500} {...input("education", p.education)} />
          </Field>
        </Group>

        <Group title={t("Your details", "Their details")} note="Only the Syeta Labs team sees these.">
          {team && (
            <Field name="email" label="Email" help="We use it to tell them when their CV is used, and they can sign in with it" error={errors.email}>
              <input type="email" maxLength={200} {...input("email", p.email)} />
            </Field>
          )}
          <div className={row}>
            <Field name="full_name" label="Full name" error={errors.full_name}>
              <input type="text" maxLength={100} autoComplete={t("name", "off")} {...input("full_name", p.full_name)} />
            </Field>
            <Field name="whatsapp" label={t("WhatsApp number", "WhatsApp number (optional)")} help="Outside Sri Lanka, start with + and the country code" error={errors.whatsapp}>
              <input type="tel" maxLength={25} autoComplete={t("tel", "off")} {...input("whatsapp", p.whatsapp && `+${p.whatsapp.replace(/^\+/, "")}`)} />
            </Field>
            <Field name="city" label="City (optional)" error={errors.city}>
              <input type="text" maxLength={80} {...input("city", p.city)} />
            </Field>
            <Field name="linkedin_url" label="LinkedIn (optional)" error={errors.linkedin_url}>
              <input type="text" inputMode="url" maxLength={300} {...input("linkedin_url", p.linkedin_url)} />
            </Field>
          </div>
          <Field name="portfolio_url" label="GitHub or portfolio (optional)" error={errors.portfolio_url}>
            <input type="text" inputMode="url" maxLength={300} {...input("portfolio_url", p.portfolio_url)} />
          </Field>
        </Group>

        <div id="field-consent" className="border-t border-line pt-8">
          <label className="flex items-start gap-3 leading-relaxed">
            <input type="checkbox" name="consent" value="yes" defaultChecked={saved && (team || !p.added_by_us)} className="mt-1.5 h-4 w-4 shrink-0 accent-moss" />
            {team ? (
              <span>
                This person agreed that Syeta Labs can keep their CV and send it, under their first name, to companies with
                remote jobs.
              </span>
            ) : (
              <span>
                Syeta Labs may keep my profile, prepare CVs from it for remote jobs, and send them to those companies with my
                first name, skills, work history and availability. I&apos;ll get an email each time. I understand this is not a promise of work, and I can delete my profile at any time. See the{" "}
                <a href="/privacy" target="_blank" className="text-moss underline underline-offset-2">privacy policy</a>.
              </span>
            )}
          </label>
          {team && !saved && (
            <label className="mt-4 flex items-start gap-3 leading-relaxed">
              <input type="checkbox" name="tell" value="yes" defaultChecked className="mt-1.5 h-4 w-4 shrink-0 accent-moss" />
              <span>Email them a link to check their profile, add their rate, or delete it.</span>
            </label>
          )}
          {errors.consent && <p className="mt-2 text-sm font-medium text-clay">{errors.consent}</p>}
        </div>

        <div>
          {message && (
            <p
              role={message.ok ? "status" : "alert"}
              className={`mb-5 rounded-md border px-4 py-3 ${message.ok ? "border-leaf/50 bg-leaf/10" : "border-clay/40 bg-clay/10"}`}
            >
              {message.text}
            </p>
          )}
          <button disabled={busy} className={buttonClass}>{busy ? "One moment..." : saved ? "Save changes" : t("Save my profile", "Add to the talent pool")}</button>
        </div>
      </form>

      {saved && !team && <DeleteProfile url="/api/talent/profile" label="Delete my profile" next="/talent" />}
    </>
  );
}
