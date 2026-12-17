"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fade + small slide as content enters the viewport. One IntersectionObserver per
 * element, disconnected after the first reveal (no scroll listeners). Reduced-motion
 * users get the content immediately: the global prefers-reduced-motion rule in
 * globals.css collapses the transition to ~0ms.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  from = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Direction the content travels in from. */
  from?: "up" | "left" | "right" | "scale" | "blur" | "none";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also reveal content the reader has already scrolled past: a fast flick can
        // carry an element through the viewport between two observer checks.
        if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // Trigger slightly before the element is fully in view so the motion finishes
      // while the reader is looking at it, not after.
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(node);

    // Safety net once scrolling settles: show anything at or above the viewport bottom
    // that the observer missed.
    let settle: number | undefined;
    const onScroll = () => {
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        if (node.getBoundingClientRect().top < window.innerHeight) {
          setVisible(true);
          observer.disconnect();
          window.removeEventListener("scroll", onScroll);
        }
      }, 160);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(settle);
    };
  }, []);

  const hidden = {
    up: "translate-y-6 opacity-0",
    left: "-translate-x-6 opacity-0",
    right: "translate-x-6 opacity-0",
    scale: "scale-[0.96] opacity-0",
    blur: "translate-y-3 opacity-0 blur-[6px]",
    none: "opacity-0",
  }[from];

  return (
    <div
      ref={ref}
      data-reveal=""
      style={{ transitionDelay: `${delay}ms`, transitionTimingFunction: "var(--ease-spring)" }}
      className={`transition-[opacity,transform,scale,translate,filter] duration-[900ms] ${
        visible ? "translate-x-0 translate-y-0 scale-100 opacity-100 blur-0" : hidden
      } ${className}`}
    >
      {children}
    </div>
  );
}
