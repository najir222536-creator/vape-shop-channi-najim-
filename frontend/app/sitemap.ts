import type { MetadataRoute } from "next";
import { SEO_CONFIG } from "@/config/seo";
import { PRODUCTS } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SEO_CONFIG.siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SEO_CONFIG.siteUrl}/locations`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SEO_CONFIG.siteUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SEO_CONFIG.siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const productEntries: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${SEO_CONFIG.siteUrl}/products/${product.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
    images: [`${SEO_CONFIG.siteUrl}${product.image}`],
  }));

  return [...staticPages, ...productEntries];
}
