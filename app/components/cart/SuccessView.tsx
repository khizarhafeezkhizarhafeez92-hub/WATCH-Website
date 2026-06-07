"use client";

import { motion } from "framer-motion";
import { OFFERS } from "./cart-utils";

type SuccessViewProps = {
  selectedOffer: string | null;
  onClose: () => void;
};

export function SuccessView({ selectedOffer, onClose }: SuccessViewProps) {
  const offerLabel = OFFERS.find((o) => o.id === selectedOffer)?.label;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center text-center py-12 sm:py-16 px-4"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
        className="relative mb-8"
      >
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-emerald-500/20 to-green-500/10 border border-emerald-400/30 flex items-center justify-center shadow-2xl shadow-emerald-500/20">
          <motion.svg
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="w-12 h-12 sm:w-14 sm:h-14 text-emerald-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path d="M20 6 9 17l-5-5" />
          </motion.svg>
        </div>
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-emerald-400/40"
          initial={{ scale: 1, opacity: 0.8 }}
          animate={{ scale: 1.6, opacity: 0 }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-2xl sm:text-4xl font-bold text-white mb-3"
      >
        Order Successfully Completed!
      </motion.h2>

      {offerLabel && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="text-white/60 text-sm sm:text-base mb-8 max-w-md"
        >
          Your order with <span className="text-emerald-400 font-semibold">{offerLabel}</span> has been confirmed.
        </motion.p>
      )}

      <motion.button
        type="button"
        onClick={onClose}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="px-10 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 shadow-xl shadow-blue-500/25 border border-white/20 hover:shadow-emerald-500/30 transition-shadow"
      >
        Continue Shopping
      </motion.button>
    </motion.div>
  );
}
