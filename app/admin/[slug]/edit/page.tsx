import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/backend/auth";
import { getRecipeBySlug, getAllTags } from "@/backend/queries";
import { SUGGESTED_TAGS } from "@/backend/recipes";
import { RecipeForm } from "../../RecipeForm";
import { updateRecipe } from "../../actions";

export default async function EditRecipePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await requireAdmin();
  const { slug } = await params;
  const [recipe, dbTags] = await Promise.all([getRecipeBySlug(slug), getAllTags()]);
  if (!recipe) notFound();
  const allTags = [...new Set([...dbTags, ...SUGGESTED_TAGS])].sort();

  return (
    <div>
      <Link
        href="/admin"
        className="text-sm font-semibold text-brand-dark hover:underline"
      >
        ← Back to recipes
      </Link>
      <div className="mt-3 flex items-center justify-between">
        <h1 className="font-display text-3xl font-semibold text-ink">
          Edit recipe
        </h1>
        <Link
          href={`/recipes/${slug}`}
          className="text-sm font-semibold text-brand-dark hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          View recipe →
        </Link>
      </div>
      <p className="mt-1 text-ink-soft">
        Editing <span className="font-semibold text-ink">{recipe.title}</span>.
      </p>

      <div className="mt-8">
        <RecipeForm
          action={updateRecipe}
          recipe={recipe}
          allTags={allTags}
          submitLabel="Save changes"
        />
      </div>
    </div>
  );
}
