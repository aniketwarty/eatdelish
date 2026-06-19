// Placeholder food "photo": a soft gradient whose hue is derived from the
// recipe slug (so each recipe gets a stable, distinct colour) with the title's
// initial. Per the design brief, imagery is placeholdered for now — drop in
// real food photos later by swapping this for next/image.

function hueFromSeed(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 360;
  }
  return hash;
}

export function RecipePhoto({
  seed,
  label,
  className = "",
  size = "text-5xl",
}: {
  seed: string;
  label?: string;
  className?: string;
  size?: string;
}) {
  const hue = hueFromSeed(seed);
  const background = `linear-gradient(135deg, oklch(0.9 0.08 ${hue}), oklch(0.82 0.13 ${hue}))`;
  const initial = (label ?? seed).trim().charAt(0).toUpperCase() || "?";

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background }}
      aria-hidden="true"
    >
      {/* faint plate ring for a bit of depth */}
      <div className="absolute inset-0 opacity-50 [background:radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.55),transparent_55%)]" />
      <span
        className={`relative font-display font-bold text-ink/70 drop-shadow-sm ${size}`}
      >
        {initial}
      </span>
    </div>
  );
}
