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

    // Send email notification
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM;
    const to = process.env.RESEND_TO;

    if (apiKey && from && to) {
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
    }

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    console.error("Contact form error:", err);
    const msg = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}
