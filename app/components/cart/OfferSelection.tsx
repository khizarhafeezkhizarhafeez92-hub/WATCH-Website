"use client";

import { motion } from "framer-motion";
import { OFFERS } from "./cart-utils";

type OfferSelectionProps = {
  selectedOffer: string | null;
  onSelect: (id: string) => void;
};

export function OfferSelection({ selectedOffer, onSelect }: OfferSelectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="cart-glass rounded-2xl p-4 sm:p-6"
    >
      <h3 className="text-white font-bold text-lg mb-1 flex items-center gap-2">
        <span className="w-1 h-5 bg-gradient-to-b from-emerald-400 to-blue-400 rounded-full" />
        Select Your Offer
      </h3>
      <p className="text-white/50 text-sm mb-5">Choose one exclusive offer for your order</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
        {OFFERS.map((offer, index) => {
          const isSelected = selectedOffer === offer.id;
          return (
            <motion.label
              key={offer.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative flex items-center gap-3 p-3 sm:p-4 rounded-xl cursor-pointer border transition-all duration-300 ${
                isSelected
                  ? "bg-gradient-to-r from-blue-600/30 to-emerald-600/20 border-emerald-400/50 shadow-lg shadow-emerald-500/10"
                  : "bg-white/5 border-white/10 hover:border-blue-500/30 hover:bg-white/[0.07]"
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onSelect(offer.id)}
                className="sr-only"
              />
              <span className="text-xl sm:text-2xl shrink-0">{offer.icon}</span>
              <span className={`text-sm sm:text-base font-medium flex-1 ${isSelected ? "text-white" : "text-white/80"}`}>
                {offer.label}
              </span>
              <span
                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all duration-300 ${
                  isSelected
                    ? "bg-gradient-to-br from-blue-500 to-emerald-500 border-transparent"
                    : "border-white/30 bg-transparent"
                }`}
              >
                {isSelected && (
                  <motion.svg
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-3 h-3 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </motion.svg>
                )}
              </span>
            </motion.label>
          );
        })}
      </div>
    </motion.div>
  );
}
