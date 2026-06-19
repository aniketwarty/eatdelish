"use client";

import Link from "next/link";
import { useFavorites } from "@/app/components/useFavorites";
import { RecipeCard } from "@/app/components/RecipeCard";
import type { Recipe } from "@/backend/recipes";

export function SavedRecipes({ allRecipes }: { allRecipes: Recipe[] }) {
  const { favorites } = useFavorites();

  const saved = allRecipes.filter((r) => favorites.includes(r.slug));

  if (saved.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-5xl">🤍</p>
        <p className="mt-4 font-display text-2xl font-semibold text-ink">
          No saved recipes yet
        </p>
        <p className="mt-2 text-ink-soft">
          Tap the heart on any recipe to save it here.
        </p>
        <Link
          href="/recipes"
          className="mt-8 inline-block rounded-full bg-brand px-8 py-3 font-semibold text-ink transition hover:bg-brand-strong hover:text-white"
        >
          Browse recipes
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {saved.map((recipe) => (
        <RecipeCard key={recipe.slug} recipe={recipe} />
      ))}
    </div>
  );
}
