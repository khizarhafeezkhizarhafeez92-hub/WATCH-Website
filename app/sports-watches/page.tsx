"use client";

import { useTheme } from "../context/ThemeContext";
import { ProductCard } from "../components/ProductCard";

const SPORTS_WATCHES = [
  { id: 30, name: "New Sport Watch — Army Green Digital", price: "Rs 45,000", img: "/sports-watches/sport-1.png" },
  { id: 31, name: "SKMEI Sport Watch — Black Silver", price: "Rs 35,000", img: "/sports-watches/sport-2.png" },
  { id: 32, name: "Casio G-Shock Red — 20BAR Water Resistant", price: "Rs 55,000", img: "/sports-watches/sport-3.png" },
  { id: 33, name: "Black Digital Sport Watch — Compass", price: "Rs 42,000", img: "/sports-watches/sport-4.png" },
  { id: 34, name: "Tactical Sport Watch — 5.11 Black", price: "Rs 48,000", img: "/sports-watches/sport-5.png" },
  { id: 35, name: "Triple Sensor Sport Watch — Teal Accent", price: "Rs 52,000", img: "/sports-watches/sport-6.png" },
  { id: 36, name: "SKMEI Sport Watch — Blue Accent Water Resist", price: "Rs 38,000", img: "/sports-watches/sport-7.png" },
];

const LUXURY_SPORTS = [
  { id: 40, name: "Garmin Fenix — Premium Sports Smartwatch", price: "Rs 95,000", img: "/sports-watches/luxury-sport-1.png" },
  { id: 41, name: "Olive Green Digital Sport Watch — Compass", price: "Rs 38,000", img: "/sports-watches/luxury-sport-2.png" },
  { id: 42, name: "Gold Skeleton Smartwatch — Mechanical Style", price: "Rs 125,000", img: "/sports-watches/luxury-sport-3.png" },
  { id: 43, name: "SKMEI Square — 50M Water Resistant", price: "Rs 32,000", img: "/sports-watches/luxury-sport-4.png" },
  { id: 44, name: "Silver Chronograph — Metal Bracelet", price: "Rs 78,000", img: "/sports-watches/luxury-sport-5.png" },
  { id: 45, name: "Black Analog-Digital — 10BAR Chrono", price: "Rs 58,000", img: "/sports-watches/luxury-sport-6.png" },
];

const MORE_WATCHES = [
  { id: 50, name: "Carlington Sport — Alarm Chrono Dual Time", price: "Rs 44,000", img: "/sports-watches/more-watch-1.png" },
  { id: 51, name: "KING-V Red — Water Resistant Sport", price: "Rs 36,000", img: "/sports-watches/more-watch-2.png" },
  { id: 52, name: "Black Sports Smartwatch — Heart Rate", price: "Rs 62,000", img: "/sports-watches/more-watch-3.png" },
  { id: 53, name: "Sport Watch — Green Digital Display", price: "Rs 34,000", img: "/sports-watches/more-watch-4.png" },
  { id: 54, name: "Dual Sport — White & Black Fitness", price: "Rs 48,000", img: "/sports-watches/more-watch-5.png" },
];

export default function SportsWatchesPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const bg = "theme-bg-page theme-text";
  const text = "theme-text";
  const textMuted = isDark ? "text-zinc-400" : "text-zinc-600";

  return (
    <div className={`${bg} min-h-full py-10 px-4 md:px-6 transition-colors`}>
      <div className="max-w-7xl mx-auto">
        <h1 className={`text-3xl md:text-4xl font-bold ${text} mb-2`}>Sports Watches</h1>
        <p className={`${textMuted} max-w-2xl mb-10`}>
          Diver, chronograph and sport-style timepieces. Built for activity and everyday wear.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {SPORTS_WATCHES.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <h2 className={`text-2xl md:text-3xl font-bold ${text} mt-16 mb-6`}>Luxury Sports</h2>
        <p className={`${textMuted} max-w-2xl mb-8`}>
          Premium sport timepieces combining durability with refined design.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {LUXURY_SPORTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <h2 className={`text-2xl md:text-3xl font-bold ${text} mt-16 mb-6`}>More Watches</h2>
        <p className={`${textMuted} max-w-2xl mb-8`}>
          More sport and fitness timepieces for every activity.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {MORE_WATCHES.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
