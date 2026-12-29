import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, signedIn } from "@/lib/talent/api";
import { adminProfile, readProfileForm, saveProfile } from "@/lib/talent/profile";
import { notifyAdded } from "@/lib/talent/uses";

const Email = z.string().trim().toLowerCase().pipe(z.email().max(200));

/** Adds a person from a CV they sent us, or changes a profile we added. */
export const POST = signedIn("admin", async (req, _ctx, teamMember) => {
  const form = await readProfileForm(req, "team");
  if (!form) return fail(400, "We couldn't read the form. If the CV is large, try a smaller file.");
  const { values, profile, errors, cv } = form;
  const email = Email.safeParse(values.email);
  if (!email.success) errors.email = "Enter their email. We need it to tell them when their CV is used";
  const id = values.id || null;
  if (id ? !(await adminProfile(id)) : !cv && !errors.cv) {
    if (id) return fail(404, "This profile was deleted.");
    errors.cv = "Add the CV";
  }
  if (!profile || !email.success || Object.keys(errors).length) return fail(400, "Please check the marked answers.", errors);

  const saved = await saveProfile({ by: "team", email: email.data, teamMember, id }, profile, cv);
  if (!saved) {
    const text = "This email already has its own profile, or the person now manages this one. Find them in the list.";
    return fail(409, text, { email: text });
  }
  const emailed = values.tell === "yes" ? await notifyAdded(email.data, profile.full_name) : null;
  return NextResponse.json({ ok: true, id: saved, emailed });
});
