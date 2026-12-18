import type { Metadata } from "next";
import Link from "next/link";
import type { Graph } from "schema-dts";
import {
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { buildWhatsAppUrl, SEO_CONFIG } from "@/config/seo";
import { CHENNAI_HUBS } from "@/data/content";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { ContactFormClient } from "@/components/sections/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact Vape Shop Chennai | WhatsApp Express Order & Support",
  description:
    "Contact Vape Shop Chennai for stock checks, QR verification help, and 30–60 minute express delivery across T. Nagar, Anna Nagar, Adyar, Velachery & OMR.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Vape Shop Chennai | Same-Day Dispatch Desk",
    description:
      "Reach our Chennai dispatch desk on WhatsApp for 30–60 minute express vape delivery.",
    url: "/contact",
    siteName: SEO_CONFIG.brandName,
    locale: SEO_CONFIG.locale,
    type: "website",
  },
};

export default function ContactPage() {
  const pageUrl = `${SEO_CONFIG.siteUrl}/contact`;
  const waText = "Hi Vape Shop Chennai, I want to check stock and place an express order.";
  const whatsappHref = buildWhatsAppUrl(waText);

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
            name: "Contact",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}/#contactpage`,
        url: pageUrl,
        name: "Contact Vape Shop Chennai",
        description:
          "Express WhatsApp dispatch desk and Chennai locality support.",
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
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/35 bg-yellow-400/10 px-3.5 py-1.5 text-xs font-semibold text-yellow-400">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Same-Day Chennai Support
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Contact{" "}
              <span className="text-yellow-400">Vape Shop Chennai</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Need help choosing a device, checking stock in your Chennai
              locality, or verifying a product QR code? Reach our local dispatch
              desk directly.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Info Cards */}
            <div className="space-y-5 lg:col-span-5">
              {/* WhatsApp Express Desk */}
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6">
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-white">
                  <MessageCircle
                    className="h-5 w-5 text-yellow-400"
                    aria-hidden="true"
                  />
                  WhatsApp Express Desk
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  Fastest way to confirm stock, flavor availability, and 30–60
                  minute rider dispatch in Chennai.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    data-whatsapp-link=""
                    data-whatsapp-text={waText}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-4 py-2.5 text-xs font-extrabold text-zinc-950 transition hover:bg-yellow-300"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                  <a
                    href={`tel:${SEO_CONFIG.businessPhone}`}
                    data-phone-link=""
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-xs font-bold text-zinc-200 hover:border-yellow-400/60 hover:text-yellow-400"
                  >
                    <Phone className="h-3.5 w-3.5 text-yellow-400" aria-hidden="true" />
                    <span data-phone="">{SEO_CONFIG.displayPhone}</span>
                  </a>
                </div>
                <p className="mt-3 text-xs text-zinc-400">
                  Direct Helpline:{" "}
                  <strong className="text-white" data-phone="">
                    {SEO_CONFIG.displayPhone}
                  </strong>
                </p>
              </div>

              {/* Chennai Service Coverage */}
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6">
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-white">
                  <MapPin
                    className="h-5 w-5 text-yellow-400"
                    aria-hidden="true"
                  />
                  Chennai Service Coverage
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {CHENNAI_HUBS.slice(0, 8)
                    .map((h) => h.name)
                    .join(", ")}{" "}
                  &amp; more.
                </p>
                <Link
                  href="/locations"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-yellow-400 hover:text-yellow-300"
                >
                  View all {CHENNAI_HUBS.length} Chennai hubs →
                </Link>
              </div>

              {/* Dispatch & Authenticity */}
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6">
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-white">
                  <Clock
                    className="h-5 w-5 text-yellow-400"
                    aria-hidden="true"
                  />
                  Dispatch &amp; Authenticity
                </h2>
                <ul className="mt-3 space-y-2 text-xs text-zinc-300 sm:text-sm">
                  <li className="flex items-start gap-2">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400"
                      aria-hidden="true"
                    />
                    <span>
                      Same-day discreet unbranded packaging with QR-verified
                      original stock
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400"
                      aria-hidden="true"
                    />
                    <span>Operating Hours: {SEO_CONFIG.deliveryHours}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7">
              <ContactFormClient />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
