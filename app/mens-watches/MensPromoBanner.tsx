"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

function getEndTime() {
  if (typeof window === "undefined") return Date.now() + 72 * 60 * 60 * 1000;
  const key = "mens-promo-end";
  const stored = sessionStorage.getItem(key);
  if (stored) return parseInt(stored, 10);
  const end = Date.now() + 72 * 60 * 60 * 1000;
  sessionStorage.setItem(key, String(end));
  return end;
}

function formatTime(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [String(h).padStart(2, "0"), String(m).padStart(2, "0"), String(s).padStart(2, "0")];
}

export function MensPromoBanner() {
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
    <section className="relative w-full py-12 md:py-16 px-4 overflow-hidden bg-gradient-to-r from-zinc-900 via-amber-950/30 to-zinc-900 border-y border-amber-500/20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          Exclusive Men&apos;s Edition – Limited Time Offer
        </h2>
        {endTime != null && (
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-amber-400/90 text-sm uppercase tracking-wider">Ends in</span>
            <span className="inline-flex gap-1.5 tabular-nums">
              <span className="bg-zinc-800 text-amber-400 font-mono font-bold px-3 py-2 rounded-lg">{h}</span>
              <span className="text-amber-500/80">:</span>
              <span className="bg-zinc-800 text-amber-400 font-mono font-bold px-3 py-2 rounded-lg">{m}</span>
              <span className="text-amber-500/80">:</span>
              <span className="bg-zinc-800 text-amber-400 font-mono font-bold px-3 py-2 rounded-lg">{s}</span>
            </span>
          </div>
        )}
        <Link
          href="/special-offers"
          className="inline-flex items-center justify-center rounded-xl py-4 px-8 text-base font-semibold btn-brand hover:scale-105 active:scale-[0.98] transition-all duration-200"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
