"use client";

import { useEffect } from "react";

/**
 * Primary call-to-action buttons lean a few pixels toward the cursor, site-wide, via one
 * delegated pointer listener (same pattern as CardTilt). Mouse only; skipped for
 * reduced-motion users.
 */
const SELECTOR = ".btn-primary, .btn-light, [data-magnetic]";
const PULL = 0.28; // share of the cursor offset the button follows
const MAX = 8; // px

export default function MagneticButtons() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let current: HTMLElement | null = null;
    let frame = 0;

    const release = (el: HTMLElement) => {
      el.style.translate = "";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element | null)?.closest<HTMLElement>(SELECTOR) ?? null;
      if (el !== current) {
        if (current) release(current);
        current = el;
      }
      if (!el) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const clamp = (v: number) => Math.max(-MAX, Math.min(MAX, v));
        const dx = clamp((e.clientX - (r.left + r.width / 2)) * PULL);
        const dy = clamp((e.clientY - (r.top + r.height / 2)) * PULL);
        // -2px keeps the hover lift the button already has
        el.style.translate = `${dx.toFixed(1)}px ${(dy - 2).toFixed(1)}px`;
      });
    };

    const onLeaveWindow = () => {
      if (current) release(current);
      current = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      if (current) release(current);
    };
  }, []);

  return null;
}
