import Link from "next/link";
import { requireAdmin } from "@/backend/auth";
import { getRecipes } from "@/backend/queries";
import { flattenSections } from "@/backend/recipes";
import { db } from "@/backend/db";
import { RecipeTable } from "./RecipeTable";

export default async function AdminDashboard() {
  await requireAdmin();
  const recipes = await getRecipes();

  const tableRecipes = recipes.map((r) => ({
    slug: r.slug,
    title: r.title,
    tags: r.tags,
    ingredientCount: flattenSections(r.ingredients).length,
  }));

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">
            Recipes
          </h1>
          <p className="mt-1 text-ink-soft">
            {recipes.length} published · changes go live instantly.
          </p>
        </div>
        <Link
          href="/admin/new"
          className="rounded-full bg-brand px-5 py-2.5 font-semibold text-ink transition hover:bg-brand-strong hover:text-white"
        >
          + New recipe
        </Link>
      </div>

      {!db && (
        <p className="mt-6 rounded-xl border border-coin/50 bg-coin/10 px-4 py-3 text-sm text-coin-dark">
          <strong>Read-only demo:</strong> DATABASE_URL isn&apos;t set, so
          you&apos;re seeing seed data and saving is disabled. Set it and run{" "}
          <code className="font-mono">
            npm run db:push &amp;&amp; npm run db:seed
          </code>{" "}
          to enable editing.
        </p>
      )}

      <RecipeTable recipes={tableRecipes} />
    </div>
  );
}
