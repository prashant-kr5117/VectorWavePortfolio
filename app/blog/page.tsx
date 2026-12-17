import type { Metadata } from "next";
import Image from "next/image";
import bannerImg from "@/src/images/hero-blog.jpg";
import CTA from "@/components/sections/CTA";
import BlogGrid from "@/components/BlogGrid";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, ORGANIZATION_ID, WEBSITE_ID, breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { getSortedPosts } from "@/lib/posts";

export const metadata: Metadata = buildMetadata({
  title: "Blog | VectorWave Technologies",
  description:
    "Stay updated with VectorWave's blog on Zoho tools, ERP strategy, and digital transformation for growing businesses.",
  path: "/blog",
});

const blogJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/blog#webpage`,
      url: `${SITE_URL}/blog`,
      name: "Blog | VectorWave Technologies",
      description:
        "Insights and articles from VectorWave Technologies covering ERP, CRM, automation, AI and business technology.",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      inLanguage: "en",
    },
    breadcrumbSchema(`${SITE_URL}/blog#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
      { name: "Blog", item: `${SITE_URL}/blog` },
    ]),
  ],
};

export default async function BlogPage() {
  const posts = await getSortedPosts();

  return (
    <>
      <JsonLd data={blogJsonLd} />
      <main className="flex-1">
        <section className="surface-ocean relative overflow-hidden px-4 pb-28 pt-16 text-center sm:px-6 sm:pt-20">
          <Image
            src={bannerImg}
            alt=""
            fill
            priority
            placeholder="blur"
            className="object-cover opacity-[0.18] mix-blend-luminosity"
            sizes="100vw"
          />
          <div className="aurora opacity-60" />
          <div className="hero-rise relative mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-accent">
              <span className="h-1.5 w-1.5 animate-dot-pulse rounded-full bg-accent" />
              VectorWave Blog
            </span>
            <h1 className="type-h1 mx-auto mt-6 max-w-3xl text-white">
              Insights on ERP, CRM, AI and{" "}
              <span className="text-gradient-bright">business automation</span>
            </h1>
            <p className="type-lead mx-auto mt-6 max-w-2xl text-on-inverse-muted">
              Practical notes from our team on getting more out of Zoho, Odoo,
              CRM automation, and the tools that run your business.
            </p>
          </div>
        </section>

        <section className="relative px-4 pb-16 sm:px-6 lg:px-10 lg:pb-24">
          <div className="relative mx-auto -mt-16 max-w-6xl">
            <BlogGrid posts={posts} />
          </div>
        </section>

        <CTA />
      </main>
    </>
  );
}
