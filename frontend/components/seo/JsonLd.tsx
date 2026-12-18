import type { Graph } from "schema-dts";
import { FAQS, SEO_CONFIG } from "@/config/seo";
import { PRODUCTS } from "@/data/catalog";
import { CHENNAI_HUBS } from "@/data/content";

export function JsonLd() {
  const siteUrl = SEO_CONFIG.siteUrl;
  const orgId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const webpageId = `${siteUrl}/#webpage`;
  const storeId = `${siteUrl}/#store`;

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: SEO_CONFIG.brandName,
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/logo-vape-shop-chennai.jpg`,
          width: "2000",
          height: "666",
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: SEO_CONFIG.brandName,
        description: SEO_CONFIG.defaultDescription,
        inLanguage: SEO_CONFIG.language,
        publisher: {
          "@id": orgId,
        },
      },
      {
        "@type": "Store",
        "@id": storeId,
        name: SEO_CONFIG.brandName,
        url: siteUrl,
        image: `${siteUrl}${SEO_CONFIG.ogImagePath}`,
        description: SEO_CONFIG.defaultDescription,
        priceRange: "₹₹",
        currenciesAccepted: SEO_CONFIG.currency,
        paymentAccepted: "UPI, Cash on Delivery",
        areaServed: CHENNAI_HUBS.map((hub) => ({
          "@type": "Place",
          name: `${hub.name} (${hub.pincodes.join(", ")}), Chennai, Tamil Nadu, India`,
        })),
        address: {
          "@type": "PostalAddress",
          addressLocality: SEO_CONFIG.city,
          addressRegion: SEO_CONFIG.region,
          addressCountry: SEO_CONFIG.country,
        },
        ...(SEO_CONFIG.businessPhone ? { telephone: SEO_CONFIG.businessPhone } : {}),
        ...(SEO_CONFIG.businessEmail ? { email: SEO_CONFIG.businessEmail } : {}),
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: siteUrl,
        name: SEO_CONFIG.defaultTitle,
        description: SEO_CONFIG.defaultDescription,
        inLanguage: SEO_CONFIG.language,
        isPartOf: { "@id": websiteId },
        about: { "@id": storeId },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#catalog`,
        name: "Verified Vape Devices & E-Liquids in Chennai",
        numberOfItems: PRODUCTS.length,
        itemListElement: PRODUCTS.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Product",
            name: item.name,
            image: `${siteUrl}${item.image}`,
            brand: {
              "@type": "Brand",
              name: item.brand,
            },
            category: item.category,
            description: `${item.puffsOrSpec} — ${item.flavorOrVariant}`,
            offers: {
              "@type": "Offer",
              priceCurrency: SEO_CONFIG.currency,
              price: item.priceInr,
              availability: item.inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
              url: `${siteUrl}/products/${item.slug}`,
            },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  const json = JSON.stringify(graph).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
