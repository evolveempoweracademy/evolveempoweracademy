import { describe, it, expect, vi, beforeEach } from "vitest";

const { db } = vi.hoisted(() => ({
  db: { lead: { findMany: vi.fn() }, user: { findMany: vi.fn() } } as any,
}));
vi.mock("@/lib/prisma", () => ({ prisma: db }));

import { resolveWhatsAppAudience } from "@/lib/crm/whatsapp-broadcasts";
import { resolveCampaignAudience } from "@/lib/crm/campaigns";

describe("Junk leads in broadcast audiences", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    db.lead.findMany.mockResolvedValue([]);
    db.user.findMany.mockResolvedValue([]);
  });

  it("WhatsApp: 'all stages' leaves junk out, an explicit pick includes it", async () => {
    await resolveWhatsAppAudience({});
    expect(db.lead.findMany.mock.calls[0][0].where.status).toEqual({ not: "JUNK" });

    await resolveWhatsAppAudience({ leadStages: ["JUNK"] });
    expect(db.lead.findMany.mock.calls[1][0].where.status).toEqual({ in: ["JUNK"] });
  });

  it("Email: 'all stages' leaves junk out", async () => {
    await resolveCampaignAudience({ includeLeads: true, includeCustomers: false });
    expect(db.lead.findMany.mock.calls[0][0].where.status).toEqual({ not: "JUNK" });
  });
});
