import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
const { ingest } = vi.hoisted(() => ({ ingest: vi.fn() }));
vi.mock("@/lib/crm/inbound-leads", () => ({ ingestInboundLead: ingest }));
import { POST as googleLead } from "@/app/api/crm/webhooks/google/route";
import { POST as websiteLead } from "@/app/api/contact/route";
import { attributionSource } from "@/lib/lead-attribution";
import { resetRateLimitStores } from "@/lib/rate-limit";

beforeEach(() => {
  vi.resetAllMocks();
  resetRateLimitStores();
  vi.stubEnv("CRM_DATABASE_URL", "postgresql://test:test@localhost/test");
  vi.stubEnv("GOOGLE_LEAD_FORM_KEY", "test-delivery-key");
  vi.stubEnv("RESEND_API_KEY", "");
  ingest.mockResolvedValue({ leadId: "test-lead", created: true, deduplicated: false });
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

const payload = { google_key: "test-delivery-key", lead_id: "lead-123", campaign_id: "campaign-9", user_column_data: [{ column_id: "FULL_NAME", string_value: "Test Student" }, { column_id: "PHONE_NUMBER", string_value: "+919000000000" }] };
const request = (body: unknown) => new NextRequest("http://localhost/api/crm/webhooks/google", { method: "POST", body: JSON.stringify(body), headers: { "Content-Type": "application/json" } });

describe("Google Ads webhook delivery", () => {
  it("stores source and stable external ID without retaining the webhook secret", async () => {
    expect((await googleLead(request(payload))).status).toBe(200);
    expect(ingest).toHaveBeenCalledWith(expect.objectContaining({ source: "GOOGLE_ADS", externalLeadId: "lead-123", activityExternalId: "lead-123" }));
    expect(JSON.stringify(ingest.mock.calls[0][0])).not.toContain("test-delivery-key");
  });
  it("rejects invalid keys before writing a lead", async () => {
    expect((await googleLead(request({ ...payload, google_key: "wrong" }))).status).toBe(403);
    expect(ingest).not.toHaveBeenCalled();
  });
  it("rejects malformed payloads without saving placeholder leads", async () => {
    expect((await googleLead(request({ google_key: "test-delivery-key" }))).status).toBe(400);
    expect(ingest).not.toHaveBeenCalled();
  });
  it("reports retryable failure when persistence fails", async () => {
    ingest.mockRejectedValue(new Error("Temporary database failure"));
    expect((await googleLead(request(payload))).status).toBe(503);
  });
  it("uses ingestion deduplication when Google retries a delivery", async () => {
    ingest.mockResolvedValue({ leadId: "test-lead", created: false, deduplicated: true });
    expect(await (await googleLead(request(payload))).json()).toMatchObject({ success: true, created: false });
  });
  it("marks test leads so staff can distinguish them", async () => {
    await googleLead(request({ ...payload, is_test: true }));
    expect(ingest).toHaveBeenCalledWith(expect.objectContaining({ metadata: expect.objectContaining({ isTest: true }) }));
  });
});

describe("Academy enquiry capture", () => {
  const enquiry = (extra = {}) => new Request("http://localhost/api/contact", { method: "POST", body: JSON.stringify({ name: "Test Student", phone: "9000000000", program: "Aviation Professional Excellence", ...extra }), headers: { "Content-Type": "application/json" } });
  it("captures course and paid-source attribution from website enquiries", async () => {
    const response = await websiteLead(enquiry({ attribution: { utm_source: "instagram", utm_medium: "paid_social", utm_campaign: "aviation-pune" } }));
    expect(await response.json()).toMatchObject({ leadSaved: true, confirmationPath: "/contact/thank-you" });
    expect(response.headers.get("set-cookie")).toMatch(/eea_enquiry_received=1; Path=\/contact\/thank-you;.*HttpOnly/i);
    expect(ingest).toHaveBeenCalledWith(expect.objectContaining({ source: "META_ADS", productCategory: "Aviation Professional Excellence", sourceDetail: "aviation-pune" }));
  });
  it("does not report a saved enquiry if the database fails", async () => {
    ingest.mockRejectedValue(new Error("Temporary failure"));
    const response = await websiteLead(enquiry());
    expect(response.status).toBe(503);
    expect(response.headers.get("set-cookie")).toBeNull();
  });
  it("keeps a successful CRM receipt when optional email delivery fails", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-email-key");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Email unavailable")));
    const response = await websiteLead(enquiry());
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ leadSaved: true, emailSent: false, confirmationPath: "/contact/thank-you" });
  });
  it("does not issue a confirmation for a honeypot or WhatsApp-only handoff", async () => {
    const blocked = await websiteLead(enquiry({ website: "spam" }));
    vi.stubEnv("CRM_DATABASE_URL", "");
    const handoff = await websiteLead(enquiry());
    for (const response of [blocked, handoff]) {
      const result = await response.json();
      expect(result.leadSaved).toBe(false);
      expect(result).not.toHaveProperty("confirmationPath");
      expect(response.headers.get("set-cookie")).toBeNull();
    }
    expect(ingest).not.toHaveBeenCalled();
  });
});

describe("Campaign attribution", () => {
  it("recognizes Google paid click identifiers", () => expect(attributionSource({ gclid: "click-1" })).toBe("GOOGLE_ADS"));
  it("does not count organic Facebook clicks as paid ads", () => expect(attributionSource({ fbclid: "organic-1" })).toBe("WEBSITE"));
  it("recognizes tagged paid Instagram traffic", () => expect(attributionSource({ utm_source: "instagram", utm_medium: "paid_social" })).toBe("META_ADS"));
});
