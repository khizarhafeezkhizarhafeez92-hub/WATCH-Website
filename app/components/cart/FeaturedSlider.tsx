"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FEATURED_LAPTOPS } from "./cart-utils";

export function FeaturedSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % FEATURED_LAPTOPS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const laptop = FEATURED_LAPTOPS[current];

  return (
    <div className="relative w-full h-48 sm:h-56 md:h-64 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-blue-950/60 to-emerald-950/40 z-10 pointer-events-none" />
      <AnimatePresence mode="wait">
        <motion.div
          key={laptop.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={laptop.img}
            alt={laptop.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 800px"
            priority
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-5 sm:p-6">
        <motion.div
          key={`text-${laptop.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <p className="text-emerald-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-1">
            Featured
          </p>
          <h3 className="text-white text-lg sm:text-2xl font-bold">{laptop.name}</h3>
          <p className="text-white/70 text-sm">{laptop.tagline}</p>
          <p className="text-blue-300 font-bold mt-1">{laptop.price}</p>
        </motion.div>
        <div className="flex gap-2 mt-4">
          {FEATURED_LAPTOPS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-gradient-to-r from-blue-400 to-emerald-400" : "w-3 bg-white/30"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
