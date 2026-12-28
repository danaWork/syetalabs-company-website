import { NextResponse } from "next/server";
import { z } from "zod";
import { crossSite, fail } from "@/lib/talent/api";
import { checkCode, isAdmin, startSession } from "@/lib/talent/auth";
import { talentConfigured } from "@/lib/talent/db";

const Body = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email().max(200)),
  code: z.string().transform((v) => v.replace(/\D/g, "")).pipe(z.string().length(6)),
});

export async function POST(req: Request) {
  if (!talentConfigured()) return fail(503, "The talent network isn't open yet.");
  if (crossSite(req)) return fail(403, "Please use the form on our website.");
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail(400, "Enter the 6-digit code from the email.");
  try {
    if (!(await checkCode(parsed.data.email, parsed.data.code))) {
      return fail(400, "That code is wrong or has expired. Check the newest email, or ask for a new code.");
    }
    await startSession(parsed.data.email);
    return NextResponse.json({ ok: true, next: isAdmin(parsed.data.email) ? "/talent/admin" : "/talent/profile" });
  } catch (err) {
    console.error("Talent verify error:", err);
    return fail(500, "Something went wrong on our side. Please try again.");
  }
}
