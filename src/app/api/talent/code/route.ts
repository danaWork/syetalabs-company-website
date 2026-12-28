import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { crossSite, fail } from "@/lib/talent/api";
import { createCode } from "@/lib/talent/auth";
import { talentConfigured } from "@/lib/talent/db";

const Body = z.object({ email: z.string().trim().toLowerCase().pipe(z.email().max(200)) });

export async function POST(req: Request) {
  if (!talentConfigured()) return fail(503, "The talent network isn't open yet.");
  if (crossSite(req)) return fail(403, "Please use the form on our website.");
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail(400, "Enter a valid email address.");
  const { email } = parsed.data;

  try {
    const ip =
      req.headers.get("x-nf-client-connection-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
    const code = await createCode(email, ip);
    if (!code) return fail(429, "Too many codes requested. Please wait 15 minutes and try again.");

    if (!process.env.RESEND_API_KEY) {
      if (process.env.NODE_ENV !== "production") {
        console.log(`[dev] Sign-in code for ${email}: ${code}`);
        return NextResponse.json({ ok: true });
      }
      console.error("Talent sign-in: RESEND_API_KEY is not set.");
      return fail(503, "We can't send emails right now. Please try again later.");
    }
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: process.env.RESEND_FROM || "Syeta Labs Website <website@syetalabs.org>",
      to: email,
      replyTo: "contact@syetalabs.org",
      subject: `${code} is your Syeta Labs sign-in code`,
      text: `Your sign-in code for the Syeta Labs talent network is ${code}\n\nIt works for 15 minutes. If you didn't ask for it, you can ignore this email.\n\nSyeta Labs`,
    });
    if (error) {
      console.error("Talent sign-in email error:", error);
      return fail(502, "We couldn't send the email. Check the address and try again.");
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Talent sign-in error:", err);
    return fail(500, "Something went wrong on our side. Please try again.");
  }
}
