import "server-only";
import { asc, eq } from "drizzle-orm";
import { db } from "./db";
import { recipes } from "./db/schema";
import type { RecipeRow } from "./db/schema";
import { SEED_RECIPES, type Recipe } from "./recipes";

// Map a DB row to the domain Recipe used throughout the UI.
function toRecipe(row: RecipeRow): Recipe {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    ingredients: row.ingredients,
    instructions: row.instructions,
    tags: row.tags,
  };
}

export async function getRecipes(): Promise<Recipe[]> {
  if (!db) return SEED_RECIPES;
  const rows = await db.select().from(recipes).orderBy(asc(recipes.title));
  return rows.map(toRecipe);
}

export async function getRecipeBySlug(slug: string): Promise<Recipe | null> {
  if (!db) return SEED_RECIPES.find((r) => r.slug === slug) ?? null;
  const rows = await db
    .select()
    .from(recipes)
    .where(eq(recipes.slug, slug))
    .limit(1);
  return rows[0] ? toRecipe(rows[0]) : null;
}

export async function getAllSlugs(): Promise<string[]> {
  if (!db) return SEED_RECIPES.map((r) => r.slug);
  const rows = await db.select({ slug: recipes.slug }).from(recipes);
  return rows.map((r) => r.slug);
}

// Related recipes are those sharing the most tags with the given recipe.
export async function getRelated(
  tags: string[],
  excludeSlug: string,
  limit = 3,
): Promise<Recipe[]> {
  const all = await getRecipes();
  const tagSet = new Set(tags);
  return all
    .filter((r) => r.slug !== excludeSlug)
    .map((r) => ({
      recipe: r,
      shared: r.tags.filter((t) => tagSet.has(t)).length,
    }))
    .filter((x) => x.shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, limit)
    .map((x) => x.recipe);
}

// All distinct tags across recipes, sorted, for filter UIs.
export async function getAllTags(): Promise<string[]> {
  const all = await getRecipes();
  return [...new Set(all.flatMap((r) => r.tags))].sort();
}
