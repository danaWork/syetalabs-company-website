import { NextResponse } from "next/server";
import { fail, signedIn } from "@/lib/talent/api";
import { endSession } from "@/lib/talent/auth";
import { db } from "@/lib/talent/db";
import { profileByEmail, readProfileForm, saveProfile } from "@/lib/talent/profile";

export const POST = signedIn("member", async (req, _ctx, email) => {
  const form = await readProfileForm(req, "self");
  if (!form) return fail(400, "We couldn't read the form. If your CV is large, try a smaller file.");
  const { profile, errors, cv } = form;
  if (!cv && !errors.cv && !(await profileByEmail(email))?.cv_filename) errors.cv = "Add your CV";
  if (!profile || Object.keys(errors).length) return fail(400, "Please check the marked answers.", errors);
  await saveProfile({ by: "self", email }, profile, cv);
  return NextResponse.json({ ok: true });
});

export const DELETE = signedIn("member", async (_req, _ctx, email) => {
  await db().query(`delete from talent_profiles where email = $1`, [email]);
  await db().query(`delete from talent_codes where email = $1`, [email]);
  await endSession();
  return NextResponse.json({ ok: true });
});
