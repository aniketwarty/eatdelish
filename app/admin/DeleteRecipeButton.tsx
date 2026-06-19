"use client";

import { deleteRecipe } from "./actions";

export function DeleteRecipeButton({ slug, title }: { slug: string; title: string }) {
  return (
    <form
      action={deleteRecipe}
      onSubmit={(e) => {
        if (!confirm(`Delete "${title}"? This cannot be undone.`)) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="slug" value={slug} />
      <button type="submit" className="font-semibold text-red-600 hover:underline">
        Delete
      </button>
    </form>
  );
}
