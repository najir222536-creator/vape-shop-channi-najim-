import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Truck,
  Zap,
} from "lucide-react";
import { SEO_CONFIG } from "@/config/seo";

const TRUST_PILLS = [
  { label: "100% Authentic", icon: CheckCircle2 },
  { label: "30-60m CHN Express", icon: Truck },
  { label: "QR Code Verified", icon: ShieldCheck },
  { label: "Same-Day Dispatch", icon: Zap },
];

export function Footer() {
  return (
    <footer id="brands" className="bg-zinc-950 pt-14 pb-10 text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top 4 Columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand + Trust */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo-vape-shop-chennai.jpg"
                alt="Vape Shop Chennai — 100% Authentic Vapes & 30-Min Express Delivery"
                width={2000}
                height={666}
                className="h-11 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Vape Shop Chennai is Tamil Nadu&apos;s trusted destination for 100%
              verified, original imported disposable vapes, refillable pod kits,
              coils, and premium nicotine salts. Serving Chennai neighborhoods
              with rapid same-day 30 to 60 minutes express delivery and
              unbranded discreet tamper-evident packaging.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {TRUST_PILLS.map((pill) => {
                const Icon = pill.icon;
                return (
                  <div
                    key={pill.label}
                    className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/90 px-3 py-2 text-xs font-semibold text-zinc-200"
                  >
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-yellow-400"
                      aria-hidden="true"
                    />
                    <span className="truncate">{pill.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Col 2: Top Brands */}
          <div className="lg:col-span-3">
            <h2 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white">
              <span
                className="h-1.5 w-1.5 rounded-full bg-yellow-400"
                aria-hidden="true"
              />
              Top Brands Chennai
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
              {SEO_CONFIG.topBrands.map((brand) => (
                <li key={brand}>
                  <a
                    href="#products"
                    className="inline-flex items-start gap-1.5 transition hover:text-yellow-400"
                  >
                    <span className="text-yellow-400" aria-hidden="true">
                      ›
                    </span>
                    <span>{brand}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div className="lg:col-span-2">
            <h2 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white">
              <span
                className="h-1.5 w-1.5 rounded-full bg-yellow-400"
                aria-hidden="true"
              />
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
              {SEO_CONFIG.categoriesList.map((cat) => (
                <li key={cat}>
                  <a
                    href="#products"
                    className="inline-flex items-start gap-1.5 transition hover:text-yellow-400"
                  >
                    <span className="text-yellow-400" aria-hidden="true">
                      ›
                    </span>
                    <span>{cat}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Express Hubs */}
          <div className="lg:col-span-3">
            <h2 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white">
              <span
                className="h-1.5 w-1.5 rounded-full bg-yellow-400"
                aria-hidden="true"
              />
              Chennai Express Hubs
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
              {SEO_CONFIG.expressHubs.map((hub) => (
                <li key={hub}>
                  <a
                    href="#locations"
                    className="inline-flex items-start gap-2 transition hover:text-yellow-400"
                  >
                    <MapPin
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-yellow-400"
                      aria-hidden="true"
                    />
                    <span>{hub}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trending Searches */}
        <div className="mt-12 border-t border-zinc-800/90 pt-8">
          <p className="text-xs font-extrabold uppercase tracking-wider text-white">
            Trending Chennai Vape Searches{" "}
            <span className="text-yellow-400">• 100% Authentic Stock</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {SEO_CONFIG.trendingSearches.map((term) => (
              <a
                key={term}
                href="#products"
                className="rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 text-[11px] font-medium text-zinc-300 transition hover:border-yellow-400/50 hover:text-yellow-400"
              >
                {term}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright & Age Notice */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © 2026 {SEO_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="text-zinc-400">
            Adults Only (21+). Products contain nicotine where specified.
          </p>
        </div>
      </div>
    </footer>
  );
}
