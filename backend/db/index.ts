import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

// Single shared connection. `db` is null when DATABASE_URL isn't configured,
// which lets the app fall back to seed data (see lib/queries.ts) so local dev
// and CI builds work with zero setup. In production, set DATABASE_URL.
const connectionString = process.env.DATABASE_URL;

// `prepare: false` keeps us compatible with transaction-pooled connections
// (e.g. Neon/Supabase poolers used on Vercel).
const client = connectionString
  ? postgres(connectionString, { prepare: false })
  : null;

export const db = client ? drizzle(client, { schema }) : null;

export { schema };
