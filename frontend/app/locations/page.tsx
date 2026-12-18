import type { Metadata } from "next";
import Link from "next/link";
import type { Graph } from "schema-dts";
import { ArrowUpRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, SEO_CONFIG } from "@/config/seo";
import { CHENNAI_HUBS } from "@/data/content";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title:
    "Chennai Store Locations & Express Delivery Hubs | Vape Shop Chennai",
  description:
    "Check 20–55 min express vape delivery across 14 Chennai hubs including T. Nagar, Anna Nagar, Adyar, Velachery, OMR, Nungambakkam & ECR with pin code coverage.",
  alternates: {
    canonical: "/locations",
  },
  openGraph: {
    title: "Chennai Store Locations & Express Delivery Hubs | Vape Shop Chennai",
    description:
      "Same-day 30–60 min discreet vape delivery across 14 Chennai express hubs and pin codes.",
    url: "/locations",
    siteName: SEO_CONFIG.brandName,
    locale: SEO_CONFIG.locale,
    type: "website",
  },
};

export default function LocationsPage() {
  const pageUrl = `${SEO_CONFIG.siteUrl}/locations`;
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
            name: "Locations",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}/#webpage`,
        url: pageUrl,
        name: "Chennai Store Locations & Express Hubs",
        description:
          "Local express delivery routes and pin codes across Chennai.",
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/35 bg-yellow-400/10 px-3.5 py-1.5 text-xs font-semibold text-yellow-400">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Local Express Hub Network • Chennai Delivery Areas
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Vape Shop Chennai —{" "}
              <span className="text-yellow-400">
                Store Locations &amp; Express Hubs
              </span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              We operate dedicated local dispatch routes across Chennai to
              deliver authentic, QR-verified devices within 20 to 55 minutes.
              Select your neighborhood below to check pin code coverage,
              estimated delivery times, and key landmarks.
            </p>
          </div>

          {/* 3-Column Hub Grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CHENNAI_HUBS.map((hub) => {
              const orderHref = buildWhatsAppUrl(
                `Hi Vape Shop Chennai, I want to place an express order for ${hub.name} (${hub.pincodes.join(", ")}).`
              );

              return (
                <article
                  key={hub.slug}
                  id={hub.slug}
                  className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6 transition hover:border-yellow-400/50"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-xl font-extrabold text-white">
                        {hub.name}
                      </h2>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-yellow-400/35 bg-yellow-400/10 px-3 py-1 text-[11px] font-bold text-yellow-400">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {hub.eta}
                      </span>
                    </div>

                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {hub.routeLabel}
                    </p>

                    <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      {hub.description}
                    </p>

                    <div className="mt-5 border-t border-zinc-800 pt-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                        Pincodes Covered:
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {hub.pincodes.map((pin) => (
                          <span
                            key={pin}
                            className="rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-xs font-bold text-yellow-300"
                          >
                            {pin}
                          </span>
                        ))}
                      </div>

                      <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                        Key Areas:
                      </p>
                      <p className="mt-1 text-xs text-zinc-300">
                        {hub.keyAreas}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-zinc-800/80 pt-4">
                    <Link
                      href={`/contact?area=${encodeURIComponent(hub.name)}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-yellow-400 transition hover:text-yellow-300"
                    >
                      <span>View Hub Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={orderHref}
                      target={orderHref.startsWith("http") ? "_blank" : undefined}
                      rel={
                        orderHref.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-yellow-400 px-4 py-2 text-xs font-extrabold text-zinc-950 transition hover:bg-yellow-300"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Order Here
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
