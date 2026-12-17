import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTA from "@/components/sections/CTA";
import Reveal from "@/components/Reveal";
import BlogIcon from "@/components/BlogIcon";
import HoverGlow from "@/components/HoverGlow";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import PortableTextRenderer from "@/components/PortableTextRenderer";
import { Card } from "@/components/ui/Card";
import { cleanSlug, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { client } from "@/lib/sanity/client";
import { postSlugsQuery } from "@/lib/sanity/queries";
import { buildMetadata } from "@/lib/seo";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  const slugs = await client.fetch<string[]>(postSlugsQuery);
  return slugs.map((slug) => ({ slug: cleanSlug(slug) }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: `${post.title} | VectorWave Technologies`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.dateValue,
    modifiedTime: post.dateModifiedValue ?? post.dateValue,
  });
}

export default async function BlogPostPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post);

  return (
    <>
      <ArticleJsonLd post={post} />
      <main className="flex-1">
        {/* Article: featured image first, then the title, then the body (sequenced entrance). */}
        <section className="surface-mist px-4 pb-16 pt-8 sm:px-6 lg:px-10 lg:pb-24 lg:pt-10">
          <div className="mx-auto max-w-6xl">
            <Link
              href="/blog"
              className="group mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition-colors duration-200 hover:text-primary"
            >
              <ArrowLeft size={15} className="transition-transform duration-200 group-hover:-translate-x-0.5" /> Back to blog
            </Link>

            {/* Featured image floats left on desktop; the title and article sit beside it
                and the text wraps underneath once the image ends, so there is no empty column. */}
            <article className="flow-root">
              <div className="post-image-in mb-8 lg:float-left lg:mb-8 lg:mr-12 lg:w-[44%]" data-tilt>
                {post.image ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(7,29,54,0.55)]">
                    <Image
                      src={post.image}
                      alt={post.imageAlt ?? post.title}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 500px, 100vw"
                      priority
                    />
                  </div>
                ) : (
                  <HoverGlow className="flex aspect-[4/3] w-full items-center justify-center rounded-3xl bg-ink-inverse text-on-inverse">
                    <BlogIcon icon={post.icon} size={56} />
                  </HoverGlow>
                )}
              </div>

              <div className="hero-rise" style={{ ["--rise-delay" as string]: "450ms" }}>
                <span className="inline-block rounded-full bg-surface-chip px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-primary">
                  {post.category}
                </span>
                <h1 className="type-h1 mt-5 text-ink">{post.title}</h1>
                {post.excerpt && (
                  <p className="type-lead mt-5 text-ink-muted">{post.excerpt}</p>
                )}
                <div className="hairline-brand mt-8 overflow-hidden" />
              </div>
              <div className="hero-rise mt-8 space-y-5" style={{ ["--rise-delay" as string]: "700ms" }}>
                <PortableTextRenderer value={post.body} />
              </div>
            </article>
          </div>
        </section>

        {related.length > 0 && (
          <section className="bg-surface-alt px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
            <div className="mx-auto max-w-5xl">
              <Reveal className="mb-10 text-center">
                <h2 className="type-h2 text-ink">
                  More on {post.category}
                </h2>
              </Reveal>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {related.map((r, i) => (
                  <Reveal key={r.slug} delay={i * 60} className="h-full">
                    <Card href={`/blog/${r.slug}`}>
                      <span className="mb-3 inline-block w-fit rounded-full bg-surface-chip px-3 py-1 text-xs font-semibold text-primary">
                        {r.category}
                      </span>
                      <h3 className="type-card mb-2 text-ink transition-colors duration-200 group-hover:text-primary">
                        {r.title}
                      </h3>
                      <p className="line-clamp-2 text-[15px] leading-relaxed text-ink-muted">
                        {r.excerpt}
                      </p>
                    </Card>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        <CTA />
      </main>
    </>
  );
}
