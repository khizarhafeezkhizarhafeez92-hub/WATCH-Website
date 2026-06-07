"use client";

import { useState } from "react";

const BRANDS = ["Rolex", "Omega", "TAG Heuer", "Patek Philippe"];
const STRAP_TYPES = ["Leather", "Steel", "Rubber"];
const COLORS = ["Black", "Silver", "Gold", "Blue", "Brown"];
const RATINGS = [5, 4, 3];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={`w-4 h-4 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MensFilterSidebar() {
  const [priceRange, setPriceRange] = useState([0, 5000000]);
  const [openSection, setOpenSection] = useState<string | null>("price");

  return (
    <aside className="w-72 shrink-0 border-r border-blue-500/25 theme-card-bg py-6 px-4 hidden lg:block shadow-xl shadow-black/20">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-400/90 mb-6 px-2">Filters</h2>

      {/* Price Range */}
      <div className="border-b border-zinc-700/80 pb-4 mb-4">
        <button
          type="button"
          onClick={() => setOpenSection(openSection === "price" ? null : "price")}
          className="w-full flex items-center justify-between py-2.5 px-2 text-left text-sm font-medium text-white hover:text-amber-400/90 transition-colors"
        >
          <span>Price Range</span>
          <Chevron open={openSection === "price"} />
        </button>
        {openSection === "price" && (
          <div className="px-2 pt-2 space-y-3">
            <input
              type="range"
              min="0"
              max="5000000"
              step="100000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value, 10)])}
              className="w-full h-2 rounded-lg appearance-none bg-zinc-700 accent-amber-500"
            />
            <p className="text-xs text-zinc-500">Up to Rs {(priceRange[1] / 1000000).toFixed(1)}M</p>
          </div>
        )}
      </div>

      {/* Brand */}
      <div className="border-b border-zinc-700/80 pb-4 mb-4">
        <button
          type="button"
          onClick={() => setOpenSection(openSection === "brand" ? null : "brand")}
          className="w-full flex items-center justify-between py-2.5 px-2 text-left text-sm font-medium text-white hover:text-amber-400/90 transition-colors"
        >
          <span>Brand</span>
          <Chevron open={openSection === "brand"} />
        </button>
        {openSection === "brand" && (
          <div className="px-2 pt-2 space-y-2">
            {BRANDS.map((b) => (
              <label key={b} className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer hover:text-amber-400/80">
                <input type="checkbox" className="rounded border-zinc-600 bg-zinc-800 text-amber-500 focus:ring-amber-500/50" />
                <span>{b}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Strap Type */}
      <div className="border-b border-zinc-700/80 pb-4 mb-4">
        <button
          type="button"
          onClick={() => setOpenSection(openSection === "strap" ? null : "strap")}
          className="w-full flex items-center justify-between py-2.5 px-2 text-left text-sm font-medium text-white hover:text-amber-400/90 transition-colors"
        >
          <span>Strap Type</span>
          <Chevron open={openSection === "strap"} />
        </button>
        {openSection === "strap" && (
          <div className="px-2 pt-2 space-y-2">
            {STRAP_TYPES.map((s) => (
              <label key={s} className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer hover:text-amber-400/80">
                <input type="checkbox" className="rounded border-zinc-600 bg-zinc-800 text-amber-500 focus:ring-amber-500/50" />
                <span>{s}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Color */}
      <div className="border-b border-zinc-700/80 pb-4 mb-4">
        <button
          type="button"
          onClick={() => setOpenSection(openSection === "color" ? null : "color")}
          className="w-full flex items-center justify-between py-2.5 px-2 text-left text-sm font-medium text-white hover:text-amber-400/90 transition-colors"
        >
          <span>Color</span>
          <Chevron open={openSection === "color"} />
        </button>
        {openSection === "color" && (
          <div className="px-2 pt-2 space-y-2">
            {COLORS.map((c) => (
              <label key={c} className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer hover:text-amber-400/80">
                <input type="checkbox" className="rounded border-zinc-600 bg-zinc-800 text-amber-500 focus:ring-amber-500/50" />
                <span>{c}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Rating */}
      <div className="pb-4">
        <button
          type="button"
          onClick={() => setOpenSection(openSection === "rating" ? null : "rating")}
          className="w-full flex items-center justify-between py-2.5 px-2 text-left text-sm font-medium text-white hover:text-amber-400/90 transition-colors"
        >
          <span>Rating</span>
          <Chevron open={openSection === "rating"} />
        </button>
        {openSection === "rating" && (
          <div className="px-2 pt-2 space-y-2">
            {RATINGS.map((r) => (
              <label key={r} className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer hover:text-amber-400/80">
                <input type="checkbox" className="rounded border-zinc-600 bg-zinc-800 text-amber-500 focus:ring-amber-500/50" />
                <span className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i} className={i <= r ? "text-amber-400" : "text-zinc-600"}>★</span>
                  ))}
                  <span className="ml-1">& Up</span>
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
