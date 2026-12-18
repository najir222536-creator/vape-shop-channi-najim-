import type { Metadata } from "next";
import type { Graph } from "schema-dts";
import { BookOpen } from "lucide-react";
import { SEO_CONFIG } from "@/config/seo";
import { BLOG_POSTS } from "@/data/content";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { BlogHubClient } from "@/components/sections/BlogHubClient";

export const metadata: Metadata = {
  title: "Vape Guides, Device Reviews & Chennai Delivery Blog | Vape Shop Chennai",
  description:
    "Read 20 practical vape buying guides, QR authenticity checklists, device comparisons, and Chennai same-day delivery updates for 21+ adult customers.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Vape Guides & Product Insights | Vape Shop Chennai",
    description:
      "20 practical buying guides, QR authenticity checklists, and Chennai delivery updates.",
    url: "/blog",
    siteName: SEO_CONFIG.brandName,
    locale: SEO_CONFIG.locale,
    type: "website",
  },
};

export default function BlogPage() {
  const pageUrl = `${SEO_CONFIG.siteUrl}/blog`;
  const jsonLd: Graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SEO_CONFIG.siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Blog",
        "@id": `${pageUrl}/#blog`,
        url: pageUrl,
        name: "Vape Shop Chennai — Guides & Product Insights",
        blogPost: BLOG_POSTS.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          url: `${pageUrl}#${post.slug}`,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className="flex-1 bg-zinc-950 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/35 bg-yellow-400/10 px-3.5 py-1.5 text-xs font-semibold text-yellow-400">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Knowledge Hub • 21+ Adult Guides
          </span>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Vape Shop Chennai —{" "}
            <span className="text-yellow-400">
              Guides &amp; Product Insights
            </span>
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            Practical buying guides, QR authenticity checklists, and delivery
            updates for adult vapers across Chennai.
          </p>

          <BlogHubClient />
        </div>
      </main>
      <Footer />
    </>
  );
}
