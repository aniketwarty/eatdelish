"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/backend/db";
import { recipes, type NewRecipeRow } from "@/backend/db/schema";
import { assertAdmin, login } from "@/backend/auth";
import { slugify, type Sections } from "@/backend/recipes";

export type ActionState = { error?: string } | undefined;

function requireDb() {
  if (!db) {
    throw new Error(
      "DATABASE_URL is not configured, so recipes can't be saved. Set it and run `npm run db:push`.",
    );
  }
  return db;
}

// Parse a sectioned textarea into { sectionName: lines[] }.
// A line like "[For the sauce]" starts a new section; following lines are its
// items. Lines before any header fall under `defaultName`. Empty sections are
// dropped. If nothing parses, returns {}.
function parseSections(raw: string, defaultName: string): Sections {
  const sections: Sections = {};
  let current = defaultName;

  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const header = trimmed.match(/^\[(.+)\]$/);
    if (header) {
      current = header[1].trim() || defaultName;
      sections[current] ??= [];
      continue;
    }

    (sections[current] ??= []).push(trimmed);
  }

  // Drop any sections that ended up empty.
  for (const key of Object.keys(sections)) {
    if (sections[key].length === 0) delete sections[key];
  }
  return sections;
}

function parseTags(raw: string): string[] {
  return raw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

// Build a row from submitted form data. Throws (caught by the action) on
// missing required fields.
function rowFromForm(formData: FormData): NewRecipeRow {
  const title = String(formData.get("title") ?? "").trim();
  if (!title) throw new Error("Title is required.");

  const slugInput = String(formData.get("slug") ?? "").trim();
  const slug = slugify(slugInput || title);
  if (!slug) throw new Error("Could not derive a slug from the title.");

  const ingredients = parseSections(
    String(formData.get("ingredients") ?? ""),
    "Ingredients",
  );
  const instructions = parseSections(
    String(formData.get("instructions") ?? ""),
    "Instructions",
  );

  return {
    slug,
    title,
    ingredients,
    instructions,
    tags: parseTags(String(formData.get("tags") ?? "")),
  };
}

function revalidateRecipe(slug: string) {
  revalidatePath("/");
  revalidatePath("/recipes");
  revalidatePath(`/recipes/${slug}`);
  revalidatePath("/admin");
}

export async function createRecipe(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await assertAdmin();
  const database = requireDb();

  let row: NewRecipeRow;
  try {
    row = rowFromForm(formData);
  } catch (err) {
    return { error: (err as Error).message };
  }

  const existing = await database
    .select({ id: recipes.id })
    .from(recipes)
    .where(eq(recipes.slug, row.slug))
    .limit(1);
  if (existing.length) {
    return { error: `A recipe with the slug "${row.slug}" already exists.` };
  }

  await database.insert(recipes).values(row);
  revalidateRecipe(row.slug);
  redirect("/admin");
}

export async function updateRecipe(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await assertAdmin();
  const database = requireDb();

  const originalSlug = String(formData.get("originalSlug") ?? "").trim();
  if (!originalSlug) return { error: "Missing recipe reference." };

  let row: NewRecipeRow;
  try {
    row = rowFromForm(formData);
  } catch (err) {
    return { error: (err as Error).message };
  }

  const updated = await database
    .update(recipes)
    .set(row)
    .where(eq(recipes.slug, originalSlug))
    .returning({ slug: recipes.slug });

  if (updated.length === 0) {
    return { error: `No recipe found with slug "${originalSlug}". It may have been renamed or deleted.` };
  }

  revalidateRecipe(originalSlug);
  if (row.slug !== originalSlug) revalidateRecipe(row.slug);
  redirect("/admin");
}

export async function deleteRecipe(formData: FormData): Promise<void> {
  await assertAdmin();
  const database = requireDb();

  const slug = String(formData.get("slug") ?? "").trim();
  if (!slug) return;

  await database.delete(recipes).where(eq(recipes.slug, slug));
  revalidateRecipe(slug);
}

export async function loginAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const password = String(formData.get("password") ?? "");
  const ok = await login(password);
  if (!ok) return { error: "Incorrect password." };
  redirect("/admin");
}
