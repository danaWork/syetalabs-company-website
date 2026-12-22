import { NextResponse } from "next/server";
import { Resend } from "resend";
import { Client } from "@notionhq/client";
import { z } from "zod";

const ContactSchema = z.object({
  fullName: z.string().min(2).max(100),
  email: z.string().email().max(200),
  inquiryType: z.string().min(2).max(100),
  message: z.string().min(5).max(1000),
});

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = ContactSchema.parse(json);

    // Add to Notion database
    if (process.env.NOTION_DATABASE_ID) {
      try {
        await notion.pages.create({
          parent: { database_id: process.env.NOTION_DATABASE_ID },
          properties: {
            Name: {
              title: [
                {
                  text: {
                    content: parsed.fullName,
                  },
                },
              ],
            },
            Email: {
              email: parsed.email,
            },
            "Subject Type": {
              select: {
                name: parsed.inquiryType,
              },
            },
            Message: {
              rich_text: [
                {
                  text: {
                    content: parsed.message,
                  },
                },
              ],
            },
            "Submitted At": {
              date: {
                start: new Date().toISOString(),
              },
            },
          },
        });
      } catch (notionError) {
        console.error("Notion database error:", notionError);
        // Continue with email even if Notion fails
      }
    }

    // Send email notification.
    // Messages go to contact@syetalabs.org unless RESEND_TO overrides it.
    // RESEND_FROM must be an address on a domain verified in Resend.
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.RESEND_TO || "contact@syetalabs.org";
    const from = process.env.RESEND_FROM || "Syeta Labs Website <website@syetalabs.org>";

    if (!apiKey) {
      console.error("Contact form: RESEND_API_KEY is not set, so the message was not emailed.");
      if (!process.env.NOTION_DATABASE_ID) {
        // Nowhere to deliver it: tell the visitor instead of losing the message silently.
        return NextResponse.json({ ok: false, error: "Contact form is not configured" }, { status: 503 });
      }
    } else {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from,
        to,
        replyTo: parsed.email,
        subject: `New Contact: ${parsed.inquiryType} — ${parsed.fullName}`,
        text: `Name: ${parsed.fullName}\nEmail: ${parsed.email}\nType: ${parsed.inquiryType}\n\n${parsed.message}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${escapeHtml(parsed.fullName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(parsed.email)}</p>
          <p><strong>Inquiry Type:</strong> ${escapeHtml(parsed.inquiryType)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(parsed.message).replace(/\n/g, "<br>")}</p>
        `,
      });
      if (error) {
        console.error("Resend error:", error);
        return NextResponse.json({ ok: false, error: "Email could not be sent" }, { status: 502 });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    console.error("Contact form error:", err);
    const msg = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}
