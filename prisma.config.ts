import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",

  datasource: {
    url: "postgresql://postgres.dlivfuwshyeztaunnuny:fRl8n1D2LLevvCAf@aws-1-eu-west-1.pooler.supabase.com:5432/postgres",
  },
});
