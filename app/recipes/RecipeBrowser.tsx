"use client";

import { useMemo, useState } from "react";
import { flattenSections, type Recipe } from "@/backend/recipes";
import { RecipeCard } from "../components/RecipeCard";

export function RecipeBrowser({
  recipes,
  initialTag,
}: {
  recipes: Recipe[];
  initialTag: string | null;
}) {
  const [query, setQuery] = useState("");
  const [activeTags, setActiveTags] = useState<string[]>(
    initialTag ? [initialTag] : [],
  );

  // All distinct tags across the provided recipes, for the filter chips.
  const allTags = useMemo(
    () => [...new Set(recipes.flatMap((r) => r.tags))].sort(),
    [recipes],
  );

  function toggleTag(tag: string) {
    setActiveTags((current) =>
      current.includes(tag)
        ? current.filter((t) => t !== tag)
        : [...current, tag],
    );
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return recipes.filter((recipe) => {
      // must have every selected tag
      if (!activeTags.every((t) => recipe.tags.includes(t))) return false;
      if (q) {
        const haystack = [
          recipe.title,
          recipe.tags.join(" "),
          flattenSections(recipe.ingredients).join(" "),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [recipes, query, activeTags]);

  const hasActiveControls = activeTags.length > 0 || query.trim() !== "";

  return (
    <div>
      {/* Search */}
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft">
          🔍
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search recipes and ingredients…"
          className="w-full rounded-full border border-brand-line bg-paper py-3 pl-11 pr-4 text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-soft"
        />
      </div>

      {/* Tag filter chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => toggleTag(tag)}
            className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
              activeTags.includes(tag)
                ? "border-brand-dark bg-brand-dark text-white"
                : "border-brand-line bg-paper text-ink-soft hover:border-brand"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Results meta */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-ink-soft">
          <span className="font-semibold text-ink">{visible.length}</span>{" "}
          {visible.length === 1 ? "recipe" : "recipes"}
        </p>
        {hasActiveControls && (
          <button
            onClick={() => {
              setActiveTags([]);
              setQuery("");
            }}
            className="text-sm font-semibold text-brand-dark hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Grid */}
      {visible.length > 0 ? (
        <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-card border border-dashed border-brand-line bg-paper py-16 text-center">
          <p className="text-4xl">🍽️</p>
          <p className="mt-3 font-display text-xl font-semibold text-ink">
            No recipes match that combo
          </p>
          <p className="mt-1 text-ink-soft">
            Try loosening a filter or clearing your search.
          </p>
        </div>
      )}
    </div>
  );
}
