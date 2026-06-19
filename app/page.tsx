import Link from "next/link";
import { getAllTags, getRecipes } from "@/backend/queries";
import { RecipeCard } from "./components/RecipeCard";
import { SurpriseButton } from "./components/SurpriseButton";

export default async function Home() {
  const recipes = await getRecipes();
  const featured = recipes.slice(0, 6);
  const tags = await getAllTags();

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 [background:radial-gradient(80%_60%_at_50%_-10%,var(--color-brand-soft),transparent_70%)]" />
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-16 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Healthy, tasty, fast, and simple
              <span className="text-brand-dark"> home-cooked</span> food.
            </h1>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/recipes"
                className="rounded-full bg-brand px-10 py-3 text-lg font-semibold text-ink shadow-sm transition hover:bg-brand-strong hover:text-white"
              >
                Start cooking
              </Link>
              <SurpriseButton slugs={recipes.map((r) => r.slug)} />
            </div>
          </div>
        </div>
      </section>

      {/* Tags */}
      <section id="tags" className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-3xl font-semibold text-ink">
            Browse by tag
          </h2>
          <Link
            href="/recipes"
            className="text-sm font-semibold text-brand-dark hover:underline"
          >
            See everything →
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {tags.map((tag) => (
            <Link
              key={tag}
              href={`/recipes?tag=${encodeURIComponent(tag)}`}
              className="rounded-full border border-brand-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-brand hover:text-brand-dark hover:shadow-md"
            >
              {tag}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-5 py-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold text-ink">
              Popular
            </h2>
            <p className="mt-1 text-ink-soft">
              Crowd-pleasers that are cheap, fast, and hard to mess up.
            </p>
          </div>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      </section>
    </main>
  );
}
