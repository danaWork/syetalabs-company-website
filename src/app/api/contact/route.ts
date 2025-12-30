import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const ContactSchema = z.object({
  fullName: z.string().min(2).max(100),
  email: z.string().email().max(200),
  inquiryType: z.string().min(2).max(100),
  message: z.string().min(5).max(1000),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = ContactSchema.parse(json);

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM;
    const to = process.env.RESEND_TO;

    if (!apiKey || !from || !to) {
      return NextResponse.json(
        { ok: false, error: "Email service not configured" },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    await resend.emails.send({
      from,
      to,
      subject: `New Contact: ${parsed.inquiryType} — ${parsed.fullName}`,
      text: `Name: ${parsed.fullName}\nEmail: ${parsed.email}\nType: ${parsed.inquiryType}\n\n${parsed.message}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${parsed.fullName}</p>
        <p><strong>Email:</strong> ${parsed.email}</p>
        <p><strong>Inquiry Type:</strong> ${parsed.inquiryType}</p>
        <p><strong>Message:</strong></p>
        <p>${parsed.message.replace(/\n/g, "<br>")}</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("Contact form error:", err);
    const msg = err?.message || "Invalid request";
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}
