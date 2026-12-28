import { NextResponse } from "next/server";
import { fail, signedIn } from "@/lib/talent/api";
import { endSession } from "@/lib/talent/auth";
import { db } from "@/lib/talent/db";
import { MAX_CV_BYTES } from "@/lib/talent/options";
import { checkProfile, cvType, profileByEmail, saveProfile } from "@/lib/talent/profile";

export const POST = signedIn("member", async (req, _ctx, email) => {
  const form = await req.formData().catch(() => null);
  if (!form) return fail(400, "We couldn't read the form. If your CV is large, try a smaller file.");

  const file = form.get("cv");
  form.delete("cv");
  // Browsers send line breaks as \r\n in forms.
  const values = Object.fromEntries([...form].map(([k, v]) => [k, String(v).replace(/\r\n/g, "\n")]));
  const { data: profile, errors: fields } = checkProfile(values);

  let cv: { filename: string; mime: string; data: Buffer } | null = null;
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_CV_BYTES) fields.cv = "Your CV must be smaller than 4 MB";
    else {
      const data = Buffer.from(await file.arrayBuffer());
      const mime = cvType(file.name, data);
      if (mime) cv = { filename: file.name.slice(-150), mime, data };
      else fields.cv = "Upload your CV as a PDF or Word file";
    }
  } else if (!(await profileByEmail(email))?.cv_filename) {
    fields.cv = "Add your CV";
  }

  if (!profile || Object.keys(fields).length) return fail(400, "Please check the marked answers.", fields);
  await saveProfile(email, profile, cv);
  return NextResponse.json({ ok: true });
});

export const DELETE = signedIn("member", async (_req, _ctx, email) => {
  await db().query(`delete from talent_profiles where email = $1`, [email]);
  await db().query(`delete from talent_codes where email = $1`, [email]);
  await endSession();
  return NextResponse.json({ ok: true });
});
