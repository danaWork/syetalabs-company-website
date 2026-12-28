import { NextResponse } from "next/server";
import { AiUnavailable, aiAllowed, readCv } from "@/lib/talent/ai";
import { fail, signedIn } from "@/lib/talent/api";
import { cvText } from "@/lib/talent/cv-text";
import { MAX_CV_BYTES } from "@/lib/talent/options";
import { cvType } from "@/lib/talent/profile";
import { clientSafe, findContacts } from "@/lib/talent/text";

/** Reads a CV and returns form values. Nothing is saved until the person checks the form and saves it. */
export const POST = signedIn("member", async (req, _ctx, email) => {
  const file = (await req.formData().catch(() => null))?.get("cv");
  if (!(file instanceof File) || file.size === 0) return fail(400, "Choose your CV first.");
  if (file.size > MAX_CV_BYTES) return fail(400, "Your CV must be smaller than 4 MB.");
  const data = Buffer.from(await file.arrayBuffer());
  const mime = cvType(file.name, data);
  if (!mime) return fail(400, "Upload your CV as a PDF or Word (.docx) file.");

  const byHand = "Your CV is attached, but it has no text we can read. It may be a scan. Please fill in the form yourself.";
  const { text, links } = await cvText(data, mime).catch((err) => {
    console.error("CV text error:", err instanceof Error ? err.message : err);
    return { text: "", links: [] };
  });
  if (text.length < 200) return NextResponse.json({ ok: true, values: {}, notice: byHand });

  const contacts = findContacts(text, links, email);
  if (!(await aiAllowed(email, 8))) {
    return NextResponse.json({ ok: true, values: contacts, notice: "You've reached today's limit for reading CVs. Fill in the rest yourself, or try again tomorrow." });
  }
  try {
    // Email, phone, links and surname are removed before the text leaves our server.
    const { education, ...cv } = await readCv(clientSafe(text, contacts.full_name || "-"));
    return NextResponse.json({ ok: true, values: { ...contacts, ...cv, education: education.join("\n") } });
  } catch (err) {
    if (!(err instanceof AiUnavailable)) console.error("CV reading error:", err);
    const reason = err instanceof AiUnavailable ? err.reason : "something went wrong";
    const next = err instanceof AiUnavailable && !err.retry ? "" : " Upload it again in a minute, or";
    return NextResponse.json({
      ok: true, values: contacts,
      notice: `Your CV is attached, but we couldn't fill in the form from it because ${reason}.${next || " You can"} fill in the form yourself.`,
    });
  }
});
