"use client";

import { useTheme } from "../context/ThemeContext";
import { ProductCard } from "../components/ProductCard";

const NEW_ARRIVALS = [
  { id: 19, name: "Daniel Klein 46mm Blue Dial Diver — Metallic Case & Strap", price: "Rs 125,000", img: "/home-watches/daniel-klein-spec.png" },
  { id: 20, name: "Daniel Klein Blue Dial Two-Tone Stainless Steel", price: "Rs 145,000", img: "/home-watches/daniel-klein-blue.png" },
  { id: 21, name: "Daniel Klein Jubilee Blue Dial Silver-Tone", price: "Rs 98,000", img: "/home-watches/daniel-klein-wrist.png" },
  { id: 22, name: "Christophin Rose Gold 37mm Quartz Ladies Watch", price: "Rs 185,000", img: "/home-watches/christophin-rose-gold.png" },
  { id: 23, name: "Rolex President 18K Yellow Gold Day-Date", price: "Rs 4,250,000", img: "/home-watches/rolex-president.png" },
  { id: 24, name: "Rolex Oyster Perpetual Explorer", price: "Rs 2,850,000", img: "/home-watches/rolex-explorer.png" },
  { id: 25, name: "Two-Tone Champagne Dial Roman Numeral Automatic", price: "Rs 1,250,000", img: "/home-watches/two-tone-roman.png" },
];

export default function NewArrivalsPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const bg = "theme-bg-page theme-text";
  const text = "theme-text";
  const textMuted = isDark ? "text-zinc-400" : "text-zinc-600";

  return (
    <div className={`${bg} min-h-full py-10 px-4 md:px-6 transition-colors`}>
      <div className="max-w-7xl mx-auto">
        <h1 className={`text-3xl md:text-4xl font-bold ${text} mb-2`}>New Arrivals</h1>
        <p className={`${textMuted} max-w-2xl mb-10`}>
          Latest luxury and lifestyle timepieces. Daniel Klein, Rolex, Christophin and more.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {NEW_ARRIVALS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
