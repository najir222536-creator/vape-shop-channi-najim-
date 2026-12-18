"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BannerSlide {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const DESKTOP_BANNERS: BannerSlide[] = [
  {
    src: "/IGET Premium Vape Showcase (1).png",
    alt: "iGET 10000 Puffs Authentic Disposable Vape Showcase — 30-Min Express Delivery in Chennai",
    width: 1983,
    height: 793,
  },
  {
    src: "/Premium VOOPOO Vaping Showcase.png",
    alt: "VOOPOO Argus and VMATE Authentic Pod Systems — Same-Day Vape Delivery in Chennai",
    width: 2120,
    height: 742,
  },
];

const MOBILE_BANNERS: BannerSlide[] = [
  {
    src: "/IGET Glossy Neon Product Showcase.png",
    alt: "iGET Glossy Neon Edition Disposable Vapes — 100% Original QR Verified in Chennai",
    width: 1111,
    height: 1416,
  },
  {
    src: "/VOOPOO Premium Vape Showcase.png",
    alt: "VOOPOO Premium Vape Kits and Pod Systems — Express Delivery Across Chennai",
    width: 1112,
    height: 1415,
  },
];

function BannerCarousel({
  slides,
  aspectClass,
  sizes,
  label,
}: {
  slides: BannerSlide[];
  aspectClass: string;
  sizes: string;
  label: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      className={`group relative w-full overflow-hidden rounded-2xl border border-yellow-400/35 bg-zinc-900 shadow-[0_0_40px_rgba(250,204,21,0.08)] ${aspectClass}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      {/* Slides */}
      <div
        className="flex h-full w-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div key={slide.src} className="relative h-full w-full shrink-0">
            <Image
              src={slide.src}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              priority={idx === 0}
              sizes={sizes}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Prev / Next Controls */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous banner"
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-yellow-400/40 bg-zinc-950/80 text-yellow-400 backdrop-blur-sm transition hover:bg-yellow-400 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next banner"
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-yellow-400/40 bg-zinc-950/80 text-yellow-400 backdrop-blur-sm transition hover:bg-yellow-400 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Dot Indicators */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/80 px-3 py-1.5 backdrop-blur-sm">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show banner ${idx + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`h-2 rounded-full transition-all ${
                    isActive
                      ? "w-6 bg-yellow-400"
                      : "w-2 bg-zinc-500 hover:bg-zinc-300"
                  }`}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export function HeroBannerSlot() {
  return (
    <section
      aria-label="Featured Store Banners"
      className="w-full border-b border-zinc-800/80 bg-zinc-950"
    >
      <div className="mx-auto max-w-7xl px-4 pt-5 pb-2 sm:px-6 lg:px-8">
        {/* Desktop Auto-Sliding Banner */}
        <div className="hidden md:block">
          <BannerCarousel
            slides={DESKTOP_BANNERS}
            aspectClass="aspect-[21/8]"
            sizes="(max-width: 1280px) 100vw, 1280px"
            label="Desktop Featured Vape Banners"
          />
        </div>

        {/* Mobile Auto-Sliding Banner */}
        <div className="block md:hidden">
          <BannerCarousel
            slides={MOBILE_BANNERS}
            aspectClass="aspect-[1112/1416]"
            sizes="100vw"
            label="Mobile Featured Vape Banners"
          />
        </div>
      </div>
    </section>
  );
}
