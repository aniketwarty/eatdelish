import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-line bg-cream/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2" aria-label="eatdelish home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand font-display text-2xl font-extrabold leading-none text-ink">
            e
          </span>
          <span className="font-display text-2xl font-bold tracking-tight text-ink">
            eatdelish
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/saved"
            aria-label="Saved recipes"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-line bg-paper text-ink transition hover:border-brand hover:text-brand-dark"
          >
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 stroke-current" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </Link>
          <Link
            href="/recipes"
            className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-ink shadow-sm transition hover:bg-brand-strong hover:text-white"
          >
            Browse →
          </Link>
        </div>
      </div>
    </header>
  );
}
