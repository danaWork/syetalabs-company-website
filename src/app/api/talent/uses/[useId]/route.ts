import { fail, signedIn } from "@/lib/talent/api";
import { renderCvPdf } from "@/lib/talent/pdf";
import { adminProfile } from "@/lib/talent/profile";
import { cvFacts } from "@/lib/talent/text";
import { loadUse } from "@/lib/talent/uses";

type Ctx = { params: Promise<{ useId: string }> };

export const GET = signedIn<Ctx>("admin", async (_req, { params }) => {
  const use = await loadUse((await params).useId);
  const profile = use && (await adminProfile(use.profile_id));
  if (!use || !profile) return fail(404, "Not found");
  const facts = cvFacts(profile);
  const pdf = await renderCvPdf(facts, use.content);
  const filename = `Syeta Labs - ${facts.name} - ${use.job_title}.pdf`.replace(/[\\/:*?"<>|]/g, " ");
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
      "Cache-Control": "private, no-store",
    },
  });
});
