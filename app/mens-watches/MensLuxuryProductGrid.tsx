"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Gucci G-Timeless Men's Watch", oldPrice: "Rs 19,500", price: "Rs 16,200", img: "/mens-watches/mens-1.png", rating: 4.8, discount: 17 },
  { id: 2, name: "Gucci G-Timeless 40mm Watch", oldPrice: "Rs 21,000", price: "Rs 17,500", img: "/mens-watches/mens-2.png", rating: 4.9, discount: 17 },
  { id: 3, name: "Gucci G-Timeless 40mm Black Dial", oldPrice: "Rs 22,000", price: "Rs 18,200", img: "/mens-watches/mens-3.png", rating: 4.7, discount: 17 },
  { id: 4, name: "Gucci G-Timeless 40mm Gold-Tone", oldPrice: "Rs 24,000", price: "Rs 19,800", img: "/mens-watches/mens-4.png", rating: 4.8, discount: 18 },
  { id: 5, name: "Gucci Timeless Black Dial Men's", oldPrice: "Rs 20,500", price: "Rs 16,900", img: "/mens-watches/mens-5.png", rating: 4.6, discount: 18 },
  { id: 6, name: "Gucci Interlocking G Stainless Steel", oldPrice: "Rs 26,000", price: "Rs 21,500", img: "/mens-watches/mens-6.png", rating: 4.9, discount: 17 },
  { id: 7, name: "Gucci G-Timeless Green Dial", oldPrice: "Rs 23,000", price: "Rs 18,900", img: "/mens-watches/mens-8.png", rating: 4.7, discount: 18 },
  { id: 8, name: "Gucci G-Timeless Quartz Blue Two-Tone", oldPrice: "Rs 24,500", price: "Rs 20,200", img: "/mens-watches/mens-9.png", rating: 4.8, discount: 18 },
  { id: 9, name: "Gucci G-Timeless Black Dial Two-Tone", oldPrice: "Rs 23,500", price: "Rs 19,500", img: "/mens-watches/mens-9.png", rating: 4.8, discount: 17 },
  { id: 10, name: "Versace Medusa Infinite Green Dial", oldPrice: "Rs 52,000", price: "Rs 42,500", img: "/mens-watches/mens-10.png", rating: 4.9, discount: 18 },
];

function StarRating({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return (
    <div className="flex items-center gap-0.5" aria-label={`${value} out of 5`}>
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

function HeartIcon({ filled }: { filled?: boolean }) {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function ProductCard({ product }: { product: typeof PRODUCTS[0] }) {
  const { addToCart, triggerCartPulse } = useCart();
  const [wishlisted, setWishlisted] = useState(false);

  const handleAddToCart = () => {
    addToCart({ id: product.id, name: product.name, price: product.price, img: product.img });
    triggerCartPulse();
  };

  return (
    <article className="group relative rounded-2xl theme-card-bg border border-blue-500/25 overflow-hidden hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-500/40 transition-all duration-300">
      <Link href={`/product/${product.id}`} className="block relative aspect-square overflow-hidden theme-image-bg">
        <span className="absolute top-3 left-3 z-10 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-md">
          -{product.discount}%
        </span>
        <button
          type="button"
          onClick={(e) => { e.preventDefault(); setWishlisted(!wishlisted); }}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-zinc-800/80 flex items-center justify-center text-zinc-400 hover:text-amber-400 transition-colors"
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <HeartIcon filled={wishlisted} />
        </button>
        <Image
          src={product.img}
          alt={product.name}
          fill
          className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </Link>
      <div className="p-5">
        <h3 className="font-semibold text-white text-base mb-2 line-clamp-2 min-h-[2.5rem]">
          <Link href={`/product/${product.id}`} className="hover:text-amber-400 transition-colors">{product.name}</Link>
        </h3>
        <div className="flex items-center gap-2 mb-2">
          <StarRating value={product.rating} />
          <span className="text-zinc-500 text-xs">{product.rating}</span>
        </div>
        <div className="flex items-baseline gap-2 mb-4 flex-wrap">
          <span className="text-zinc-500 line-through text-sm">{product.oldPrice}</span>
          <span className="text-amber-400 font-bold text-lg">{product.price}</span>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/product/${product.id}`}
            className="flex-1 text-center rounded-xl py-2.5 px-3 text-sm font-medium btn-product-white transition-colors"
          >
            Quick View
          </Link>
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 rounded-xl py-2.5 px-3 text-sm font-semibold btn-brand transition-all hover:scale-[1.02]"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export function MensLuxuryProductGrid() {
  return (
    <div id="products" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {PRODUCTS.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
