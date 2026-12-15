/**
 * Decorative double swoosh echoing the wave arc in the VectorWave logo. Not the logo
 * itself — a background motif for brand panels. Colour comes from `currentColor`.
 */
export default function BrandWave({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 240" fill="none" aria-hidden="true" className={className}>
      <path
        d="M8 214C92 96 236 22 410 18c40-1 78 4 102 12-118-6-262 34-384 150-38 36-74 50-120 34Z"
        fill="currentColor"
      />
      <path
        d="M120 236C196 150 316 96 452 86c22-2 44-1 60 2-108 8-222 52-318 132-28 23-50 26-74 16Z"
        fill="currentColor"
        opacity="0.6"
      />
    </svg>
  );
}
