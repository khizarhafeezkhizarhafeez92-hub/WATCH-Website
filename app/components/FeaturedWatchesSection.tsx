"use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";

const FEATURED_PRODUCTS = [
  { id: 1, name: "Luxury Diamond Horse Head Skeleton Watch", oldPrice: "Rs 2,200,000", price: "Rs 1,850,000", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80", rating: 4.8, discount: 16 },
  { id: 2, name: "Audemars Piguet Royal Oak Offshore Black", oldPrice: "Rs 2,950,000", price: "Rs 2,450,000", img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80", rating: 4.9, discount: 20 },
  { id: 3, name: "Audemars Piguet Royal Oak Frosted Iced", oldPrice: "Rs 3,900,000", price: "Rs 3,250,000", img: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80", rating: 4.7, discount: 17 },
  { id: 1, name: "Daniel Klein 46mm Blue Dial Diver", oldPrice: "Rs 145,000", price: "Rs 125,000", img: "/home-watches/daniel-klein-spec.png", rating: 4.8, discount: 14 },
  { id: 2, name: "Rolex President Day-Date", oldPrice: "Rs 5,100,000", price: "Rs 4,250,000", img: "/home-watches/rolex-president.png", rating: 5, discount: 17 },
  { id: 3, name: "Christophin Rose Gold 37mm", oldPrice: "Rs 218,000", price: "Rs 185,000", img: "/home-watches/christophin-rose-gold.png", rating: 4.6, discount: 15 },
];

function StarRating({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return (
    <div className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: full }).map((_, i) => (
        <span key={`f-${i}`} className="text-amber-400">★</span>
      ))}
      {half ? <span className="text-amber-400 opacity-80">★</span> : null}
      {Array.from({ length: empty }).map((_, i) => (
        <span key={`e-${i}`} className="text-zinc-500">★</span>
      ))}
    </div>
  );
}

type CardProps = {
  id: number;
  name: string;
  oldPrice: string;
  price: string;
  img: string;
  rating: number;
  discount: number;
};

function ProductCard({ id, name, oldPrice, price, img, rating, discount }: CardProps) {
  const { theme } = useTheme();
  const { addToCart, triggerCartPulse } = useCart();
  const isDark = theme === "dark";
  const cardBg = "theme-card-bg border theme-border";
  const titleCl = "theme-text";

  const handleAddToCart = () => {
    addToCart({ id, name, price, img });
    triggerCartPulse();
  };

  return (
    <article className={`group rounded-xl border overflow-hidden ${cardBg} hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300`}>
      <Link href={`/product/${id}`} className="block relative aspect-square overflow-hidden theme-image-bg">
        <span className="absolute top-3 left-3 z-10 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-md">
          -{discount}%
        </span>
        <Image
          src={img}
          alt={name}
          fill
          className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      </Link>
      <div className="p-4">
        <h3 className={`font-semibold ${titleCl} text-sm md:text-base line-clamp-2 min-h-[2.5rem] mb-1`}>
          <Link href={`/product/${id}`} className="hover:underline">{name}</Link>
        </h3>
        <div className="flex items-center gap-2 mb-2">
          <StarRating value={rating} />
          <span className="text-zinc-500 text-xs">{rating}</span>
        </div>
        <div className="flex items-baseline gap-2 mb-3 flex-wrap">
          <span className="text-zinc-500 line-through text-sm">{oldPrice}</span>
          <span className="text-amber-400 font-bold text-lg">{price}</span>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/product/${id}`}
            className="flex-1 text-center rounded-lg py-2 px-3 text-sm font-medium btn-product-white transition-colors"
          >
            Quick View
          </Link>
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 rounded-lg py-2 px-3 text-sm font-semibold btn-brand"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export function FeaturedWatchesSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const sectionBg = "theme-bg-page";
  const headingText = "theme-text";
  const borderCl = "theme-border";

  return (
    <section className={`w-full py-14 md:py-18 px-4 border-t ${borderCl} ${sectionBg} transition-colors`} aria-label="Featured products">
      <div className="max-w-7xl mx-auto">
        <h2 className={`text-2xl md:text-3xl font-bold ${headingText} text-center mb-2`}>
          Featured Products
        </h2>
        <p className="text-center theme-text-muted mb-10 max-w-xl mx-auto">
          Handpicked timepieces with exclusive offers.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {FEATURED_PRODUCTS.map((w, i) => (
            <ProductCard
              key={`feat-${i}`}
              id={w.id}
              name={w.name}
              oldPrice={w.oldPrice}
              price={w.price}
              img={w.img}
              rating={w.rating}
              discount={w.discount}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
