"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "motion/react";
import { Calendar, Clock, User, ArrowRight, ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/lib/posts";
import BlogIcon from "@/components/BlogIcon";

const categories = ["All", "ERP", "CRM", "AI", "Web Dev", "Finance"];

const spring = { type: "spring", stiffness: 260, damping: 28 } as const;

export default function BlogGrid({ posts: allPosts }: { posts: BlogPost[] }) {
  const [active, setActive] = useState("All");
  const isDefaultView = active === "All";
  const featured = isDefaultView ? allPosts[0] : null;

  const filtered = allPosts
    .filter((p) => (featured ? p.slug !== featured.slug : true))
    .filter((p) => active === "All" || p.category === active);

  const countFor = (cat: string) =>
    cat === "All" ? allPosts.length : allPosts.filter((p) => p.category === cat).length;

  return (
    <MotionConfig reducedMotion="user">
      {/* Toolbar: animated category pills (site search lives in the nav bar) */}
      <div className="mx-auto mb-10 flex w-fit max-w-full justify-center rounded-2xl border border-border bg-white/80 p-2 shadow-[0_12px_40px_-24px_rgba(7,29,54,0.35)] backdrop-blur">
        <LayoutGroup id="blog-cats">
          <div className="flex flex-wrap justify-center gap-1.5" role="tablist" aria-label="Filter by category">
            {categories.map((cat) => {
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(cat)}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                    isActive ? "text-white" : "text-ink-soft hover:text-primary"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="blog-cat-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-teal shadow-md"
                      transition={spring}
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    {cat}
                    <span
                      className={`rounded-full px-1.5 text-[11px] font-bold ${
                        isActive ? "bg-white/20 text-white" : "bg-surface-chip text-primary"
                      }`}
                    >
                      {countFor(cat)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      {/* Featured (latest) post */}
      <AnimatePresence initial={false}>
        {featured && (
          <motion.div
            key="featured"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16, transition: { duration: 0.2 } }}
            transition={spring}
            className="mb-12"
          >
            <Link
              href={`/blog/${featured.slug}`}
              className="group relative grid overflow-hidden rounded-3xl bg-ink-inverse text-on-inverse shadow-[0_30px_70px_-35px_rgba(7,29,54,0.6)] md:grid-cols-[1.1fr_1fr]"
            >
              <div className="img-zoom relative min-h-64 md:min-h-[26rem]">
                {featured.image ? (
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt ?? featured.title}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 640px, 100vw"
                    priority
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <BlogIcon icon={featured.icon} size={64} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink-inverse/70 to-transparent md:bg-gradient-to-r md:from-transparent md:to-ink-inverse/40" />
              </div>
              <div className="relative flex flex-col justify-center p-7 lg:p-12">
                <div className="aurora opacity-40" />
                <span className="relative mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                  <span className="h-1.5 w-1.5 animate-dot-pulse rounded-full bg-accent" />
                  Latest · {featured.category}
                </span>
                <h2 className="type-h3 relative mb-4 text-white">{featured.title}</h2>
                <p className="relative mb-7 line-clamp-3 text-base leading-relaxed text-on-inverse-muted">
                  {featured.excerpt}
                </p>
                <div className="relative flex flex-wrap items-center gap-4 text-sm text-on-inverse-muted">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} /> {featured.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} /> {featured.readTime}
                  </span>
                </div>
                <span className="relative mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink transition-transform duration-300 group-hover:translate-x-1">
                  Read article <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {filtered.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-2xl border border-dashed border-border py-14 text-center text-sm text-ink-muted"
        >
          No articles in this category yet.
        </motion.p>
      ) : (
        <motion.div layout className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((post, i) => (
              <motion.article
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.18 } }}
                transition={{ ...spring, delay: (i % 3) * 0.07 }}
                className="h-full"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  data-tilt
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-[transform,box-shadow,border-color] duration-500 [transition-timing-function:var(--ease-spring)] hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="img-zoom relative aspect-[16/10] shrink-0 bg-surface-alt">
                    {post.image ? (
                      <Image
                        src={post.image}
                        alt={post.imageAlt ?? post.title}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-primary">
                        <BlogIcon icon={post.icon} size={40} />
                      </div>
                    )}
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-primary shadow-sm">
                      {post.category}
                    </span>
                    <span className="absolute right-4 top-4 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-white text-ink opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="type-card mb-2 text-ink transition-colors duration-200 group-hover:text-primary">
                      {post.title}
                    </h3>
                    <p className="mb-5 line-clamp-3 flex-1 text-[15px] leading-relaxed text-ink-muted">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border pt-4 text-[13px] text-ink-faint">
                      <span className="flex items-center gap-1">
                        <User size={12} /> {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {post.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </MotionConfig>
  );
}
