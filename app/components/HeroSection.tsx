"use client";

import Image from "next/image";
import Link from "next/link";

const HERO_IMAGE = "/home-watches/carousel-rolex-banner.png";

export function HeroSection() {
  return (
    <section
      className="relative w-full min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden bg-blue-black-mix"
      aria-labelledby="hero-heading"
    >
      {/* Subtle gold gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 30% 50%, rgba(180,140,60,0.12) 0%, transparent 55%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent z-[1] pointer-events-none" />

      {/* Background watch image - parallax-style */}
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          className="object-cover object-right scale-105"
          sizes="100vw"
          priority
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 py-16">
        <div className="max-w-xl">
          <h1
            id="hero-heading"
            className="hero-fade-in text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-5 tracking-tight drop-shadow-lg"
            style={{ fontFamily: "var(--font-montserrat), serif" }}
          >
            Timeless Elegance, Redefined
          </h1>
          <p className="hero-fade-in hero-fade-in-delay-1 text-zinc-300 text-lg md:text-xl mb-8 max-w-md">
            Discover Premium Watches for Every Moment
          </p>
          <div className="hero-fade-in hero-fade-in-delay-2 flex flex-wrap gap-4">
            <Link
              href="/mens-watches"
              className="inline-flex items-center justify-center rounded-xl py-3.5 px-7 text-base font-semibold btn-brand hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Shop Now
            </Link>
            <Link
              href="/brands"
              className="inline-flex items-center justify-center rounded-xl py-3.5 px-7 text-base font-semibold btn-product-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
