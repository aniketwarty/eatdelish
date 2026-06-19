import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { flattenSections } from "@/backend/recipes";
import { getAllSlugs, getRecipeBySlug, getRelated } from "@/backend/queries";
import { RecipePhoto } from "../../components/RecipePhoto";

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await getRecipeBySlug(slug);
  if (!recipe) return { title: "Recipe not found" };
  return {
    title: recipe.title,
    description: `${recipe.title} — ${flattenSections(recipe.ingredients).length} ingredients, ${recipe.tags.join(", ")}.`,
  };
}

// A recipe's sections render the same whether there's one or several; the
// heading is only shown when there's more than one section (or it's named
// something other than the generic default).
function showHeading(sections: Record<string, string[]>): boolean {
  return Object.keys(sections).length > 1;
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const recipe = await getRecipeBySlug(slug);
  if (!recipe) notFound();

  const related = await getRelated(recipe.tags, recipe.slug, 3);
  const ingredientSections = Object.entries(recipe.ingredients);
  const instructionSections = Object.entries(recipe.instructions);
  const headIngredients = showHeading(recipe.ingredients);
  const headInstructions = showHeading(recipe.instructions);

  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <Link
        href="/recipes"
        className="inline-flex items-center gap-1 text-sm font-semibold text-brand-dark hover:underline"
      >
        ← All recipes
      </Link>

      {/* Header */}
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <RecipePhoto
          seed={recipe.slug}
          label={recipe.title}
          className="aspect-[4/3] w-full rounded-card"
          size="text-[8rem]"
        />

        <div className="flex flex-col justify-center">
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            {recipe.title}
          </h1>

          {recipe.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {recipe.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/recipes?tag=${encodeURIComponent(tag)}`}
                  className="rounded-md bg-brand-tint px-2.5 py-1 text-xs font-medium text-brand-mid transition hover:bg-brand-soft"
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        {/* Ingredients */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-card border border-brand-line bg-paper p-6">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Ingredients
            </h2>
            <div className="mt-4 space-y-5">
              {ingredientSections.map(([section, items]) => (
                <div key={section}>
                  {headIngredients && (
                    <h3 className="text-sm font-bold uppercase tracking-wide text-brand-dark">
                      {section}
                    </h3>
                  )}
                  <ul className="mt-2 space-y-3">
                    {items.map((item, i) => (
                      <li key={i} className="flex gap-3 text-ink">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Instructions */}
        <section>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Instructions
          </h2>
          <div className="mt-5 space-y-8">
            {instructionSections.map(([section, steps]) => (
              <div key={section}>
                {headInstructions && (
                  <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-brand-dark">
                    {section}
                  </h3>
                )}
                <ol className="space-y-5">
                  {steps.map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand font-display text-lg font-bold text-ink">
                        {i + 1}
                      </span>
                      <p className="pt-1 text-ink-soft">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-ink">
            You might also like
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/recipes/${r.slug}`}
                className="group flex items-center gap-3 rounded-2xl border border-brand-line bg-paper p-3 transition hover:border-brand hover:shadow-md"
              >
                <RecipePhoto
                  seed={r.slug}
                  label={r.title}
                  className="h-14 w-14 shrink-0 rounded-xl"
                  size="text-xl"
                />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink group-hover:text-brand-dark">
                    {r.title}
                  </p>
                  <p className="truncate text-sm text-ink-soft">
                    {r.tags.slice(0, 2).join(" · ")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
