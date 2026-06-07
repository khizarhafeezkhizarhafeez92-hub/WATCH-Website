"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useCart } from "../../context/CartContext";
import { formatPrice, getItemTotal } from "./cart-utils";

export function CartSummary() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="cart-glass rounded-2xl p-8 text-center"
      >
        <p className="text-white/60 text-lg">Your cart is empty</p>
        <p className="text-white/40 text-sm mt-2">Add products to get started</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="cart-glass rounded-2xl p-4 sm:p-6 space-y-4"
    >
      <h3 className="text-white font-bold text-lg flex items-center gap-2">
        <span className="w-1 h-5 bg-gradient-to-b from-blue-400 to-emerald-400 rounded-full" />
        Cart Summary
      </h3>

      <ul className="space-y-3">
        {cartItems.map((item, index) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/30 hover:bg-white/[0.07] transition-all duration-300 group"
          >
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-xl overflow-hidden border border-white/10 shadow-lg">
              <Image
                src={item.img}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="80px"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-white font-semibold text-sm sm:text-base line-clamp-2">
                {item.name}
              </h4>
              <p className="text-blue-300 font-bold text-sm mt-0.5">{item.price}</p>
              <div className="flex items-center justify-between mt-2 gap-2">
                <div className="flex items-center gap-1 bg-black/40 rounded-lg border border-white/10 p-0.5">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-8 h-8 rounded-md flex items-center justify-center text-white hover:bg-blue-600/50 transition-colors font-bold text-lg"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-white font-semibold text-sm">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-8 h-8 rounded-md flex items-center justify-center text-white hover:bg-emerald-600/50 transition-colors font-bold text-lg"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <div className="text-right">
                  <p className="text-emerald-400 font-bold text-sm sm:text-base">
                    {formatPrice(getItemTotal(item))}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-white/40 hover:text-red-400 text-xs mt-0.5 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>

      <div className="pt-4 border-t border-white/10 flex items-center justify-between">
        <span className="text-white/70 font-medium">Total Amount</span>
        <motion.span
          key={cartTotal}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent"
        >
          {formatPrice(cartTotal)}
        </motion.span>
      </div>
    </motion.div>
  );
}
