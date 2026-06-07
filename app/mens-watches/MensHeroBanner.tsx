"use client";

import Image from "next/image";
import Link from "next/link";

const HERO_IMG = "/home-watches/carousel-rolex-banner.png";

export function MensHeroBanner() {
  return (
    <section className="relative w-full min-h-[40vh] flex items-center overflow-hidden bg-blue-black-mix" aria-labelledby="mens-hero-heading">
      <div className="absolute inset-0 z-0 min-h-[300px]">
        <Image src={HERO_IMG} alt="" fill className="object-cover object-center opacity-50" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/50" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 py-14">
        <h1 id="mens-hero-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 tracking-tight" style={{ fontFamily: "var(--font-montserrat), serif" }}>
          Men&apos;s Luxury Collection
        </h1>
        <p className="text-zinc-300 text-lg md:text-xl mb-8 max-w-xl">
          Crafted for Power, Designed for Elegance
        </p>
        <Link
          href="#products"
          className="inline-flex items-center justify-center rounded-xl py-3.5 px-7 text-base font-semibold btn-brand hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
