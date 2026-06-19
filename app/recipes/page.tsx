import type { Metadata } from "next";
import { getRecipes } from "@/backend/queries";
import { RecipeBrowser } from "./RecipeBrowser";

export const metadata: Metadata = {
  title: "All recipes",
  description:
    "Browse every eatdelish recipe. Filter by tag or search by ingredient.",
};

export default async function RecipesPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const recipes = await getRecipes();

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <header>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          The whole cookbook
        </h1>
        <p className="mt-3 text-lg text-ink-soft">
          {recipes.length + " "} recipes built for tiny kitchens. Filter by tag
          or search by an ingredient you&apos;ve got.
        </p>
      </header>

      <div className="mt-10">
        <RecipeBrowser recipes={recipes} initialTag={tag ?? null} />
      </div>
    </main>
  );
}
