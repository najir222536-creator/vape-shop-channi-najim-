import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Graph } from "schema-dts";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import { buildWhatsAppUrl, SEO_CONFIG } from "@/config/seo";
import { getProductBySlug, getRelatedProducts, PRODUCTS } from "@/data/catalog";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | Vape Shop Chennai",
    };
  }

  return {
    title: product.seoTitle,
    description: product.seoDescription,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      url: `/products/${product.slug}`,
      siteName: SEO_CONFIG.brandName,
      locale: SEO_CONFIG.locale,
      type: "website",
      images: [
        {
          url: product.image,
          width: 800,
          height: 800,
          alt: product.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: product.seoTitle,
      description: product.seoDescription,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 4);
  const whatsappHref = buildWhatsAppUrl(
    `Hi Vape Shop Chennai, I want to order ${product.name} (₹${product.priceInr.toLocaleString("en-IN")}).`
  );
  const productUrl = `${SEO_CONFIG.siteUrl}/products/${product.slug}`;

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
            name: "Products",
            item: `${SEO_CONFIG.siteUrl}/#products`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            item: productUrl,
          },
        ],
      },
      {
        "@type": "Product",
        "@id": `${productUrl}/#product`,
        name: product.name,
        image: `${SEO_CONFIG.siteUrl}${product.image}`,
        description: product.seoDescription,
        sku: `VSC-${product.id}`,
        brand: {
          "@type": "Brand",
          name: product.brand,
        },
        category: product.category,
        additionalProperty: [
          {
            "@type": "PropertyValue",
            name: "Specifications",
            value: product.puffsOrSpec,
          },
          {
            "@type": "PropertyValue",
            name: "Flavor / Variant",
            value: product.flavorOrVariant,
          },
          {
            "@type": "PropertyValue",
            name: "Authenticity",
            value: "100% Original QR Scratch Verified",
          },
          {
            "@type": "PropertyValue",
            name: "Delivery Coverage",
            value: "Chennai 30–60 Min Express Delivery",
          },
        ],
        offers: {
          "@type": "Offer",
          url: productUrl,
          priceCurrency: SEO_CONFIG.currency,
          price: product.priceInr,
          priceValidUntil: "2027-12-31",
          availability: product.inStock
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          seller: {
            "@type": "Organization",
            name: SEO_CONFIG.brandName,
          },
        },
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
      <main className="flex-1 bg-zinc-950 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <Link href="/" className="hover:text-yellow-400">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/#products" className="hover:text-yellow-400">
              Products
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-yellow-400">{product.name}</span>
          </nav>

          {/* Product Overview Grid */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Image Column */}
            <div className="lg:col-span-5">
              <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-yellow-400/35 bg-zinc-900 shadow-[0_0_40px_rgba(250,204,21,0.08)]">
                <Image
                  src={product.image}
                  alt={product.alt}
                  width={800}
                  height={800}
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Info Column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-extrabold text-zinc-950">
                    Save ₹{product.saveInr.toLocaleString("en-IN")}
                  </span>
                  <span className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs font-bold tracking-wider text-zinc-200">
                    {product.brand}
                  </span>
                  <span className="rounded-lg border border-yellow-400/30 bg-yellow-400/10 px-3 py-1 text-xs font-bold text-yellow-400">
                    {product.category}
                  </span>
                </div>

                <h1 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-4xl">
                  {product.name}
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {product.seoDescription}
                </p>

                {/* Price Block */}
                <div className="mt-6 flex flex-wrap items-baseline gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/90 p-5">
                  <span className="text-3xl font-black text-yellow-400">
                    ₹{product.priceInr.toLocaleString("en-IN")}
                  </span>
                  <span className="text-base text-zinc-500 line-through">
                    ₹{product.mrpInr.toLocaleString("en-IN")}
                  </span>
                  <span className="ml-auto rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-400">
                    In Stock • Chennai Ready
                  </span>
                </div>

                {/* Highlights */}
                <ul className="mt-6 space-y-2.5">
                  {product.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-zinc-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href={whatsappHref}
                    target={whatsappHref.startsWith("http") ? "_blank" : undefined}
                    rel={
                      whatsappHref.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3.5 text-sm font-extrabold text-zinc-950 shadow-[0_0_24px_rgba(250,204,21,0.28)] transition hover:bg-yellow-300"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Order on WhatsApp
                  </a>
                  <Link
                    href="/#products"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3.5 text-sm font-bold text-zinc-100 transition hover:border-yellow-400/60 hover:text-yellow-400"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    All Products
                  </Link>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-zinc-800 pt-6 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3 text-xs font-semibold text-zinc-200">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-yellow-400" aria-hidden="true" />
                  <span>QR Code Authentic</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3 text-xs font-semibold text-zinc-200">
                  <Clock className="h-4 w-4 shrink-0 text-yellow-400" aria-hidden="true" />
                  <span>30–60m Chennai Express</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3 text-xs font-semibold text-zinc-200">
                  <PackageCheck className="h-4 w-4 shrink-0 text-yellow-400" aria-hidden="true" />
                  <span>100% Discreet Pack</span>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <section className="mt-16 border-t border-zinc-800/80 pt-12">
              <h2 className="text-xl font-black text-white sm:text-2xl">
                More {product.category} in{" "}
                <span className="text-yellow-400">Chennai</span>
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/products/${item.slug}`}
                    className="group rounded-2xl border border-zinc-800 bg-zinc-900/90 p-4 transition hover:border-yellow-400/50"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={400}
                        height={400}
                        sizes="(max-width: 640px) 100vw, 25vw"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="mt-3 text-sm font-extrabold text-white group-hover:text-yellow-400">
                      {item.name}
                    </h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-base font-black text-yellow-400">
                        ₹{item.priceInr.toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs text-zinc-500 line-through">
                        ₹{item.mrpInr.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
