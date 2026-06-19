"use client";

import { useActionState, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { type Recipe, type Sections } from "@/backend/recipes";
import type { ActionState } from "./actions";

type Action = (prev: ActionState, formData: FormData) => Promise<ActionState>;

const labelCls = "block text-sm font-semibold text-ink";
const inputCls =
  "mt-1 w-full rounded-xl border border-brand-line bg-paper px-3 py-2 text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-soft";

// Serialize sections back into the "[Section]" + lines textarea format that
// parseSections() (in actions.ts) reads.
function sectionsToText(sections: Sections | undefined): string {
  if (!sections) return "";
  return Object.entries(sections)
    .map(([name, lines]) => [`[${name}]`, ...lines].join("\n"))
    .join("\n\n");
}

function TagPicker({
  initialTags,
  allTags,
}: {
  initialTags: string[];
  allTags: string[];
}) {
  const [selected, setSelected] = useState<string[]>(initialTags);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const inputLower = input.trim().toLowerCase();
  const suggestions = allTags.filter(
    (t) => !selected.includes(t) && t.toLowerCase().includes(inputLower),
  );

  function add(tag: string) {
    const trimmed = tag.trim();
    if (trimmed && !selected.includes(trimmed)) {
      setSelected((prev) => [...prev, trimmed]);
    }
    setInput("");
  }

  function remove(tag: string) {
    setSelected((prev) => prev.filter((t) => t !== tag));
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      if (input.trim()) add(input);
    } else if (e.key === "Backspace" && !input && selected.length > 0) {
      setSelected((prev) => prev.slice(0, -1));
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <input type="hidden" name="tags" value={selected.join(", ")} />

      {/* Tag pills + text input */}
      <div
        className="mt-1 flex min-h-[42px] w-full flex-wrap gap-1.5 rounded-xl border border-brand-line bg-paper px-3 py-2 transition focus-within:border-brand focus-within:ring-2 focus-within:ring-brand-soft cursor-text"
        onClick={() => (containerRef.current?.querySelector("input[type=text]") as HTMLInputElement)?.focus()}
      >
        {selected.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-0.5 text-sm font-medium text-ink"
          >
            {tag}
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); remove(tag); }}
              className="leading-none text-ink/60 hover:text-ink"
              aria-label={`Remove ${tag}`}
            >
              ×
            </button>
          </span>
        ))}
        <input
          type="text"
          value={input}
          onChange={(e) => { setInput(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={selected.length === 0 ? "Type or pick tags…" : ""}
          className="min-w-[120px] flex-1 bg-transparent text-ink outline-none placeholder:text-ink-soft/60 text-sm py-0.5"
        />
      </div>

      {/* Dropdown */}
      {open && (suggestions.length > 0 || (input.trim() && !allTags.some((t) => t.toLowerCase() === inputLower))) && (
        <div className="absolute z-10 mt-1 w-full rounded-xl border border-brand-line bg-paper shadow-md">
          <ul className="max-h-52 overflow-y-auto py-1">
            {suggestions.map((tag) => (
              <li key={tag}>
                <button
                  type="button"
                  onMouseDown={(e) => { e.preventDefault(); add(tag); }}
                  className="w-full px-4 py-2 text-left text-sm text-ink hover:bg-brand-tint"
                >
                  {tag}
                </button>
              </li>
            ))}
            {input.trim() && !allTags.some((t) => t.toLowerCase() === inputLower) && (
              <li>
                <button
                  type="button"
                  onMouseDown={(e) => { e.preventDefault(); add(input.trim()); }}
                  className="w-full px-4 py-2 text-left text-sm text-ink-soft hover:bg-brand-tint"
                >
                  Add &ldquo;{input.trim()}&rdquo;
                </button>
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export function RecipeForm({
  action,
  recipe,
  allTags,
  submitLabel,
}: {
  action: Action;
  recipe?: Recipe;
  allTags: string[];
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="space-y-6">
      {recipe && (
        <input type="hidden" name="originalSlug" value={recipe.slug} />
      )}

      {state?.error && (
        <p className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {state.error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="title">
            Title
          </label>
          <input
            id="title"
            name="title"
            required
            defaultValue={recipe?.title}
            className={inputCls}
            placeholder="Garlic Butter Parmesan Noodles"
          />
        </div>

        <div>
          <label className={labelCls} htmlFor="slug">
            Slug{" "}
            <span className="font-normal text-ink-soft">
              (optional — made from the title)
            </span>
          </label>
          <input
            id="slug"
            name="slug"
            defaultValue={recipe?.slug}
            className={inputCls}
            placeholder="garlic-butter-noodles"
          />
        </div>

        <div>
          <label className={labelCls}>Tags</label>
          <TagPicker
            initialTags={recipe?.tags ?? []}
            allTags={allTags}
          />
        </div>
      </div>

      <div className="rounded-xl border border-brand-line bg-brand-tint/40 px-4 py-3 text-sm text-ink-soft">
        <strong className="text-ink">Sections:</strong> start a section with a
        name in square brackets, e.g.{" "}
        <code className="font-mono">[For the sauce]</code>, then put one item or
        step per line beneath it. Lines before any heading go under the default
        section.
      </div>

      <div>
        <label className={labelCls} htmlFor="ingredients">
          Ingredients
        </label>
        <textarea
          id="ingredients"
          name="ingredients"
          rows={10}
          defaultValue={sectionsToText(recipe?.ingredients)}
          className={`${inputCls} font-mono text-sm`}
          placeholder={
            "[Noodles]\n200g noodles\nSalt, for the water\n\n[Garlic butter]\n3 tbsp butter\n3 cloves garlic, finely chopped"
          }
        />
      </div>

      <div>
        <label className={labelCls} htmlFor="instructions">
          Instructions
        </label>
        <textarea
          id="instructions"
          name="instructions"
          rows={10}
          defaultValue={sectionsToText(recipe?.instructions)}
          className={`${inputCls} font-mono text-sm`}
          placeholder={
            "[Instructions]\nCook the noodles until just tender, then drain.\nMelt butter and gently cook the garlic.\nToss together and serve."
          }
        />
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-brand px-6 py-3 font-semibold text-ink transition hover:bg-brand-strong hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Saving…" : submitLabel}
        </button>
        <Link
          href="/admin"
          className="rounded-full border border-brand-line px-6 py-3 font-semibold text-ink-soft transition hover:bg-brand-soft"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
