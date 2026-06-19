import { pgTable, serial, text, jsonb, json } from "drizzle-orm/pg-core";
import type { Sections } from "@/backend/recipes";

// ingredients and instructions use `json` (not `jsonb`) so that PostgreSQL
// preserves section key order — jsonb sorts object keys internally, which
// would silently discard any reordering the user saves.
// tags uses `jsonb` because order doesn't matter there and jsonb is indexable.
export const recipes = pgTable("recipes", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  ingredients: json("ingredients").$type<Sections>().notNull().default({}),
  instructions: json("instructions").$type<Sections>().notNull().default({}),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
});

export type RecipeRow = typeof recipes.$inferSelect;
export type NewRecipeRow = typeof recipes.$inferInsert;
