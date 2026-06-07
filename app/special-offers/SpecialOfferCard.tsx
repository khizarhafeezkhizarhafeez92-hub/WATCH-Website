"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "../context/CartContext";

type SpecialOfferCardProps = {
  id: number;
  name: string;
  originalPrice: string;
  salePrice: string;
  discountPercent: number;
  img: string;
  countdownEnd?: number; // optional: timestamp ms when offer ends
};

function formatCountdown(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [
    String(h).padStart(2, "0"),
    String(m).padStart(2, "0"),
    String(s).padStart(2, "0"),
  ];
}

export function SpecialOfferCard({
  id,
  name,
  originalPrice,
  salePrice,
  discountPercent,
  img,
  countdownEnd,
}: SpecialOfferCardProps) {
  const { addToCart, triggerCartPulse } = useCart();
  const [countdown, setCountdown] = useState<number | null>(null);

  const cartItem = useCallback(
    () => ({ id, name, price: salePrice, img }),
    [id, name, salePrice, img]
  );

  useEffect(() => {
    if (countdownEnd == null) return;
    const tick = () => setCountdown(countdownEnd - Date.now());
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [countdownEnd]);

  const handleAddToCart = useCallback(() => {
    addToCart(cartItem());
    triggerCartPulse();
  }, [addToCart, triggerCartPulse, cartItem]);

  const handleBuyNow = useCallback(() => {
    addToCart(cartItem());
    triggerCartPulse();
  }, [addToCart, triggerCartPulse, cartItem]);

  const [h, m, s] = countdown != null ? formatCountdown(countdown) : ["00", "00", "00"];
  const showCountdown = countdownEnd != null && countdown != null && countdown > 0;

  return (
    <article className="group relative theme-card-bg rounded-2xl overflow-hidden border border-blue-500/25 shadow-xl hover:shadow-2xl hover:border-blue-500/40 transition-all duration-500 hover:-translate-y-1">
      {/* Discount badge - animated */}
      <div className="absolute top-4 right-4 z-10">
        <span className="inline-flex items-center justify-center bg-gradient-to-br from-red-600 to-red-700 text-white text-sm font-bold px-3 py-1.5 rounded-lg shadow-lg animate-pulse border border-red-400/50">
          -{discountPercent}%
        </span>
      </div>

      {/* Image with hover zoom */}
      <div className="relative aspect-square overflow-hidden theme-image-bg">
        <Image
          src={img}
          alt={name}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-white text-lg mb-3 line-clamp-2 min-h-[3.5rem]">
          {name}
        </h3>

        {/* Prices */}
        <div className="flex items-baseline gap-3 mb-3 flex-wrap">
          <span className="text-zinc-500 line-through text-base">{originalPrice}</span>
          <span className="text-red-400 font-bold text-xl">{salePrice}</span>
        </div>

        {/* Countdown */}
        {showCountdown && (
          <div className="flex items-center gap-1.5 mb-4">
            <span className="text-amber-400/90 text-xs font-medium uppercase tracking-wider">
              Ends in
            </span>
            <span className="inline-flex gap-1 tabular-nums">
              <span className="bg-zinc-800 text-amber-400 font-mono font-bold px-2 py-1 rounded text-sm">
                {h}
              </span>
              <span className="text-amber-500/80">:</span>
              <span className="bg-zinc-800 text-amber-400 font-mono font-bold px-2 py-1 rounded text-sm">
                {m}
              </span>
              <span className="text-amber-500/80">:</span>
              <span className="bg-zinc-800 text-amber-400 font-mono font-bold px-2 py-1 rounded text-sm">
                {s}
              </span>
            </span>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={handleBuyNow}
            className="w-full rounded-xl py-3 px-4 text-sm font-semibold btn-brand hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            Buy Now
          </button>
          <button
            type="button"
            onClick={handleAddToCart}
            className="w-full rounded-xl py-3 px-4 text-sm font-semibold btn-product-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
