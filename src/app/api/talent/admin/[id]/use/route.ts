import { NextResponse } from "next/server";
import { fail, signedIn } from "@/lib/talent/api";
import { db } from "@/lib/talent/db";
import { adminProfile } from "@/lib/talent/profile";
import { safeContent } from "@/lib/talent/text";
import { notifyEngineer, UseSchema } from "@/lib/talent/uses";

type Ctx = { params: Promise<{ id: string }> };

/** Saves the CV for a job and emails the engineer. Saving the same one again updates it without a second email. */
export const POST = signedIn<Ctx>("admin", async (req, { params }) => {
  const body = UseSchema.safeParse(await req.json().catch(() => null));
  if (!body.success) return fail(400, body.error.issues[0]?.message ?? "Please check the CV.");
  const profile = await adminProfile((await params).id);
  if (!profile) return fail(404, "This profile was deleted.");

  const { use_id, job_title, company, job_text } = body.data;
  const content = JSON.stringify(safeContent(body.data.content, profile.full_name));
  if (use_id) {
    const { rows } = await db().query(
      `update talent_cv_uses set job_title = $3, company = $4, job_text = $5, content = $6
       where id = $1 and profile_id = $2 returning notified_at`,
      [use_id, profile.id, job_title, company, job_text, content],
    );
    if (!rows[0]) return fail(404, "This CV was deleted.");
    return NextResponse.json({ ok: true, use_id, notified: rows[0].notified_at !== null });
  }
  const { rows } = await db().query(
    `insert into talent_cv_uses (profile_id, job_title, company, job_text, content) values ($1,$2,$3,$4,$5) returning id`,
    [profile.id, job_title, company, job_text, content],
  );
  const notified = await notifyEngineer(rows[0].id, profile.email, profile.full_name, job_title);
  return NextResponse.json({ ok: true, use_id: rows[0].id, notified });
});
