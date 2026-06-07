"use client";

import { ProductCard } from "../components/ProductCard";

// Brand images (public/brands)
const BRAND_IMAGES = [
  "/brands/brand-1.png",
  "/brands/brand-2.png",
  "/brands/brand-3.png",
  "/brands/brand-4.png",
  "/brands/brand-5.png",
  "/brands/brand-6.png",
  "/brands/brand-7.png",
  "/brands/brand-8.png",
  "/brands/brand-9.png",
  "/brands/brand-10.png",
  "/brands/brand-11.png",
];

const BRAND_PRODUCTS = [
  { id: 1, name: "Daniel Klein DTS Pro-8 Smart Watch", price: "Rs 12,500", img: BRAND_IMAGES[0] },
  { id: 2, name: "Daniel Klein DT3MATE-8 Limited Edition Smartwatch", price: "Rs 14,900", img: BRAND_IMAGES[1] },
  { id: 3, name: "Daniel Klein DT8 Pro-6 Smart Watch", price: "Rs 11,800", img: BRAND_IMAGES[2] },
  { id: 4, name: "IP68 Waterproof Smartwatch – Rose Gold", price: "Rs 9,500", img: BRAND_IMAGES[3] },
  { id: 5, name: "Luxury Smartwatch Orange Band Rose Gold Case", price: "Rs 15,200", img: BRAND_IMAGES[4] },
  { id: 6, name: "Best Luxurious Smartwatch – Dual Set", price: "Rs 28,000", img: BRAND_IMAGES[5] },
  { id: 7, name: "Premium Smartwatch Collection", price: "Rs 22,500", img: BRAND_IMAGES[6] },
  { id: 8, name: "Fitness Step Tracker Smartwatch Duo", price: "Rs 8,900", img: BRAND_IMAGES[7] },
  { id: 9, name: "Ghost Watch Maker – Pink, Green & Blue", price: "Rs 18,500", img: BRAND_IMAGES[8] },
  { id: 10, name: "Large AMOLED HD 1.32\" Smartwatch", price: "Rs 13,200", img: BRAND_IMAGES[9] },
  { id: 11, name: "Rose Gold & Black Luxury Case & Strap Set", price: "Rs 24,000", img: BRAND_IMAGES[10] },
];

export default function BrandsPage() {
  return (
    <div className="theme-bg-page theme-text min-h-full py-10 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold theme-text mb-2">Smart Watches</h1>
        <p className="text-zinc-600 max-w-2xl mb-10">
          Daniel Klein smartwatches and premium timepieces. Order now – available in Pakistan.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {BRAND_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} imageBg="white" buttonVariant="white" />
          ))}
        </div>
      </div>
    </div>
  );
}
