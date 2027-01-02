import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { ingestInboundLead } from "@/lib/crm/inbound-leads";

export const dynamic = "force-dynamic";
const payloadSchema = z.object({
  google_key: z.string().max(1000), lead_id: z.string().min(1).max(500),
  is_test: z.boolean().optional(),
  campaign_id: z.union([z.string(), z.number()]).optional(),
  form_id: z.union([z.string(), z.number()]).optional(),
  gcl_id: z.string().max(500).optional(),
  user_column_data: z.array(z.object({ column_id: z.string().max(200), string_value: z.string().max(2000).optional() })).max(100),
});

export async function POST(req: NextRequest) {
  let raw: unknown;
  try { raw = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  const parsed = payloadSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "Invalid lead payload" }, { status: 400 });
  const body = parsed.data;
  const key = process.env.GOOGLE_LEAD_FORM_KEY;
  if (!key) return NextResponse.json({ error: "Lead delivery is not configured" }, { status: 503 });
  const expected = Buffer.from(key), supplied = Buffer.from(body.google_key);
  if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) {
    return NextResponse.json({ error: "Invalid webhook key" }, { status: 403 });
  }
  if (!process.env.CRM_DATABASE_URL) return NextResponse.json({ error: "Lead database is not configured" }, { status: 503 });
  const field = (id: string) => body.user_column_data.find((column) => column.column_id === id)?.string_value?.trim() || "";
  try {
    const result = await ingestInboundLead({
      name: field("FULL_NAME") || [field("FIRST_NAME"), field("LAST_NAME")].filter(Boolean).join(" "),
      email: field("EMAIL"), phone: field("PHONE_NUMBER"), city: field("CITY"),
      source: "GOOGLE_ADS", sourceDetail: body.campaign_id ? `Campaign ${body.campaign_id}` : "Google Lead Form",
      externalLeadId: body.lead_id, activityExternalId: body.lead_id,
      activityType: "NOTE", activityNote: body.is_test ? "Google Ads test lead received." : "Google Ads lead form submitted.",
      metadata: { channel: "google_lead_form", isTest: body.is_test || false, campaignId: body.campaign_id ?? null, formId: body.form_id ?? null, gclid: body.gcl_id ?? null, answers: body.user_column_data },
    });
    return NextResponse.json({ success: true, created: result.created, isTest: body.is_test || false });
  } catch {
    console.error("[CRM_GOOGLE_WEBHOOK] Lead persistence failed; delivery should be retried.");
    return NextResponse.json({ error: "Lead could not be saved; retry delivery" }, { status: 503 });
  }
}
