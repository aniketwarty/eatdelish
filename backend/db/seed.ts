import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { recipes } from "./schema";
import { SEED_RECIPES } from "../recipes";

// Populate the database with the starter recipes.
// Run with: npm run db:seed  (requires DATABASE_URL and a pushed schema)
//
// This opens its own connection rather than importing backend/db (which is
// marked `server-only` and can't be imported by a plain Node/tsx process).
async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set — nothing to seed.");
  }

  const client = postgres(url, { prepare: false });
  const db = drizzle(client, { schema: { recipes } });

  console.log(`Seeding ${SEED_RECIPES.length} recipes…`);

  for (const recipe of SEED_RECIPES) {
    await db
      .insert(recipes)
      .values(recipe)
      .onConflictDoUpdate({
        target: recipes.slug,
        set: { ...recipe },
      });
    console.log(`  ✓ ${recipe.title}`);
  }

  await client.end();
  console.log("Done.");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
