"use client";

import { useState } from "react";
import { ArrowRight, MapPin, Sparkles, Truck } from "lucide-react";
import { DELIVERY_ZONES } from "@/config/seo";

export function HeroSection() {
  const [selectedZone, setSelectedZone] = useState<string>(
    DELIVERY_ZONES[DELIVERY_ZONES.length - 1].name
  );

  const activeZone =
    DELIVERY_ZONES.find((z) => z.name === selectedZone) ?? DELIVERY_ZONES[0];

  return (
    <section
      id="top"
      className="border-b border-zinc-800/80 bg-zinc-950 py-7 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Top Grid */}
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/35 bg-yellow-400/10 px-3 py-1 text-xs font-semibold text-yellow-300">
              <span
                className="h-2 w-2 rounded-full bg-yellow-400"
                aria-hidden="true"
              />
              <span>100% Genuine Vape Shop</span>
              <span className="text-zinc-500">•</span>
              <span className="text-yellow-400">Chennai Express Hub</span>
            </div>

            <h1 className="mt-3.5 text-2xl font-black tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Vape Shop Chennai —{" "}
              <span className="text-yellow-400">#1 Authentic Store</span> &amp;
              30-Min Fast Delivery
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Looking for a verified{" "}
              <strong className="font-semibold text-white">
                vape shop in Chennai
              </strong>
              ? Get 100% genuine disposable vapes (Elf Bar, Lost Mary, iGET,
              Nasty Bolt), refillable pod kits (Caliburn, Vaporesso), coils, and
              premium imported nicotine salts delivered within 30–60 minutes
              across all Chennai neighborhoods.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-extrabold text-zinc-950 shadow-[0_0_20px_rgba(250,204,21,0.25)] transition hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Explore Bestsellers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#locations"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-bold text-zinc-100 transition hover:border-yellow-400/60 hover:text-yellow-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
              >
                <Truck className="h-4 w-4 text-yellow-400" aria-hidden="true" />
                Delivery Zones
              </a>
            </div>
          </div>

          {/* Right Stats Cards */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:col-span-5">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/90 px-3 py-3.5 text-center shadow-lg sm:px-4 sm:py-4">
              <p className="whitespace-nowrap text-xl font-black text-yellow-400 sm:text-2xl">
                100%
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-zinc-300 sm:text-xs">
                Authentic
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/90 px-3 py-3.5 text-center shadow-lg sm:px-4 sm:py-4">
              <p className="whitespace-nowrap text-xl font-black text-white sm:text-2xl">
                30-60m
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-zinc-300 sm:text-xs">
                CHN Delivery
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/90 px-3 py-3.5 text-center shadow-lg sm:px-4 sm:py-4">
              <p className="whitespace-nowrap text-xl font-black text-yellow-400 sm:text-2xl">
                21+
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-zinc-300 sm:text-xs">
                QR Verified
              </p>
            </div>
          </div>
        </div>

        {/* Express 30-60 Minutes Coverage */}
        <div
          id="locations"
          className="mt-7 border-t border-zinc-800/80 pt-6"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-400">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Express 30-60 Minutes Coverage
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
                Same-Day Delivery Across Chennai Neighborhoods
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-300">
                ETA for <strong className="text-yellow-400">{activeZone.name}</strong>:{" "}
                ~{activeZone.etaMinutes} mins
              </span>
              <a
                href="#contact"
                className="rounded-lg bg-yellow-400 px-4 py-2 text-xs font-extrabold text-zinc-950 transition hover:bg-yellow-300"
              >
                Check My Area
              </a>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {DELIVERY_ZONES.map((zone) => {
              const isSelected = zone.name === selectedZone;
              return (
                <button
                  key={zone.slug}
                  type="button"
                  onClick={() => setSelectedZone(zone.name)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 ${
                    isSelected
                      ? "border-yellow-400 bg-yellow-400/15 text-yellow-300 shadow-[0_0_14px_rgba(250,204,21,0.18)]"
                      : "border-zinc-800 bg-zinc-900/90 text-zinc-300 hover:border-yellow-400/40 hover:text-white"
                  }`}
                >
                  <MapPin
                    className={`h-3 w-3 ${
                      isSelected ? "text-yellow-400" : "text-zinc-500"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{zone.name}</span>
                  <span className="text-zinc-500">({zone.etaMinutes})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
