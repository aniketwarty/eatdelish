"use client";

import { useLayoutEffect, useRef, useState } from "react";

export function TagList({ tags }: { tags: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState<number | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const items = container.querySelectorAll<HTMLElement>("[data-tag]");
    if (!items.length) return;
    const baseTop = items[0].offsetTop;
    let count = 0;
    for (const item of items) {
      if (item.offsetTop <= baseTop + 4) count++;
    }
    // If not all tags fit, shrink by 1 to leave room for the "+N" badge.
    if (count < items.length) count = Math.max(0, count - 1);
    setVisibleCount(count);
  }, [tags]);

  // First pass: render all tags so we can measure which ones fit on one row.
  if (visibleCount === null) {
    return (
      <div ref={containerRef} className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            data-tag
            className="whitespace-nowrap rounded-md bg-brand-tint px-2 py-0.5 text-xs font-medium text-brand-mid"
          >
            {tag}
          </span>
        ))}
      </div>
    );
  }

  const hiddenCount = tags.length - visibleCount;

  return (
    <div className="flex flex-nowrap gap-1.5 overflow-hidden">
      {tags.slice(0, visibleCount).map((tag) => (
        <span
          key={tag}
          className="whitespace-nowrap rounded-md bg-brand-tint px-2 py-0.5 text-xs font-medium text-brand-mid"
        >
          {tag}
        </span>
      ))}
      {hiddenCount > 0 && (
        <span className="whitespace-nowrap rounded-md bg-ink/8 px-2 py-0.5 text-xs font-medium text-ink-soft">
          +{hiddenCount}
        </span>
      )}
    </div>
  );
}
