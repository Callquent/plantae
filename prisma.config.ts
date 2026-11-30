import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  // Même base que l'application (lib/config.ts) : DATABASE_URL de la plateforme, sinon DATA_DIR/base.db.
  datasource: { url: process.env.DATABASE_URL ?? `file:${process.env.DATA_DIR ?? "./data"}/base.db` },
});
