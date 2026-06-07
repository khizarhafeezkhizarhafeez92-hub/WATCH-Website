"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const BANNER_IMG = "/home-watches/daniel-klein-spec.png";

function getEndTime() {
  if (typeof window === "undefined") return Date.now() + 48 * 60 * 60 * 1000;
  const key = "special-offer-banner-end";
  let stored = sessionStorage.getItem(key);
  if (stored) return parseInt(stored, 10);
  const end = Date.now() + 48 * 60 * 60 * 1000;
  sessionStorage.setItem(key, String(end));
  return end;
}

function formatTime(ms: number) {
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

export function SpecialOfferSection() {
  const [endTime, setEndTime] = useState<number | null>(null);
  const [left, setLeft] = useState(0);

  useEffect(() => {
    const end = getEndTime();
    setEndTime(end);
    setLeft(end - Date.now());
    const t = setInterval(() => setLeft(getEndTime() - Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const [h, m, s] = formatTime(left);

  return (
    <section className="relative w-full py-12 md:py-16 px-4 overflow-hidden bg-blue-black-mix border-y border-blue-500/25" aria-labelledby="special-offer-heading">
      <div className="absolute inset-0 bg-gradient-to-r from-amber-950/30 via-transparent to-amber-950/20 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden theme-image-bg border border-blue-500/25">
            <Image
              src={BANNER_IMG}
              alt="Special offer watch"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="text-center lg:text-left">
            <h2 id="special-offer-heading" className="text-3xl md:text-4xl font-bold text-white mb-2">
              Limited Time Offer
            </h2>
            <p className="text-amber-400 text-2xl md:text-3xl font-bold mb-4">
              Up to 40% Off
            </p>
            <p className="text-zinc-400 mb-6">
              Premium watches at exclusive prices. Offer ends soon.
            </p>
            {endTime != null && (
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-6">
                <span className="text-zinc-500 text-sm uppercase tracking-wider">Ends in</span>
                <span className="inline-flex gap-1 tabular-nums">
                  <span className="bg-zinc-800 text-amber-400 font-mono font-bold px-3 py-2 rounded-lg text-lg">{h}</span>
                  <span className="text-amber-500/80">:</span>
                  <span className="bg-zinc-800 text-amber-400 font-mono font-bold px-3 py-2 rounded-lg text-lg">{m}</span>
                  <span className="text-amber-500/80">:</span>
                  <span className="bg-zinc-800 text-amber-400 font-mono font-bold px-3 py-2 rounded-lg text-lg">{s}</span>
                </span>
              </div>
            )}
            <Link
              href="/special-offers"
              className="inline-flex items-center justify-center rounded-xl py-4 px-8 text-base font-semibold btn-brand hover:scale-105 active:scale-[0.98] transition-all duration-200"
            >
              Buy Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
