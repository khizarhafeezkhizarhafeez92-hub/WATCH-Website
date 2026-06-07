"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";

const REVIEWS = [
  {
    id: 1,
    name: "Ahmed K.",
    location: "Lahore",
    text: "Exceptional quality and fast delivery. My Rolex-style watch looks and feels premium. Will buy again.",
    rating: 5,
    avatar: "/home-watches/daniel-klein-spec.png",
  },
  {
    id: 2,
    name: "Sara M.",
    location: "Karachi",
    text: "Beautiful timepiece! The packaging was luxurious and the watch exceeded my expectations. Highly recommend.",
    rating: 5,
    avatar: "/home-watches/christophin-rose-gold.png",
  },
  {
    id: 3,
    name: "Hassan R.",
    location: "Islamabad",
    text: "Best watch purchase I have made. Customer service was outstanding and the 2-year warranty gives peace of mind.",
    rating: 5,
    avatar: "/home-watches/rolex-explorer.png",
  },
];

function StarDisplay({ value }: { value: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${value} stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= value ? "text-amber-400" : "text-zinc-500"}>★</span>
      ))}
    </div>
  );
}

export function CustomerReviewsSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const sectionBg = "theme-bg-page";
  const headingText = "theme-text";
  const cardBg = "theme-card-bg border theme-border";
  const mutedText = isDark ? "text-zinc-400" : "text-zinc-600";

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % REVIEWS.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className={`w-full py-14 md:py-18 px-4 border-t theme-border ${sectionBg} transition-colors overflow-hidden`} aria-label="Customer reviews">
      <div className="max-w-4xl mx-auto">
        <h2 className={`text-2xl md:text-3xl font-bold ${headingText} text-center mb-2`}>
          What Our Customers Say
        </h2>
        <p className={`text-center ${mutedText} mb-10 max-w-xl mx-auto`}>
          Trusted by watch enthusiasts across Pakistan.
        </p>
        <div className="relative min-h-[220px]">
          {REVIEWS.map((r, i) => (
            <article
              key={r.id}
              className={`absolute inset-0 rounded-xl border ${cardBg} p-6 flex flex-col transition-all duration-500 ease-out ${
                i === index ? "opacity-100 translate-x-0" : i < index ? "opacity-0 -translate-x-full" : "opacity-0 translate-x-full"
              }`}
              style={{ pointerEvents: i === index ? "auto" : "none" }}
            >
              <StarDisplay value={r.rating} />
              <p className={`mt-3 mb-4 text-sm ${mutedText} flex-1`}>{r.text}</p>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-zinc-600 flex-shrink-0">
                  <Image src={r.avatar} alt="" fill className="object-cover" sizes="40px" />
                </div>
                <div>
                  <p className={`font-semibold ${headingText} text-sm`}>{r.name}</p>
                  <p className={`text-xs ${mutedText}`}>{r.location}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="flex justify-center gap-2 mt-6">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? (isDark ? "bg-amber-500 w-8" : "bg-zinc-900 w-8") : isDark ? "bg-zinc-600 w-2 hover:bg-zinc-500" : "bg-zinc-300 w-2 hover:bg-zinc-400"
              }`}
              aria-label={`View review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
