import "dotenv/config";
import { defineConfig, env } from "prisma/config";

// Used by the Prisma CLI (migrate, studio, db pull, etc). Runtime queries
// go through the driver adapter instead — see
// src/infrastructure/persistence/prisma/client.ts.
export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: env("DIRECT_URL"),
  },
});
