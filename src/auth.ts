import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";
import { db } from "@/lib/db";
import bcrypt from "bcryptjs";
import { loginSchema } from "@/lib/validations";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = loginSchema.safeParse(credentials);

        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          
          try {
            const user = await db.user.findUnique({ where: { email } });
            
            if (!user) {
              // Local mock fallback if database is empty or not yet seeded (ONLY in non-production)
              const allowFallback = process.env.NODE_ENV !== "production";
              if (allowFallback && email === "utsavjetani" && password === "Utsav@123") {
                return {
                  id: "mock-admin-id",
                  email: "utsavjetani",
                  name: "admin",
                };
              }
              return null;
            }

            const passwordsMatch = await bcrypt.compare(password, user.password);
            if (passwordsMatch) {
              return {
                id: user.id,
                email: user.email,
                name: user.role, // Mapping role to name or standard fields
              };
            }
          } catch (error) {
            console.error("Auth database query failed. Using mock developer credentials check:", error);
            // Local fallback if database is offline or misconfigured (ONLY in non-production)
            const allowFallback = process.env.NODE_ENV !== "production";
            if (allowFallback && email === "utsavjetani" && password === "Utsav@123") {
              return {
                id: "mock-admin-id",
                email: "utsavjetani",
                name: "admin",
              };
            }
            return null;
          }
        }

        return null;
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.name || "admin";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id as string;
        (session.user as any).role = token.role as string;
      }
      return session;
    },
  },
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
});
