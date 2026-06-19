import type { Metadata } from "next";
import { getRecipes } from "@/backend/queries";
import { SavedRecipes } from "./SavedRecipes";

export const metadata: Metadata = { title: "Saved recipes" };

export default async function SavedPage() {
  const recipes = await getRecipes();
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="font-display text-4xl font-semibold text-ink">
        Saved recipes
      </h1>
      <p className="mt-2 text-ink-soft">Your personal cookbook.</p>
      <div className="mt-10">
        <SavedRecipes allRecipes={recipes} />
      </div>
    </main>
  );
}
