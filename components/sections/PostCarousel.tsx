"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import BlogIcon from "@/components/BlogIcon";
import type { BlogPost } from "@/lib/posts";

export type CarouselPost = Pick<BlogPost, "slug" | "title" | "image" | "imageAlt" | "icon" | "category">;

/**
 * Manual carousel for the home page's latest articles: native horizontal scrolling with
 * snap points (so touch swipe and trackpads work for free), plus prev/next buttons that
 * move exactly one card. Cards show only the image and the heading.
 */
export default function PostCarousel({ posts, header }: { posts: CarouselPost[]; header?: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [progress, setProgress] = useState(0);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const amount = card ? card.offsetWidth + gap : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * amount, behavior: reduce ? "auto" : "smooth" });
  };

  const visibleShare = Math.min(1, 4 / Math.max(posts.length, 1));

  return (
    <div>
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>{header}</div>
        <div className="flex shrink-0 items-center gap-2">
        {[
          { dir: -1 as const, label: "Previous articles", I: ArrowLeft, disabled: atStart },
          { dir: 1 as const, label: "Next articles", I: ArrowRight, disabled: atEnd },
        ].map((b) => (
          <button
            key={b.label}
            type="button"
            onClick={() => step(b.dir)}
            disabled={b.disabled}
            aria-label={b.label}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-[var(--shadow-card)] transition-[background-color,color,border-color,transform,opacity] duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-ink hover:text-white active:scale-90 disabled:pointer-events-none disabled:opacity-35"
          >
            <b.I size={18} />
          </button>
        ))}
        </div>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-label="Latest articles"
        data-no-motion=""
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            step(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            step(-1);
          }
        }}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-2 outline-none sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {posts.map((post) => (
            <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            data-card
            data-tilt=""
            className="group relative block aspect-[16/9] w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl bg-ink-inverse shadow-[var(--shadow-card)] transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] sm:w-[calc(50%-0.625rem)] lg:w-[calc((100%-3.75rem)/4)]"
          >
            {post.image ? (
              <Image
                src={post.image}
                alt={post.imageAlt ?? post.title}
                fill
                className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 82vw"
              />
            ) : (
              <div className="surface-ocean absolute inset-0 flex items-center justify-center text-accent">
                <BlogIcon icon={post.icon} size={48} />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#071d36] via-[#071d36]/55 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-primary backdrop-blur-sm">
              {post.category}
            </span>
            <span className="absolute right-4 top-4 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-white text-ink opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <ArrowUpRight size={16} />
            </span>
            <h3 className="absolute inset-x-0 bottom-0 line-clamp-2 p-4 text-base font-bold leading-snug text-white sm:p-5">
              {post.title}
            </h3>

          </Link>
        ))}
      </div>

      {posts.length > 1 && (
        <div className="mx-auto mt-8 h-1 max-w-xs overflow-hidden rounded-full bg-border" aria-hidden="true">
          <div
            className="h-full rounded-full bg-[image:var(--gradient-brand)] transition-[margin] duration-300 ease-out"
            style={{
              width: `${visibleShare * 100}%`,
              marginLeft: `${progress * (1 - visibleShare) * 100}%`,
            }}
          />
        </div>
      )}
    </div>
  );
}
