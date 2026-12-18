"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Search } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/seo";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategory,
} from "@/data/catalog";

type FilterOption = "All" | ProductCategory;

const CATEGORY_COUNTS: Record<string, number> = {
  All: PRODUCTS.length,
  ...Object.fromEntries(
    PRODUCT_CATEGORIES.map((cat) => [
      cat,
      PRODUCTS.filter((p) => p.category === cat).length,
    ])
  ),
};

const FILTER_TABS: FilterOption[] = ["All", ...PRODUCT_CATEGORIES];

export function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.puffsOrSpec.toLowerCase().includes(q) ||
        item.flavorOrVariant.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  return (
    <section
      id="products"
      className="border-b border-zinc-800/80 bg-zinc-950 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Search */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-yellow-400">
              <span
                className="h-1.5 w-1.5 rounded-full bg-yellow-400"
                aria-hidden="true"
              />
              Verified 100% Authentic Catalog
            </p>
            <h2 className="mt-1.5 text-2xl font-black tracking-tight text-white sm:text-4xl">
              Trending Devices &amp; Flavors
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Showing {filteredProducts.length} verified products with same-day
              Chennai dispatch (30–60 Mins Delivery)
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="catalog-search" className="sr-only">
              Search brand, device, or puffs
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search brand, device, puffs..."
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 transition focus:border-yellow-400 focus:outline-none focus:ring-1 focus:ring-yellow-400"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter products by category"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 ${
                  isActive
                    ? "border-yellow-400 bg-yellow-400 text-zinc-950 shadow-[0_0_16px_rgba(250,204,21,0.22)]"
                    : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-yellow-400/50 hover:text-white"
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] ${
                    isActive
                      ? "bg-zinc-950/15 text-zinc-950"
                      : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {CATEGORY_COUNTS[tab] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-10 text-center">
            <p className="text-base font-bold text-white">
              No matching devices found for &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              className="mt-4 rounded-xl bg-yellow-400 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-yellow-300"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
            {filteredProducts.map((product, idx) => {
              const orderHref = buildWhatsAppUrl(
                `Hi Vape Shop Chennai, I want to order ${product.name} (₹${product.priceInr}).`
              );

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/90 p-2 sm:p-3 transition hover:border-yellow-400/60 hover:shadow-[0_0_24px_rgba(250,204,21,0.08)]"
                >
                  <div>
                    {/* Top Badges */}
                    <div className="flex items-center justify-between gap-1 sm:gap-2">
                      <span className="rounded-full bg-yellow-400 px-1.5 py-0.5 text-[9px] font-extrabold text-zinc-950 sm:px-2 sm:text-[10px]">
                        Save ₹{product.saveInr.toLocaleString("en-IN")}
                      </span>
                      <span className="truncate rounded-md border border-zinc-700 bg-zinc-950 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-zinc-200 sm:px-2 sm:text-[10px]">
                        {product.brand}
                      </span>
                    </div>

                    {/* Product Image */}
                    <Link
                      href={`/products/${product.slug}`}
                      className="relative mt-2 block aspect-[4/3] w-full overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 sm:mt-2.5"
                    >
                      <Image
                        src={product.image}
                        alt={product.alt}
                        width={400}
                        height={300}
                        loading={idx < 8 ? "eager" : "lazy"}
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </Link>

                    {/* Product Title & Specs */}
                    <p className="mt-2 text-[9px] font-bold uppercase tracking-wider text-yellow-400 sm:mt-2.5 sm:text-[10px]">
                      {product.category}
                    </p>
                    <h3 className="mt-0.5 line-clamp-2 text-xs font-extrabold leading-snug text-white group-hover:text-yellow-400 transition sm:text-sm">
                      <Link href={`/products/${product.slug}`}>
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-0.5 truncate text-[10px] text-zinc-400 sm:mt-1 sm:text-[11px]">
                      {product.puffsOrSpec}
                    </p>
                  </div>

                  {/* Price & CTAs */}
                  <div className="mt-2.5 border-t border-zinc-800/90 pt-2 sm:mt-3 sm:pt-2.5">
                    <div className="flex items-baseline justify-between gap-1">
                      <div className="flex items-baseline gap-1 sm:gap-1.5">
                        <span className="text-sm font-black text-yellow-400 sm:text-base">
                          ₹{product.priceInr.toLocaleString("en-IN")}
                        </span>
                        <span className="text-[10px] text-zinc-500 line-through sm:text-[11px]">
                          ₹{product.mrpInr.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <span className="hidden text-[10px] font-semibold text-emerald-400 sm:inline">
                        In Stock
                      </span>
                    </div>

                    <div className="mt-2 grid grid-cols-1 gap-1.5 sm:mt-2.5 sm:grid-cols-5">
                      <a
                        href={orderHref}
                        target={
                          orderHref.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          orderHref.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="inline-flex items-center justify-center gap-1 rounded-lg bg-yellow-400 px-2 py-1.5 text-[10px] font-extrabold text-zinc-950 transition hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 sm:col-span-3 sm:px-2.5 sm:py-2 sm:text-[11px]"
                      >
                        <MessageCircle
                          className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5"
                          aria-hidden="true"
                        />
                        <span>WhatsApp</span>
                      </a>
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex items-center justify-center gap-0.5 rounded-lg border border-zinc-700 bg-zinc-950 px-2 py-1.5 text-[10px] font-bold text-zinc-200 transition hover:border-yellow-400/60 hover:text-yellow-400 sm:col-span-2 sm:py-2 sm:text-[11px]"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
