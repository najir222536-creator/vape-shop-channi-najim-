"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Menu, MessageCircle, X, Zap } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/seo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
  { label: "Brands", href: "/#brands" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappText = "Hi Vape Shop Chennai, I would like to place an express order.";
  const whatsappHref = buildWhatsAppUrl(whatsappText);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800/90 bg-zinc-950/95 backdrop-blur-md">
      {/* Top Announcement Bar */}
      <div className="border-b border-zinc-800/80 bg-zinc-950 px-4 py-2 text-center text-xs sm:text-sm">
        <p className="inline-flex items-center justify-center gap-2 text-zinc-300">
          <span
            className="h-2 w-2 rounded-full bg-yellow-400 shadow-[0_0_8px_#facc15]"
            aria-hidden="true"
          />
          <Zap className="h-3.5 w-3.5 text-yellow-400 shrink-0" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-white">
              Same Day Express Delivery in Chennai
            </strong>{" "}
            <span className="text-zinc-400">(Within 30-60 Mins)</span>{" "}
            <span className="text-yellow-400">•</span>{" "}
            <strong className="font-semibold text-yellow-400">
              100% Original Authentic
            </strong>
          </span>
        </p>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/#top"
          className="flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
        >
          <Image
            src="/logo-vape-shop-chennai.webp"
            alt="Vape Shop Chennai — 100% Authentic Vapes & 30-Min Express Delivery"
            width={800}
            height={266}
            priority
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-300 transition hover:text-yellow-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/locations"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-yellow-400/60 hover:text-white"
          >
            <MapPin className="h-3.5 w-3.5 text-yellow-400" aria-hidden="true" />
            Delivering to <strong className="text-yellow-400">Chennai</strong>
          </Link>
          <a
            href={whatsappHref}
            data-whatsapp-link=""
            data-whatsapp-text={whatsappText}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-bold text-zinc-950 shadow-[0_0_20px_rgba(250,204,21,0.25)] transition hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Order on WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-200 hover:border-yellow-400/50 hover:text-yellow-400 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-800 bg-zinc-950 px-4 py-4 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-900 hover:text-yellow-400"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={whatsappHref}
              data-whatsapp-link=""
              data-whatsapp-text={whatsappText}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-4 py-3 text-sm font-bold text-zinc-950"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
