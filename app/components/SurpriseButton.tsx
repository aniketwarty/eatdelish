"use client";

import { useRouter } from "next/navigation";

export function SurpriseButton({ slugs }: { slugs: string[] }) {
  const router = useRouter();

  function go() {
    if (!slugs.length) return;
    const slug = slugs[Math.floor(Math.random() * slugs.length)];
    router.push(`/recipes/${slug}`);
  }

  return (
    <button
      onClick={go}
      className="rounded-full border border-brand-line bg-paper px-9 py-3 text-lg font-semibold text-brand-dark transition hover:bg-brand-soft"
    >
      Surprise me ✨
    </button>
  );
}
