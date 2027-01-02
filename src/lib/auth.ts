import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

class RateLimitExceeded extends CredentialsSignin {
  code = "rate_limit_exceeded";
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,
  trustHost: true,
  pages: { signIn: "/crm/login", error: "/crm/login" },
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  providers: [Credentials({
    credentials: { email: { type: "text" }, password: { type: "password" } },
    async authorize(credentials) {
      if (!process.env.CRM_DATABASE_URL || typeof credentials.email !== "string" || typeof credentials.password !== "string") return null;
      const identifier = credentials.email.trim().toLowerCase();
      if (!identifier || identifier.length > 254 || credentials.password.length > 128) return null;
      if (!checkRateLimit(`eea-login:${identifier}`, 10, 15 * 60 * 1000).allowed) throw new RateLimitExceeded();
      const employee = await prisma.employee.findFirst({
        where: { isActive: true, OR: [
          { email: { equals: identifier, mode: "insensitive" } },
          { employeeCode: { equals: identifier, mode: "insensitive" } },
        ] },
        include: { user: true },
      });
      const user = employee?.user;
      if (!user?.password || !employee) return null;
      const allowed = user.role === "ADMIN" || user.role === "SUPER_ADMIN" || (user.role === "EMPLOYEE" && employee.department?.toUpperCase() === "SALES");
      if (!allowed || !(await bcrypt.compare(credentials.password, user.password))) return null;
      return { id: user.id, name: employee.name, email: employee.email, image: user.image, role: user.role };
    },
  })],
  callbacks: {
    async jwt({ token, user }) {
      if (user) { token.id = user.id; token.role = user.role; }
      return token;
    },
    async session({ session, token }) {
      session.user.id = String(token.id || token.sub || "");
      session.user.role = String(token.role || "USER");
      return session;
    },
  },
});
