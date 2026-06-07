"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../context/CartContext";
import type { CartStep } from "./cart-utils";
import { ProgressIndicator } from "./ProgressIndicator";
import { FeaturedSlider } from "./FeaturedSlider";
import { CartSummary } from "./CartSummary";
import { OfferSelection } from "./OfferSelection";
import { SuccessView } from "./SuccessView";
import { Confetti } from "./Confetti";

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function LuxuryCartPage() {
  const { isCartOpen, closeCart, clearCart, cartItems } = useCart();
  const [step, setStep] = useState<CartStep>("cart");
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleClose = useCallback(() => {
    closeCart();
    setTimeout(() => {
      setStep("cart");
      setSelectedOffer(null);
      setIsLoading(false);
      setShowConfetti(false);
    }, 400);
  }, [closeCart]);

  const handleSelectOffer = useCallback((id: string) => {
    setSelectedOffer(id);
    setStep("details");
    setTimeout(() => setStep("payment"), 300);
  }, []);

  const handleCompleteOrder = useCallback(async () => {
    if (!selectedOffer || cartItems.length === 0) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsLoading(false);
    clearCart();
    setStep("success");
    setShowConfetti(true);
  }, [selectedOffer, cartItems.length, clearCart]);

  const canComplete = selectedOffer !== null && cartItems.length > 0 && step === "payment";

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[250] bg-black/70 backdrop-blur-md"
            onClick={handleClose}
            aria-hidden
          />

          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[251] overflow-hidden"
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="h-full overflow-y-auto cart-page-bg">
              {/* Header */}
              <div className="sticky top-0 z-20 cart-glass border-b border-white/10">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      Your Cart
                    </h1>
                    <p className="text-white/50 text-xs sm:text-sm">Premium checkout experience</p>
                  </div>
                  <motion.button
                    type="button"
                    onClick={handleClose}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    aria-label="Close cart"
                  >
                    <CloseIcon className="w-5 h-5" />
                  </motion.button>
                </div>
                <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-5">
                  <ProgressIndicator currentStep={step} />
                </div>
              </div>

              {/* Content */}
              <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-32">
                <AnimatePresence mode="wait">
                  {step === "success" ? (
                    <SuccessView selectedOffer={selectedOffer} onClose={handleClose} />
                  ) : (
                    <motion.div
                      key="cart-content"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6 sm:space-y-8"
                    >
                      <FeaturedSlider />
                      <CartSummary />

                      {cartItems.length > 0 && (
                        <>
                          <OfferSelection
                            selectedOffer={selectedOffer}
                            onSelect={handleSelectOffer}
                          />

                          <AnimatePresence>
                            {canComplete && (
                              <motion.div
                                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 20 }}
                                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                className="flex flex-col items-center pt-2"
                              >
                                <motion.button
                                  type="button"
                                  onClick={handleCompleteOrder}
                                  disabled={isLoading}
                                  whileHover={!isLoading ? { scale: 1.02 } : {}}
                                  whileTap={!isLoading ? { scale: 0.98 } : {}}
                                  className="relative w-full sm:w-auto min-w-[280px] px-12 py-5 rounded-2xl font-bold text-lg text-white overflow-hidden disabled:opacity-80"
                                >
                                  <span className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-500 to-emerald-500" />
                                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] animate-shimmer" />
                                  <span className="relative flex items-center justify-center gap-3">
                                    {isLoading ? (
                                      <>
                                        <motion.span
                                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                                          animate={{ rotate: 360 }}
                                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                                        />
                                        Processing...
                                      </>
                                    ) : (
                                      "Complete Order"
                                    )}
                                  </span>
                                </motion.button>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      )}

                      {cartItems.length === 0 && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-center pt-4"
                        >
                          <Link
                            href="/mens-watches"
                            onClick={handleClose}
                            className="inline-flex px-8 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-emerald-500 hover:opacity-90 transition-opacity"
                          >
                            Browse Products
                          </Link>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {showConfetti && <Confetti />}
        </>
      )}
    </AnimatePresence>
  );
}
