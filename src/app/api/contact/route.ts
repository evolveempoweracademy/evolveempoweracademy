import { NextResponse } from "next/server";
import { z } from "zod";
import { SITE } from "@/data/site-data";
import { buildInquiryWhatsappUrl } from "@/lib/inquiry";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone number.")
    .max(20),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  program: z.string().trim().max(150).optional(),
  message: z.string().trim().max(1500).optional(),
});

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailContent(inquiry: {
  name: string;
  phone: string;
  email?: string;
  program?: string;
  message?: string;
  receivedAt: string;
}) {
  const rows: Array<[string, string]> = [
    ["Name", inquiry.name],
    ["Phone", inquiry.phone],
    ["Email", inquiry.email || "Not provided"],
    ["Program", inquiry.program || "General Consultation"],
    ["Message", inquiry.message || "—"],
    ["Received", inquiry.receivedAt],
  ];

  const text = [
    `New consultation enquiry — ${SITE.name}`,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e6dfd2;color:#6f8089;font-size:13px;width:110px;">${escapeHtml(
          label
        )}</td><td style="padding:8px 12px;border-bottom:1px solid #e6dfd2;color:#162a36;font-size:14px;">${escapeHtml(
          value
        ).replaceAll("\n", "<br/>")}</td></tr>`
    )
    .join("");

  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto;color:#162a36;">
      <h2 style="margin:0 0 16px;font-size:20px;">New Consultation Enquiry</h2>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e6dfd2;border-radius:8px;overflow:hidden;">
        ${htmlRows}
      </table>
    </div>
  `.trim();

  return { text, html };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Invalid submission.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const inquiry = {
      ...parsed.data,
      receivedAt: new Date().toISOString(),
    };

    const whatsappUrl = buildInquiryWhatsappUrl(inquiry);
    const resendApiKey = process.env.RESEND_API_KEY?.trim();

    if (resendApiKey) {
      const toRaw = process.env.INQUIRY_TO_EMAIL?.trim() || SITE.email;
      const to = toRaw
        .split(",")
        .map((addr) => addr.trim())
        .filter(Boolean);
      const from =
        process.env.INQUIRY_FROM_EMAIL?.trim() ||
        `${SITE.name} <onboarding@resend.dev>`;

      const { text, html } = buildEmailContent(inquiry);

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to,
          reply_to: inquiry.email || undefined,
          subject: `New Enquiry: ${inquiry.program || "Consultation"} — ${inquiry.name}`,
          text,
          html,
        }),
      });

      if (!resendRes.ok) {
        const detail = await resendRes.text().catch(() => "");
        console.error("[contact-inquiry] Resend error:", resendRes.status, detail);
        return NextResponse.json(
          {
            error: "Could not deliver email right now. Please send your enquiry via WhatsApp below.",
            whatsappUrl,
          },
          { status: 502 }
        );
      }

      console.info("[contact-inquiry] Email delivered via Resend:", JSON.stringify({ name: inquiry.name, program: inquiry.program, to }));
      return NextResponse.json(
        {
          ok: true,
          emailSent: true,
          whatsappUrl,
          message: "Thank you for reaching out. Your enquiry has been emailed to our counselling team.",
        },
        { status: 200 }
      );
    }

    console.warn(
      "[contact-inquiry] RESEND_API_KEY is not configured; email was not sent.",
      JSON.stringify(inquiry)
    );

    return NextResponse.json(
      {
        ok: true,
        emailSent: false,
        whatsappUrl,
        message: "Please tap Open WhatsApp below to send your pre-filled enquiry directly to our team.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request. Please try again." },
      { status: 400 }
    );
  }
}
