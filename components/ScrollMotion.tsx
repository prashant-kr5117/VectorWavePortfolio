"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide scroll entrance that staggers content in as it scrolls into view.
 *
 * After each navigation it picks block-level elements inside <main> sections
 * (headings, lead text, cards, panels, images, list items, buttons), hides the ones
 * below the fold and fades/slides them in as they enter the viewport, staggering
 * siblings. Rules that keep it safe:
 *  - inside a <Reveal> only when that Reveal wraps a large block (tall, 4+ items), so its
 *    contents cascade in rather than arriving as one slab; small per-card Reveals
 *    already animate on their own and are left alone;
 *  - skips [data-no-motion], marquees and anything inside an animated container;
 *  - skips elements that already transform or animate (centred chips, floating
 *    badges...), so it never fights existing positioning or motion;
 *  - never hides what is already on screen (no flash on load);
 *  - uses data attributes, not classes, so React re-renders don't clash;
 *  - does nothing for prefers-reduced-motion users.
 */
const CANDIDATES = [
  "h2",
  "h3",
  ".type-lead",
  ".section-eyebrow",
  ".card",
  ".btn",
  "figure",
  "img",
  "table",
  "blockquote",
  "li",
  "[class*='rounded-xl']",
  "[class*='rounded-2xl']",
  "[class*='rounded-3xl']",
].join(",");

const MAX_PER_PAGE = 400;

export default function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    let io: IntersectionObserver | undefined;
    let timer: number | undefined;
    // Scan only once the page has loaded and React has finished hydrating the route:
    // touching server-rendered nodes earlier causes hydration mismatches.
    const scan = () => {
      const main = document.querySelector("main");
      if (!main) return;

      const vh = window.innerHeight;
      const picked: HTMLElement[] = [];
      const bigReveal = new Map<Element, boolean>();
      const isBigReveal = (r: Element) => {
        let v = bigReveal.get(r);
        if (v === undefined) {
          v =
            !r.parentElement?.closest("[data-reveal]") &&
            r.getBoundingClientRect().height > window.innerHeight * 0.55 &&
            r.querySelectorAll(CANDIDATES).length >= 4;
          bigReveal.set(r, v);
        }
        return v;
      };

      for (const node of main.querySelectorAll<HTMLElement>(`section :is(${CANDIDATES})`)) {
        if (picked.length >= MAX_PER_PAGE) break;
        if (node.dataset.sr) continue;
        if (node.closest("[data-no-motion],[role='dialog'],[aria-hidden='true'],header,nav,[class*='animate-marquee']")) continue;
        const reveal = node.closest("[data-reveal]");
        if (reveal && (reveal === node || !isBigReveal(reveal))) continue;
        // Animate the outermost block only: a card's own heading rides along with it.
        if (node.parentElement?.closest("[data-sr]")) continue;

        const cs = getComputedStyle(node);
        if (cs.display === "none" || cs.display === "inline" || cs.visibility === "hidden") continue;
        if (cs.position === "fixed" || cs.position === "sticky" || cs.position === "absolute") continue;
        if (cs.transform !== "none" || cs.translate !== "none" || cs.scale !== "none") continue;
        if (cs.animationName !== "none") continue;

        const rect = node.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        if (rect.top < vh * 0.92) continue; // already visible (or scrolled past): leave alone

        const media = node.tagName === "IMG" || node.tagName === "FIGURE";
        node.dataset.sr = media ? "zoom" : "up";
        picked.push(node);
      }

      // Stagger siblings that share a parent (grid cards, list items...).
      const counts = new Map<Element, number>();
      for (const el of picked) {
        const parent = el.parentElement!;
        const i = counts.get(parent) ?? 0;
        counts.set(parent, i + 1);
        el.style.setProperty("--sr-delay", `${Math.min(i, 6) * 80}ms`);
      }

      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
              (entry.target as HTMLElement).dataset.srIn = "";
              io!.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
      );
      picked.forEach((el) => io!.observe(el));
      pending = picked;
      window.addEventListener("scroll", onScroll, { passive: true });
    };

    // Safety net: after scrolling settles, show anything already on screen that the
    // observer may have missed (very fast scrolls, layout shifts).
    let pending: HTMLElement[] = [];
    let settle: number | undefined;
    const onScroll = () => {
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        const vh = window.innerHeight;
        pending = pending.filter((el) => {
          if (el.dataset.srIn !== undefined) return false;
          if (el.getBoundingClientRect().top < vh) {
            el.dataset.srIn = "";
            return false;
          }
          return true;
        });
        if (!pending.length) window.removeEventListener("scroll", onScroll);
      }, 160);
    };

    const schedule = () => {
      timer = window.setTimeout(scan, 400);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      window.clearTimeout(settle);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
