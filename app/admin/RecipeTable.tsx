"use client";

import { useState } from "react";
import Link from "next/link";
import { DeleteRecipeButton } from "./DeleteRecipeButton";

type Recipe = {
  slug: string;
  title: string;
  tags: string[];
  ingredientCount: number;
};

export function RecipeTable({ recipes }: { recipes: Recipe[] }) {
  const [query, setQuery] = useState("");

  const filtered = query
    ? recipes.filter(
        (r) =>
          r.title.toLowerCase().includes(query.toLowerCase()) ||
          r.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())),
      )
    : recipes;

  return (
    <>
      <div className="mt-6">
        <input
          type="search"
          placeholder="Search recipes or tags…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-xl border border-brand-line bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:ring-2 focus:ring-brand"
        />
      </div>

      <div className="mt-4 overflow-hidden rounded-card border border-brand-line bg-paper">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-brand-line bg-brand-tint/50 text-ink-soft">
            <tr>
              <th className="px-4 py-3 font-semibold">Recipe</th>
              <th className="px-4 py-3 font-semibold">Tags</th>
              <th className="px-4 py-3 font-semibold">Ingredients</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-6 text-center text-ink-soft"
                >
                  No recipes match &ldquo;{query}&rdquo;.
                </td>
              </tr>
            ) : (
              filtered.map((r) => (
                <tr
                  key={r.slug}
                  className="border-b border-brand-line/60 last:border-0"
                >
                  <td className="px-4 py-3">
                    <span className="font-semibold text-ink">{r.title}</span>
                  </td>
                  <td
                    className="max-w-[180px] truncate px-4 py-3 text-ink-soft"
                    title={r.tags.join(", ")}
                  >
                    {r.tags.join(", ") || "—"}
                  </td>
                  <td className="px-4 py-3 text-ink-soft">
                    {r.ingredientCount}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/admin/${r.slug}/edit`}
                        className="font-semibold text-brand-dark hover:underline"
                      >
                        Edit
                      </Link>
                      <DeleteRecipeButton slug={r.slug} title={r.title} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
