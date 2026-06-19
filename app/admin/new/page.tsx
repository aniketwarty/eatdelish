import Link from "next/link";
import { requireAdmin } from "@/backend/auth";
import { getAllTags } from "@/backend/queries";
import { SUGGESTED_TAGS } from "@/backend/recipes";
import { RecipeForm } from "../RecipeForm";
import { createRecipe } from "../actions";

export default async function NewRecipePage() {
  await requireAdmin();
  const dbTags = await getAllTags();
  const allTags = [...new Set([...dbTags, ...SUGGESTED_TAGS])].sort();

  return (
    <div>
      <Link
        href="/admin"
        className="text-sm font-semibold text-brand-dark hover:underline"
      >
        ← Back to recipes
      </Link>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink">
        New recipe
      </h1>
      <p className="mt-1 text-ink-soft">
        Fill in the details — time and cost show up front for students.
      </p>

      <div className="mt-8">
        <RecipeForm action={createRecipe} allTags={allTags} submitLabel="Create recipe" />
      </div>
    </div>
  );
}
