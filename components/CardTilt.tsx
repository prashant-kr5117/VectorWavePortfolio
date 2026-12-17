"use client";

import { useEffect } from "react";

/**
 * Subtle 3D tilt + cursor light for interactive cards, site-wide, via one delegated
 * pointer listener (no per-card wrappers). Applies to `.card-interactive` (every
 * <Card href>) and anything marked `data-tilt`. Mouse only: touch and reduced-motion
 * users get the normal hover styles.
 */
const SELECTOR = ".card-interactive, [data-tilt]";
const MAX = 8; // degrees

export default function CardTilt() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let current: HTMLElement | null = null;
    let frame = 0;

    const reset = (el: HTMLElement) => {
      el.style.transform = "";
      el.removeAttribute("data-tilting");
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element | null)?.closest<HTMLElement>(SELECTOR) ?? null;
      if (el !== current) {
        if (current) reset(current);
        current = el;
      }
      if (!el) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(1000px) rotateX(${((0.5 - py) * MAX).toFixed(2)}deg) rotateY(${((px - 0.5) * MAX).toFixed(2)}deg)`;
        el.style.setProperty("--tx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--ty", `${(py * 100).toFixed(1)}%`);
        el.setAttribute("data-tilting", "");
      });
    };

    const onLeaveWindow = () => {
      if (current) reset(current);
      current = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      if (current) reset(current);
    };
  }, []);

  return null;
}
