import { NextResponse } from "next/server";
import { z } from "zod";
import { AiUnavailable, aiAllowed, tailorCv } from "@/lib/talent/ai";
import { fail, signedIn } from "@/lib/talent/api";
import { adminProfile } from "@/lib/talent/profile";
import { applyTailoring, profileContent } from "@/lib/talent/text";

type Ctx = { params: Promise<{ id: string }> };

const Body = z.object({ job_text: z.string().trim().min(30).max(20_000) });

/** Drafts a CV for one job. Nothing is saved and nobody is told until the PDF is made. */
export const POST = signedIn<Ctx>("admin", async (req, { params }, email) => {
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!body.success) return fail(400, "Paste the full job description first.");
  const profile = await adminProfile((await params).id);
  if (!profile) return fail(404, "This profile was deleted.");

  const base = profileContent(profile);
  try {
    if (!(await aiAllowed(email, 60))) throw new Error("Daily AI limit reached");
    const ai = await tailorCv(base, body.data.job_text);
    return NextResponse.json({
      ok: true,
      job_title: ai.job_title.slice(0, 120),
      missing: ai.missing.slice(0, 6),
      content: applyTailoring(base, ai, body.data.job_text),
    });
  } catch (err) {
    console.error("Tailor error:", err instanceof Error ? err.message : err);
    return NextResponse.json({
      ok: true, job_title: "", missing: [], content: base,
      notice: `This is the general CV, not one for this job, because ${err instanceof AiUnavailable ? err.reason : "today's AI limit was reached"}. You can edit it below, or try again later.`,
    });
  }
});
