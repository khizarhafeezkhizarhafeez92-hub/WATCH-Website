"use client";

import { ProductCard } from "./components/ProductCard";
import { HeroSection } from "./components/HeroSection";
import { FeaturedBrandSlider } from "./components/FeaturedBrandSlider";
import { FeaturedWatchesSection } from "./components/FeaturedWatchesSection";
import { SpecialOfferSection } from "./components/SpecialOfferSection";
import { CategoriesSection } from "./components/CategoriesSection";
import { WhyChooseUsSection } from "./components/WhyChooseUsSection";
import { CustomerReviewsSection } from "./components/CustomerReviewsSection";
import { NewsletterSection } from "./components/NewsletterSection";

const ROYAL_OAK_PRODUCTS = [
  { id: 201, name: "Audemars Piguet Royal Oak Skeleton Stainless Steel", price: "Rs 4,250,000", img: "/royal-oak/royal-oak-1.png" },
  { id: 202, name: "Audemars Piguet Royal Oak Dual Time Rose Gold Black Dial", price: "Rs 5,850,000", img: "/royal-oak/royal-oak-2.png" },
  { id: 203, name: "Audemars Piguet Royal Oak Chronograph Blue Grande Tapisserie", price: "Rs 6,150,000", img: "/royal-oak/royal-oak-3.png" },
  { id: 204, name: "Audemars Piguet Royal Oak Chronograph Skeleton Dual", price: "Rs 7,250,000", img: "/royal-oak/royal-oak-4.png" },
  { id: 205, name: "Audemars Piguet Royal Oak Perpetual Calendar Moon Phase", price: "Rs 8,950,000", img: "/royal-oak/royal-oak-5.png" },
  { id: 206, name: "Audemars Piguet Royal Oak Presentation Set", price: "Rs 5,450,000", img: "/royal-oak/royal-oak-6.png" },
  { id: 207, name: "Audemars Piguet Royal Oak Chronograph Blue Alligator", price: "Rs 6,350,000", img: "/royal-oak/royal-oak-7.png" },
];

const NEW_ARRIVALS = [
  { id: 19, name: "Daniel Klein 46mm Blue Dial Diver — Metallic Case & Strap", price: "Rs 125,000", img: "/home-watches/daniel-klein-spec.png" },
  { id: 20, name: "Daniel Klein Blue Dial Two-Tone Stainless Steel", price: "Rs 145,000", img: "/home-watches/daniel-klein-blue.png" },
  { id: 21, name: "Daniel Klein Jubilee Blue Dial Silver-Tone", price: "Rs 98,000", img: "/home-watches/daniel-klein-wrist.png" },
  { id: 22, name: "Christophin Rose Gold 37mm Quartz Ladies Watch", price: "Rs 185,000", img: "/home-watches/christophin-rose-gold.png" },
  { id: 23, name: "Rolex President 18K Yellow Gold Day-Date", price: "Rs 4,250,000", img: "/home-watches/rolex-president.png" },
  { id: 24, name: "Rolex Oyster Perpetual Explorer — Superlative Chronometer", price: "Rs 2,850,000", img: "/home-watches/rolex-explorer.png" },
  { id: 25, name: "Two-Tone Champagne Dial Roman Numeral Automatic", price: "Rs 1,250,000", img: "/home-watches/two-tone-roman.png" },
];

export default function Home() {
  return (
    <div className="theme-bg-page theme-text min-h-full transition-colors">
      {/* 1. Hero Section - Timeless Luxury Collection (dark + gold, Shop Now / Explore) */}
      <HeroSection />

      {/* 2. Featured Brands - Rolex, Omega, TAG Heuer, Patek Philippe */}
      <FeaturedBrandSlider />

      {/* 3. Featured / Trending Watches - grid with rating, Add to Cart, Quick View */}
      <FeaturedWatchesSection />

      {/* 4. Special Offer - discount, countdown, Buy Now */}
      <SpecialOfferSection />

      {/* 5. Categories - Luxury, Sport, Smart, Vintage, Men, Women */}
      <CategoriesSection />

      {/* 6. Why Choose Us - Free Shipping, Warranty, Original, Returns */}
      <WhyChooseUsSection />

      {/* 7. Customer Reviews - testimonials with stars */}
      <CustomerReviewsSection />

      {/* 8. Newsletter - Subscribe for Exclusive Offers */}
      <NewsletterSection />

      {/* Royal Oak & New Arrivals */}
      <section className="theme-bg-page theme-text py-16 px-6 transition-colors border-t theme-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold theme-text mb-10 text-center">
            Audemars Piguet – Royal Oak
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {ROYAL_OAK_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} imageBg="white" />
            ))}
          </div>
        </div>
      </section>

      <section className="theme-bg-page theme-text py-16 px-6 transition-colors border-t theme-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold theme-text mb-10 text-center">
            New Arrivals
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {NEW_ARRIVALS.map((product) => (
              <ProductCard key={product.id} product={product} imageBg="white" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
