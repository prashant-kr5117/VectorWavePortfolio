import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import PostCarousel from "@/components/sections/PostCarousel";
import { getSortedPosts } from "@/lib/posts";

/**
 * Home page "Latest insights": a manual carousel (prev/next arrows, swipe) showing each
 * article's image and heading only. Data loading stays on the server; only the
 * carousel itself is a client component.
 */
export default async function LatestPosts({ limit = 8 }: { limit?: number }) {
  const posts = (await getSortedPosts()).slice(0, limit).map((p) => ({
    slug: p.slug,
    title: p.title,
    image: p.image,
    imageAlt: p.imageAlt,
    icon: p.icon,
    category: p.category,
  }));
  if (posts.length === 0) return null;

  return (
    <section className="surface-mist px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <PostCarousel
            posts={posts}
            header={
              <>
                <span className="section-eyebrow section-eyebrow--light">Insights</span>
                <h2 className="type-h2 mt-5 text-ink">Latest insights</h2>
                <p className="type-lead mt-3 text-ink-muted">
                  Practical notes from our team on ERP, CRM, AI and automation.
                </p>
              </>
            }
          />
        </Reveal>

        <div className="mt-10 text-center">
          <Link href="/blog" className="btn btn-secondary btn--md group">
            View all articles
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
