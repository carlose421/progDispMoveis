import { Config } from "drizzle-kit";

const config: Config = {
  schema: "./src/db/schema.ts", // caminho para seu schema
  out: "./drizzle",             // pasta de saída das migrations/tipos
  dialect: "sqlite",            // ✅ substitui driver: "durable-sqlite"
};

export default config;
