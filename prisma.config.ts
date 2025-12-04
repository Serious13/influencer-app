import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: "postgres://24a1819c70a95c02d49f954764232c5fa11fa86cf04778a8f50f204e5ebc873c:sk_tf83MYU32UbVwPE8LXmsm@db.prisma.io:5432/postgres?sslmode=require"
  },
});