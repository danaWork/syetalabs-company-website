import "server-only";
import { Resend } from "resend";
import { z } from "zod";
import { db } from "./db";
import { ExperienceSchema } from "./profile";
import type { CvContent } from "./text";
import { firstName } from "./text";

const text = (max: number) => z.string().trim().max(max);

export const UseSchema = z.object({
  use_id: z.uuid().nullable(),
  job_title: text(120).min(2, "Add the job title"),
  company: text(120),
  job_text: text(20_000).min(30, "Paste the job description"),
  content: z.object({
    headline: text(120).min(2),
    summary: text(1500).min(10),
    skills: z.array(text(60)).max(40),
    experience: ExperienceSchema,
    education: z.array(text(300)).max(20),
  }),
});

export type CvUse = { id: string; job_title: string; company: string; created_at: string; notified_at: string | null };

export async function usesOf(profileId: string): Promise<CvUse[]> {
  const { rows } = await db().query(
    `select id, job_title, company, created_at, notified_at from talent_cv_uses where profile_id = $1 order by created_at desc limit 100`,
    [profileId],
  );
  return JSON.parse(JSON.stringify(rows));
}

export async function loadUse(id: string): Promise<{ profile_id: string; job_title: string; content: CvContent } | null> {
  if (!z.uuid().safeParse(id).success) return null;
  const { rows } = await db().query(`select profile_id, job_title, content from talent_cv_uses where id = $1`, [id]);
  return rows[0] ?? null;
}

/** Tells the engineer their CV was used. The client's name stays with us. Returns false if the email failed. */
export async function notifyEngineer(useId: string, to: string, fullName: string, jobTitle: string): Promise<boolean> {
  const title = jobTitle.replace(/\s+/g, " ");
  const message = {
    from: process.env.RESEND_TALENT_FROM || "Syeta Labs Talent <website@syetalabs.org>",
    to,
    replyTo: "contact@syetalabs.org",
    subject: `Your CV was used for a job: ${title}`,
    text: `Hi ${firstName(fullName)},

We prepared your CV to put you forward for this remote job: ${title}

You don't need to do anything now. We'll message you if the client wants to talk. This isn't a promise of work, and many applications get no reply.

If you're no longer free, or don't want this job, reply to this email or update your availability here:
https://talent.syetalabs.org/talent/profile

Syeta Labs`,
  };
  if (!process.env.RESEND_API_KEY) {
    if (process.env.NODE_ENV === "production") return false;
    console.log(`[dev] Email to ${to}: ${message.subject}`);
  } else {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send(message);
    if (error) {
      console.error("Talent notice email error:", error);
      return false;
    }
  }
  await db().query(`update talent_cv_uses set notified_at = now() where id = $1`, [useId]);
  return true;
}
