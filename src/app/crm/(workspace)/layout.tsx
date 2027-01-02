import { redirect } from "next/navigation";
import { getAuthenticatedCrmUser } from "@/lib/crm/auth";

export const dynamic = "force-dynamic";

export default async function CrmWorkspaceLayout({ children }: { children: React.ReactNode }) {
  if (!process.env.CRM_DATABASE_URL || !process.env.AUTH_SECRET) redirect("/crm/login?setup=required");
  const context = await getAuthenticatedCrmUser();
  if (!context) redirect("/crm/login");
  return <>{children}</>;
}
