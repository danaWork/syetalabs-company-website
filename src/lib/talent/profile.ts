import { z } from "zod";
import { db } from "./db";
import { AVAILABILITY, CV_TYPES, ENGLISH, FIELDS, LEVELS, MAX_CV_BYTES, type Availability, type Status } from "./options";
import { normalisePhone, type Job } from "./text";

export type Profile = {
  id: string;
  email: string;
  full_name: string;
  whatsapp: string;
  city: string;
  headline: string;
  field: string;
  level: string;
  years: number;
  skills: string[];
  summary: string;
  experience: Job[];
  education: string;
  english: string;
  portfolio_url: string;
  linkedin_url: string;
  availability: Availability;
  available_from: string | null;
  hours_per_week: number;
  hourly_usd: number | null;
  monthly_usd: number | null;
  updated_at: string;
  cv_filename: string | null;
  /** True while the profile is one our team added and the person hasn't saved it yet. */
  added_by_us: boolean;
};

/** What the Syeta Labs team sees on top of the person's own fields. */
export type AdminProfile = Profile & { status: Status; admin_note: string; created_at: string };

const url = z
  .string()
  .trim()
  .max(300)
  .transform((v) => (v && !/^https?:\/\//i.test(v) ? `https://${v}` : v))
  .refine((v) => v === "" || z.url().safeParse(v).success, "Enter a full web address, or leave it empty");

const rate = (max: number) =>
  z
    .string()
    .trim()
    .transform((v) => (v === "" ? null : Number(v)))
    .refine((v) => v === null || (Number.isFinite(v) && v > 0 && v <= max), `Enter an amount in US dollars up to ${max}`);

export const ExperienceSchema = z
  .array(
    z.object({
      title: z.string().trim().max(120),
      company: z.string().trim().max(120),
      dates: z.string().trim().max(60),
      points: z.array(z.string().trim().max(600)).max(15).transform((v) => v.filter(Boolean)),
    }),
  )
  .max(15)
  .transform((v) => v.filter((j) => j.title || j.company));

const json = (v: string) => {
  try {
    return JSON.parse(v);
  } catch {
    return null;
  }
};

const ProfileSchema = z
  .object({
    full_name: z.string().trim().min(2, "Enter your full name").max(100),
    whatsapp: z
      .string()
      .transform(normalisePhone)
      .refine((v) => /^\d{9,15}$/.test(v), "Enter a WhatsApp number, such as 077 123 4567"),
    city: z.string().trim().max(80),
    headline: z.string().trim().min(3, "Enter your role").max(80),
    field: z.enum(FIELDS, "Choose your field"),
    level: z.enum(LEVELS, "Choose your level"),
    years: z.string().trim().regex(/^\d{1,2}$/, "Enter years as a whole number").transform(Number),
    skills: z
      .string()
      .max(1000)
      .transform((v) => [...new Set(v.split(/[,\n]/).map((s) => s.trim()).filter(Boolean))])
      .refine((v) => v.length > 0, "Add at least one skill")
      .refine((v) => v.length <= 30 && v.every((s) => s.length <= 40), "Use up to 30 short skills, separated by commas"),
    summary: z.string().trim().min(40, "Write at least two sentences about your work").max(900),
    experience: z.string().transform(json).pipe(ExperienceSchema),
    education: z.string().trim().max(1500),
    english: z.enum(ENGLISH, "Choose your English level"),
    portfolio_url: url,
    linkedin_url: url,
    availability: z.enum(["now", "from", "no"], "Choose your availability"),
    available_from: z.string().trim().default(""),
    hours_per_week: z
      .string()
      .trim()
      .regex(/^\d{1,2}$/, "Enter hours per week")
      .transform(Number)
      .refine((v) => v >= 1 && v <= 60, "Enter between 1 and 60 hours"),
    hourly_usd: rate(500),
    monthly_usd: rate(30000),
    consent: z.literal("yes", "Please agree before saving, so we can share your profile"),
  });

// A CV sent to us often leaves these out, so our team can save without them. Unknown is "" or 0.
const TeamSchema = ProfileSchema.extend({
  whatsapp: z.string().transform(normalisePhone).refine((v) => v === "" || /^\d{9,15}$/.test(v), "Check the WhatsApp number, or leave it empty"),
  english: z.enum(["", ...ENGLISH]),
  availability: z.enum(Object.keys(AVAILABILITY) as [Availability, ...Availability[]], "Choose the availability"),
  hours_per_week: z.string().trim().regex(/^\d{0,2}$/, "Enter hours per week").transform(Number).refine((v) => v <= 60, "Enter up to 60 hours"),
  consent: z.literal("yes", "Ask the person first, then tick this"),
});

/** Checks the whole form at once, so the person sees every problem in one go. */
export function checkProfile(values: Record<string, string>, by: "self" | "team" = "self") {
  const parsed = (by === "team" ? TeamSchema : ProfileSchema).safeParse(values);
  const errors: Record<string, string> = {};
  if (!parsed.success) for (const i of parsed.error.issues) errors[String(i.path[0])] ??= i.message;
  if (values.availability === "from" && !z.iso.date().safeParse(values.available_from).success) {
    errors.available_from ??= "Choose the date you can start";
  }
  if (by === "self" && !values.hourly_usd?.trim() && !values.monthly_usd?.trim()) errors.hourly_usd ??= "Add an hourly or a monthly rate";
  return { data: parsed.success && Object.keys(errors).length === 0 ? parsed.data : null, errors };
}

export type ProfileInput = z.infer<typeof ProfileSchema> | z.infer<typeof TeamSchema>;
export type CvFile = { filename: string; mime: string; data: Buffer };

/** Reads the profile form that both engineers and our team send. */
export async function readProfileForm(req: Request, by: "self" | "team") {
  const form = await req.formData().catch(() => null);
  if (!form) return null;
  const file = form.get("cv");
  form.delete("cv");
  // Browsers send line breaks as \r\n in forms.
  const values = Object.fromEntries([...form].map(([k, v]) => [k, String(v).replace(/\r\n/g, "\n")]));
  const { data: profile, errors } = checkProfile(values, by);

  let cv: CvFile | null = null;
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_CV_BYTES) errors.cv = "The CV must be smaller than 4 MB";
    else {
      const data = Buffer.from(await file.arrayBuffer());
      const mime = cvType(file.name, data);
      if (mime) cv = { filename: file.name.slice(-150), mime, data };
      else errors.cv = "Upload the CV as a PDF or Word (.docx) file";
    }
  }
  return { values, profile, errors, cv };
}

/** Checks the file's own first bytes, not only its name. Returns the type to store, or null. */
export function cvType(filename: string, head: Uint8Array): string | null {
  const ext = filename.toLowerCase().split(".").pop() ?? "";
  const starts = (...bytes: number[]) => bytes.every((b, i) => head[i] === b);
  const ok =
    (ext === "pdf" && starts(0x25, 0x50, 0x44, 0x46)) ||
    (ext === "docx" && starts(0x50, 0x4b, 0x03, 0x04));
  return ok ? CV_TYPES[ext] : null;
}

const OWN = `p.id, p.email, p.full_name, p.whatsapp, p.city, p.headline, p.field, p.level, p.years, p.skills,
  p.summary, p.experience, p.education, p.english, p.portfolio_url, p.linkedin_url, p.availability, p.available_from,
  p.hours_per_week, p.hourly_usd::float8 as hourly_usd, p.monthly_usd::float8 as monthly_usd,
  p.updated_at, c.filename as cv_filename, p.added_by is not null as added_by_us`;
const ADMIN = `${OWN}, p.status, p.admin_note, p.created_at`;
const FROM = `from talent_profiles p left join talent_cvs c on c.profile_id = p.id`;

// Dates become strings here so the rows can be passed to client components as they are.
const plain = <T>(row: T): T => JSON.parse(JSON.stringify(row));

export async function profileByEmail(email: string): Promise<Profile | null> {
  const { rows } = await db().query(`select ${OWN} ${FROM} where p.email = $1`, [email]);
  return rows[0] ? plain(rows[0]) : null;
}

export async function adminProfiles(): Promise<AdminProfile[]> {
  const { rows } = await db().query(`select ${ADMIN} ${FROM} order by p.updated_at desc`);
  return plain(rows);
}

export async function adminProfile(id: string): Promise<AdminProfile | null> {
  if (!z.uuid().safeParse(id).success) return null;
  const { rows } = await db().query(`select ${ADMIN} ${FROM} where p.id = $1`, [id]);
  return rows[0] ? plain(rows[0]) : null;
}

type Target =
  | { by: "self"; email: string }
  | { by: "team"; email: string; teamMember: string; id: string | null };

/**
 * Creates or updates a profile and returns its id. Our team can only change profiles it added:
 * null means the email already has a profile, or the person has taken this one over.
 */
export async function saveProfile(target: Target, p: ProfileInput, cv: CvFile | null): Promise<string | null> {
  const row: Record<string, unknown> = {
    email: target.email, full_name: p.full_name, whatsapp: p.whatsapp, city: p.city, headline: p.headline,
    field: p.field, level: p.level, years: p.years, skills: p.skills, summary: p.summary,
    experience: JSON.stringify(p.experience), education: p.education, english: p.english,
    portfolio_url: p.portfolio_url, linkedin_url: p.linkedin_url, availability: p.availability,
    available_from: p.availability === "from" ? p.available_from : null, hours_per_week: p.hours_per_week,
    hourly_usd: p.hourly_usd, monthly_usd: p.monthly_usd, added_by: target.by === "team" ? target.teamMember : null,
  };
  const columns = Object.keys(row);
  const values = Object.values(row);
  const insert = `insert into talent_profiles (${columns.join(", ")}, consent_at, status)
    values (${columns.map((_, i) => `$${i + 1}`).join(", ")}, now(), '${target.by === "team" ? "approved" : "new"}')`;
  const set = (value: (column: string, i: number) => string) =>
    `${columns.map((c, i) => `${c} = ${value(c, i)}`).join(", ")}, consent_at = now(), updated_at = now()`;

  const client = await db().connect();
  try {
    await client.query("begin");
    const { rows } =
      target.by === "self"
        ? await client.query(`${insert} on conflict (email) do update set ${set((c) => `excluded.${c}`)} returning id`, values)
        : target.id === null
          ? await client.query(`${insert} on conflict (email) do nothing returning id`, values)
          : await client.query(
              `update talent_profiles set ${set((_, i) => `$${i + 1}`)}
               where id = $${columns.length + 1} and added_by is not null
                 and not exists (select 1 from talent_profiles o where o.email = $1 and o.id <> $${columns.length + 1})
               returning id`,
              [...values, target.id],
            );
    if (!rows[0]) {
      await client.query("rollback");
      return null;
    }
    if (cv) {
      await client.query(
        `insert into talent_cvs (profile_id, filename, mime, size, data) values ($1,$2,$3,$4,$5)
         on conflict (profile_id) do update set filename = excluded.filename, mime = excluded.mime,
           size = excluded.size, data = excluded.data, uploaded_at = now()`,
        [rows[0].id, cv.filename, cv.mime, cv.data.length, cv.data],
      );
    }
    await client.query("commit");
    return rows[0].id;
  } catch (err) {
    await client.query("rollback").catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

export async function cvResponse(where: "p.id" | "p.email", value: string): Promise<Response> {
  if (where === "p.id" && !z.uuid().safeParse(value).success) return new Response("Not found", { status: 404 });
  const { rows } = await db().query(
    `select c.filename, c.mime, c.data from talent_cvs c join talent_profiles p on p.id = c.profile_id where ${where} = $1`,
    [value],
  );
  if (!rows[0]) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(rows[0].data), {
    headers: {
      "Content-Type": rows[0].mime,
      // Always a download: an uploaded file is never opened inside our own site.
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(rows[0].filename)}`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
}
