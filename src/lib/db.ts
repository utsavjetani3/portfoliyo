import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;

export function isDbConnected(): boolean {
  const url = process.env.DATABASE_URL;
  if (!url) return false;
  if (url.includes("abcde.mongodb.net")) return false;
  if (url.includes("your-") || url.includes("<username>")) return false;
  return true;
}
