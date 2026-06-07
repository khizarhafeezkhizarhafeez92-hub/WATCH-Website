"use client";

import Link from "next/link";
import Image from "next/image";
import { useTheme } from "../context/ThemeContext";

const BRANDS = [
  { id: "rolex", name: "Rolex", href: "/mens-watches", logo: "/brands/brand-1.png" },
  { id: "omega", name: "Omega", href: "/mens-watches", logo: "/brands/brand-2.png" },
  { id: "tag-heuer", name: "TAG Heuer", href: "/mens-watches", logo: "/brands/brand-3.png" },
  { id: "patek", name: "Patek Philippe", href: "/mens-watches", logo: "/brands/brand-4.png" },
];

export function FeaturedBrandSlider() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const sectionBg = "theme-bg-page";
  const headingText = "theme-text";
  const cardBg = "theme-card-bg border theme-border";
  const glowClass = "hover:shadow-[0_0_30px_rgba(245,158,11,0.35)] hover:border-amber-500/40";

  return (
    <section className={`w-full py-14 md:py-18 px-4 ${sectionBg} transition-colors`} aria-label="Featured brands">
      <div className="max-w-7xl mx-auto">
        <h2 className={`text-2xl md:text-3xl font-bold ${headingText} text-center mb-10`}>
          Featured Brands
        </h2>
        <div className="flex overflow-x-auto gap-6 pb-2 scroll-smooth snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-4 md:overflow-visible">
          {BRANDS.map((brand) => (
            <Link
              key={brand.id}
              href={brand.href}
              className={`flex-shrink-0 w-40 sm:w-48 snap-center rounded-xl border ${cardBg} p-6 flex flex-col items-center justify-center gap-3 hover:scale-[1.03] transition-all duration-300 ${glowClass}`}
            >
              <div className="relative w-20 h-20 md:w-28 md:h-28">
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  fill
                  className="object-contain"
                  sizes="112px"
                />
              </div>
              <span className="font-semibold text-sm md:text-base theme-text">
                {brand.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
