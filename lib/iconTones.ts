/**
 * Colourful icon tints for service lists (mega menu, home services, /services cards).
 * Cycled by index so neighbouring items never share a colour.
 */
export const iconTones = [
  "bg-rose-50 text-rose-600",
  "bg-emerald-50 text-emerald-600",
  "bg-blue-50 text-blue-600",
  "bg-violet-50 text-violet-600",
  "bg-amber-50 text-amber-600",
] as const;

export const iconTone = (i: number) => iconTones[i % iconTones.length];
