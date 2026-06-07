"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ProductCard } from "../components/ProductCard";

const CASIO_SLIDES = [
  {
    id: 1,
    name: "Casio G-Shock DW-5600",
    tagline: "Legendary Toughness",
    price: "Rs 12,500",
    img: "/home-watches/daniel-klein-spec.png",
  },
  {
    id: 2,
    name: "Casio Edifice Chronograph",
    tagline: "Sport & Style",
    price: "Rs 18,900",
    img: "/home-watches/daniel-klein-blue.png",
  },
  {
    id: 3,
    name: "Casio Pro Trek Solar",
    tagline: "Outdoor Adventure",
    price: "Rs 28,500",
    img: "/home-watches/daniel-klein-wrist.png",
  },
  {
    id: 4,
    name: "Casio Oceanus Premium",
    tagline: "Luxury Craftsmanship",
    price: "Rs 95,000",
    img: "/home-watches/rolex-explorer.png",
  },
];

const CASIO_PRICE_RANGE = [
  { id: 40, name: "Casio G-Shock DW-5600 — Entry", price: "Rs 12,500", img: "/home-watches/daniel-klein-spec.png" },
  { id: 41, name: "Casio Edifice Chronograph", price: "Rs 18,900", img: "/home-watches/daniel-klein-blue.png" },
  { id: 42, name: "Casio Pro Trek Solar", price: "Rs 28,500", img: "/home-watches/daniel-klein-wrist.png" },
  { id: 43, name: "Casio Vintage A158", price: "Rs 4,200", img: "/home-watches/christophin-rose-gold.png" },
  { id: 44, name: "Casio Oceanus — Premium", price: "Rs 95,000", img: "/home-watches/rolex-explorer.png" },
  { id: 45, name: "Casio G-Shock Mudmaster", price: "Rs 42,000", img: "/home-watches/rolex-president.png" },
];

const CHECKBOX_OPTIONS = [
  { id: "water-resistant", label: "Water Resistant" },
  { id: "chronograph", label: "Chronograph" },
  { id: "solar-powered", label: "Solar Powered" },
  { id: "bluetooth", label: "Bluetooth Connect" },
  { id: "shock-resistant", label: "Shock Resistant" },
  { id: "world-time", label: "World Time" },
];

const RADIO_OPTIONS = [
  { id: "budget", label: "Budget (Under Rs 15,000)" },
  { id: "mid", label: "Mid Range (Rs 15,000 – 35,000)" },
  { id: "premium", label: "Premium (Rs 35,000 – 70,000)" },
  { id: "luxury", label: "Luxury (Above Rs 70,000)" },
];

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function CasioSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % CASIO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = CASIO_SLIDES[current];

  return (
    <div className="relative w-full h-52 sm:h-64 md:h-72 rounded-2xl overflow-hidden border border-blue-500/30 shadow-2xl shadow-black/40 mb-8">
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-blue-950/50 to-emerald-950/30 z-10 pointer-events-none" />
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slide.img}
            alt={slide.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 1200px"
            priority
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-5 sm:p-7">
        <motion.div
          key={`info-${slide.id}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <p className="text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-1">Casio Collection</p>
          <h2 className="text-white text-xl sm:text-3xl font-bold">{slide.name}</h2>
          <p className="text-white/70 text-sm mt-0.5">{slide.tagline}</p>
          <p className="text-blue-300 font-bold mt-1">{slide.price}</p>
        </motion.div>
        <div className="flex gap-2 mt-4">
          {CASIO_SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-gradient-to-r from-blue-400 to-emerald-400" : "w-3 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CasioPriceRangePage() {
  const [priceMin, setPriceMin] = useState(5000);
  const [priceMax, setPriceMax] = useState(50000);
  const [checkboxes, setCheckboxes] = useState<Record<string, boolean>>({});
  const [selectedRadio, setSelectedRadio] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleCheckbox = (id: string) => {
    setCheckboxes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const formatRs = (n: number) => `Rs ${n.toLocaleString("en-PK")}`;

  return (
    <div className="theme-bg-page theme-text min-h-full py-6 md:py-10 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold theme-text mb-2">Casio Price Range</h1>
        <p className="theme-text-muted max-w-2xl mb-6">
          Casio watches across every budget — from classic digitals to G-Shock and Oceanus.
        </p>

        {/* Image slider at top */}
        <CasioSlider />

        {/* Price range slider */}
        <div className="rounded-2xl border theme-border theme-card-bg p-5 md:p-6 mb-6 shadow-lg">
          <h2 className="text-lg font-semibold theme-text mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-gradient-to-b from-blue-400 to-emerald-400 rounded-full" />
            Price Range Slider
          </h2>
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="theme-text-muted">Minimum</span>
                <span className="text-blue-300 font-bold">{formatRs(priceMin)}</span>
              </div>
              <input
                type="range"
                min={1000}
                max={100000}
                step={500}
                value={priceMin}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setPriceMin(val);
                  if (val > priceMax) setPriceMax(val);
                }}
                className="w-full h-2 rounded-full appearance-none bg-white/10 accent-[#2563eb] cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="theme-text-muted">Maximum</span>
                <span className="text-emerald-400 font-bold">{formatRs(priceMax)}</span>
              </div>
              <input
                type="range"
                min={1000}
                max={100000}
                step={500}
                value={priceMax}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setPriceMax(val);
                  if (val < priceMin) setPriceMin(val);
                }}
                className="w-full h-2 rounded-full appearance-none bg-white/10 accent-[#10b981] cursor-pointer"
              />
            </div>
            <p className="text-center text-sm theme-text-muted">
              Selected range:{" "}
              <strong className="theme-text">{formatRs(priceMin)} – {formatRs(priceMax)}</strong>
            </p>
          </div>
        </div>

        {/* Checkboxes & Radio buttons + Submit */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border theme-border theme-card-bg p-5 md:p-6 mb-8 md:mb-10 shadow-lg"
        >
          {/* Checkboxes */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold theme-text mb-4">Select Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {CHECKBOX_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-center gap-3 cursor-pointer rounded-xl border p-3.5 transition-all duration-200 hover:border-blue-500/40 ${
                    checkboxes[opt.id]
                      ? "border-emerald-400/50 bg-emerald-500/10"
                      : "theme-border bg-white/5"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={!!checkboxes[opt.id]}
                    onChange={() => toggleCheckbox(opt.id)}
                    className="w-4 h-4 rounded accent-[#2563eb] cursor-pointer"
                  />
                  <span className="text-sm theme-text font-medium">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Radio buttons */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold theme-text mb-4">Select Price Category</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {RADIO_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-center gap-3 cursor-pointer rounded-xl border p-4 transition-all duration-200 hover:border-blue-500/40 ${
                    selectedRadio === opt.id
                      ? "border-blue-400/50 bg-blue-500/10"
                      : "theme-border bg-white/5"
                  }`}
                >
                  <input
                    type="radio"
                    name="price-category"
                    value={opt.id}
                    checked={selectedRadio === opt.id}
                    onChange={() => setSelectedRadio(opt.id)}
                    className="w-4 h-4 accent-[#2563eb] cursor-pointer"
                  />
                  <span className="text-sm theme-text font-medium">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="btn-brand w-full sm:w-auto min-w-[200px] rounded-xl py-3.5 px-10 text-base font-semibold"
          >
            Submit
          </button>
        </form>

        {/* Success message */}
        <AnimatePresence>
          {submitted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="mb-8 rounded-2xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/15 to-blue-500/10 p-8 text-center shadow-xl shadow-emerald-500/10"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 250 }}
                className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-400/40"
              >
                <CheckIcon className="h-8 w-8 text-emerald-400" />
              </motion.div>
              <h3 className="text-2xl font-bold theme-text mb-2">Successfully Completed!</h3>
              <p className="theme-text-muted text-sm max-w-md mx-auto">
                Your Casio price range selection has been submitted. Range: {formatRs(priceMin)} – {formatRs(priceMax)}
                {selectedRadio && (
                  <> · Category: {RADIO_OPTIONS.find((o) => o.id === selectedRadio)?.label}</>
                )}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products */}
        <h2 className="text-xl font-bold theme-text mb-6">Casio Watches</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {CASIO_PRICE_RANGE.map((product) => (
            <ProductCard key={product.id} product={product} imageBg="white" />
          ))}
        </div>
      </div>
    </div>
  );
}
