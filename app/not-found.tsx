import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center px-5 py-28 text-center">
      <p className="text-6xl">🍳</p>
      <h1 className="mt-6 font-display text-4xl font-semibold text-ink">
        This page is off the menu
      </h1>
      <p className="mt-3 text-ink-soft">
        We couldn&apos;t find what you were looking for. Maybe it got eaten.
      </p>
      <Link
        href="/recipes"
        className="mt-8 rounded-full bg-brand px-6 py-3 font-semibold text-ink transition hover:bg-brand-strong hover:text-white"
      >
        Browse recipes
      </Link>
    </main>
  );
}
