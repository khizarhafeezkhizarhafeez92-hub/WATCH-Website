"use client";

import Link from "next/link";
import Image from "next/image";
import { useTheme } from "../context/ThemeContext";

const CATEGORIES = [
  { id: "luxury", name: "Luxury Watches", href: "/mens-watches", img: "/home-watches/rolex-president.png" },
  { id: "sport", name: "Sport Watches", href: "/sports-watches", img: "/sports-watches/sport-1.png" },
  { id: "smart", name: "Smart Watches", href: "/mens-watches/smart-watches", img: "/sports-watches/luxury-sport-1.png" },
  { id: "vintage", name: "Vintage Watches", href: "/mens-watches", img: "/home-watches/two-tone-roman.png" },
];

export function CategoriesSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const sectionBg = "theme-bg-page";
  const headingText = "theme-text";
  const cardBg = "theme-card-bg border theme-border";

  return (
    <section className={`w-full py-14 md:py-18 px-4 ${sectionBg} transition-colors`} aria-label="Watch categories">
      <div className="max-w-7xl mx-auto">
        <h2 className={`text-2xl md:text-3xl font-bold ${headingText} text-center mb-10`}>
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className={`group relative rounded-2xl border overflow-hidden ${cardBg} hover:shadow-xl hover:scale-[1.02] transition-all duration-300`}
            >
              <div className="relative aspect-[4/3] overflow-hidden theme-image-bg">
                <Image
                  src={cat.img}
                  alt={cat.name}
                  fill
                  className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className={`absolute bottom-4 left-4 right-4 font-semibold text-lg ${headingText}`}>
                  {cat.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
