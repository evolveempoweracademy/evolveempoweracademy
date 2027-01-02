import { NextResponse } from "next/server";
import { z } from "zod";
import { attributionSource } from "@/lib/lead-attribution";
import { ingestInboundLead } from "@/lib/crm/inbound-leads";
import { checkRateLimit } from "@/lib/rate-limit";
import { SITE } from "@/data/site-data";
import { buildInquiryWhatsappUrl, ENQUIRY_CONFIRMATION_COOKIE, ENQUIRY_CONFIRMATION_PATH } from "@/lib/inquiry";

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
  website: z.string().max(300).optional(),
  attribution: z.object({
    utm_source: z.string().max(300).optional(), utm_medium: z.string().max(300).optional(),
    utm_campaign: z.string().max(300).optional(), utm_content: z.string().max(300).optional(),
    utm_term: z.string().max(300).optional(), gclid: z.string().max(300).optional(),
    gbraid: z.string().max(300).optional(), wbraid: z.string().max(300).optional(),
    fbclid: z.string().max(300).optional(), landingPage: z.string().max(500).optional(),
  }).optional(),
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
        )}</td><td style="padding:8px 12px;border-bottom:1px solid #e6dfd2;color:#123f32;font-size:14px;">${escapeHtml(
          value
        ).replaceAll("\n", "<br/>")}</td></tr>`
    )
    .join("");

  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto;color:#123f32;">
      <h2 style="margin:0 0 16px;font-size:20px;">New Consultation Enquiry</h2>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e6dfd2;border-radius:8px;overflow:hidden;">
        ${htmlRows}
      </table>
    </div>
  `.trim();

  return { text, html };
}

function enquiryResponse(req: Request, result: {
  emailSent: boolean;
  leadSaved: boolean;
  whatsappUrl: string;
  message?: string;
}) {
  const response = NextResponse.json({
    ok: true,
    ...result,
    ...(result.leadSaved ? { confirmationPath: ENQUIRY_CONFIRMATION_PATH } : {}),
  });
  if (result.leadSaved) {
    response.cookies.set(ENQUIRY_CONFIRMATION_COOKIE, "1", {
      path: ENQUIRY_CONFIRMATION_PATH,
      httpOnly: true,
      sameSite: "lax",
      secure: new URL(req.url).protocol === "https:",
      maxAge: 180,
    });
  }
  return response;
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (!checkRateLimit(`contact:${ip}`, 10, 10 * 60 * 1000).allowed) {
      return NextResponse.json({ error: "Too many enquiries. Please wait a few minutes or contact us on WhatsApp." }, { status: 429 });
    }
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Invalid submission.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    if (parsed.data.website?.trim()) {
      return NextResponse.json(
        {
          ok: true,
          emailSent: false,
          leadSaved: false,
          whatsappUrl: SITE.whatsappUrl,
          message: "Thank you for reaching out.",
        },
        { status: 200 }
      );
    }

    const inquiry = {
      ...parsed.data,
      receivedAt: new Date().toISOString(),
    };

    const whatsappUrl = buildInquiryWhatsappUrl(inquiry);
    let leadSaved = false;
    if (process.env.CRM_DATABASE_URL) {
      try {
        const attribution = parsed.data.attribution || {};
        await ingestInboundLead({
          name: inquiry.name, phone: inquiry.phone, email: inquiry.email,
          productCategory: inquiry.program,
          requirements: [inquiry.program, inquiry.message].filter(Boolean).join("\n"),
          source: attributionSource(attribution),
          sourceDetail: attribution.utm_campaign || "Website consultation form",
          activityType: "NOTE",
          activityNote: `Website enquiry: ${inquiry.program || "General Consultation"}${inquiry.message ? `\n${inquiry.message}` : ""}`,
          metadata: { channel: "website", program: inquiry.program || null, attribution },
        });
        leadSaved = true;
      } catch {
        console.error("[contact-inquiry] CRM persistence failed.");
        return NextResponse.json({ error: "We could not save your enquiry. Please retry or send it via WhatsApp.", whatsappUrl }, { status: 503 });
      }
    }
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
      }).catch(() => null);

      if (!resendRes?.ok && leadSaved) {
        return enquiryResponse(req, { leadSaved: true, emailSent: false, whatsappUrl });
      }
      if (!resendRes?.ok) {
        const detail = resendRes ? await resendRes.text().catch(() => "") : "Network error";
        console.error("[contact-inquiry] Resend error:", resendRes?.status, detail);
        return NextResponse.json(
          {
            error: "Could not deliver email right now. Please send your enquiry via WhatsApp below.",
            whatsappUrl,
          },
          { status: 502 }
        );
      }

      console.info("[contact-inquiry] Email delivered via Resend:", JSON.stringify({ name: inquiry.name, program: inquiry.program, to }));
      return enquiryResponse(req, {
        emailSent: true,
        leadSaved,
        whatsappUrl,
        message: "Thank you for reaching out. Your enquiry has been emailed to our counselling team.",
      });
    }

    if (!leadSaved) console.warn("[contact-inquiry] Delivery not configured; offering WhatsApp handoff.");

    return enquiryResponse(req, {
      emailSent: false,
      leadSaved,
      whatsappUrl,
      message: leadSaved ? "Your enquiry has been received by our counselling team." : "Please tap Open WhatsApp below to send your pre-filled enquiry directly to our team.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request. Please try again." },
      { status: 400 }
    );
  }
}
