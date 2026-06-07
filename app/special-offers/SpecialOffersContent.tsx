"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { SpecialOfferCard } from "./SpecialOfferCard";

const OFFERS = [
  {
    id: 60,
    name: "Daniel Klein 46mm Blue Dial Diver",
    originalPrice: "Rs 125,000",
    salePrice: "Rs 87,500",
    discountPercent: 30,
    img: "/home-watches/daniel-klein-spec.png",
  },
  {
    id: 61,
    name: "Chronograph Sports Watch — Silver",
    originalPrice: "Rs 95,000",
    salePrice: "Rs 66,500",
    discountPercent: 30,
    img: "/home-watches/daniel-klein-wrist.png",
  },
  {
    id: 62,
    name: "Diver Automatic 200m Water Resistant",
    originalPrice: "Rs 185,000",
    salePrice: "Rs 129,500",
    discountPercent: 30,
    img: "/home-watches/christophin-rose-gold.png",
  },
];

function getOfferEndTime() {
  if (typeof window === "undefined") return Date.now() + 72 * 60 * 60 * 1000;
  const key = "special-offer-end";
  let stored = sessionStorage.getItem(key);
  if (stored) return parseInt(stored, 10);
  const end = Date.now() + 72 * 60 * 60 * 1000;
  sessionStorage.setItem(key, String(end));
  return end;
}

function formatBannerTime(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function SpecialOffersContent() {
  const [bannerEnd, setBannerEnd] = useState<number | null>(null);
  const [bannerLeft, setBannerLeft] = useState(0);

  useEffect(() => {
    const end = getOfferEndTime();
    setBannerEnd(end);
    setBannerLeft(end - Date.now());
    const t = setInterval(() => setBannerLeft(getOfferEndTime() - Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const countdownEnd = bannerEnd ?? undefined;

  return (
    <div className="min-h-screen">
      {/* Flash Sale countdown banner */}
      <div className="bg-gradient-to-r from-amber-900/95 via-amber-800 to-amber-900/95 text-white py-3 px-4 text-center border-b border-amber-600/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-4 gap-y-2">
          <span className="uppercase tracking-widest font-semibold text-amber-200">
            🔥 Flash Sale — Limited Time
          </span>
          {bannerEnd != null && (
            <span className="inline-flex items-center gap-2 tabular-nums font-mono font-bold text-amber-100">
              <span className="text-amber-300/90 text-xs uppercase tracking-wider">Ends in</span>
              {formatBannerTime(bannerLeft)}
            </span>
          )}
          <Link
            href="#offers"
            className="underline underline-offset-2 hover:no-underline font-semibold text-amber-200 hover:text-white transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </div>

      {/* Main section: dark luxury background with subtle texture */}
      <section
        className="relative w-full py-16 md:py-20 px-4 md:px-6 overflow-hidden bg-blue-black-mix"
        aria-labelledby="special-offers-heading"
      >
        {/* Subtle gold glow at top */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(180,140,60,0.08) 0%, transparent 55%)",
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Gold gradient heading */}
          <h1
            id="special-offers-heading"
            className="text-4xl md:text-5xl font-bold text-center mb-3 bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-600 drop-shadow-sm"
          >
            Special Offers
          </h1>
          <p className="text-zinc-400 text-center text-lg md:text-xl max-w-2xl mx-auto mb-4">
            Limited Time Deals on Premium Watches
          </p>

          {/* Buy 1 Get 1 badge */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-5 py-2.5">
              <span className="text-amber-400 font-semibold">🎁 Buy 1 Get 1</span>
              <span className="text-zinc-400 text-sm">on selected straps &amp; accessories</span>
            </div>
          </div>

          {/* 3 offer cards - responsive grid */}
          <div
            id="offers"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          >
            {OFFERS.map((offer) => (
              <SpecialOfferCard
                key={offer.id}
                id={offer.id}
                name={offer.name}
                originalPrice={offer.originalPrice}
                salePrice={offer.salePrice}
                discountPercent={offer.discountPercent}
                img={offer.img}
                countdownEnd={countdownEnd}
              />
            ))}
          </div>

          {/* Glowing CTA */}
          <div className="mt-14 text-center">
            <Link
              href="/mens-watches"
              className="inline-block rounded-xl py-4 px-8 text-base font-semibold btn-brand hover:scale-105 active:scale-[0.98] transition-all duration-200"
            >
              Shop All Watches
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
