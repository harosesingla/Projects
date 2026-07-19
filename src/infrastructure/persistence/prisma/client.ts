import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated";
import { env } from "@/infrastructure/config/env";

// Next.js hot-reloads modules in dev, which would otherwise spawn a new
// PrismaClient (and DB connection pool) on every edit. Caching the instance
// on `globalThis` avoids exhausting connections.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Prisma 7 requires a driver adapter instead of reading the connection URL
// from the schema file. Uses the pooled URL (DATABASE_URL) since this runs
// on every request; migrations use the direct URL via prisma.config.ts.
const adapter = new PrismaPg({ connectionString: env.DATABASE_URL });

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
