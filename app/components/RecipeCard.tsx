import Link from "next/link";
import { flattenSections, type Recipe } from "@/backend/recipes";
import { RecipePhoto } from "./RecipePhoto";
import { FavoriteButton } from "./FavoriteButton";
import { TagList } from "./TagList";

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const ingredientCount = flattenSections(recipe.ingredients).length;
  const stepCount = flattenSections(recipe.instructions).length;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-card border border-brand-line bg-paper shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand">
      <RecipePhoto
        seed={recipe.slug}
        label={recipe.title}
        className="h-44 w-full"
        size="text-6xl"
      />

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold leading-snug text-ink group-hover:text-brand-dark">
          {/* after:absolute after:inset-0 expands the link's click area to the full card */}
          <Link
            href={`/recipes/${recipe.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {recipe.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-ink-soft">
          {ingredientCount} ingredients · {stepCount} steps
        </p>

        <div className="mt-4">
          <TagList tags={recipe.tags} />
        </div>
      </div>

      <FavoriteButton slug={recipe.slug} />
    </div>
  );
}
