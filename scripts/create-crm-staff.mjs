import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

if (!process.env.CRM_DATABASE_URL) throw new Error("Configure CRM_DATABASE_URL for the academy's Supabase project first.");
const prompts = createInterface({ input: stdin, output: stdout });
const db = new PrismaClient();
try {
  const name = (await prompts.question("Staff full name: ")).trim();
  const email = (await prompts.question("Staff email: ")).trim().toLowerCase();
  const employeeCode = (await prompts.question("Employee code (for example EEA-001): ")).trim();
  const role = (await prompts.question("Role (ADMIN or EMPLOYEE): ")).trim().toUpperCase();
  const password = process.env.CRM_STAFF_PASSWORD;
  if (!name || !email.includes("@") || !employeeCode || !["ADMIN", "EMPLOYEE"].includes(role)) throw new Error("Valid name, email, employee code and role are required.");
  if (!password || password.length < 12 || Buffer.byteLength(password, "utf8") > 72) throw new Error("Set CRM_STAFF_PASSWORD locally to a password of at least 12 characters and at most 72 UTF-8 bytes.");
  const hash = await bcrypt.hash(password, 12);
  await db.$transaction(async (tx) => {
    const existing = await tx.user.findUnique({ where: { email } });
    if (existing) throw new Error("This email already exists. No existing account was changed.");
    const user = await tx.user.create({ data: { name, email, password: hash, role, emailVerified: new Date() } });
    await tx.employee.create({ data: { name, email, employeeCode, userId: user.id, department: "SALES", roleTitle: role === "ADMIN" ? "Admissions Manager" : "Admissions Counsellor", isActive: true } });
  });
  stdout.write("Academy staff account created. Sign in at /crm/login.\n");
} finally {
  prompts.close();
  await db.$disconnect();
}
