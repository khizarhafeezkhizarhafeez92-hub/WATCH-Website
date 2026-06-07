"use client";

import { useCart } from "../context/CartContext";

function BagIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

export function CartIcon({ dark }: { dark?: boolean }) {
  const { cartCount, cartIconRef, cartPulse, openCart } = useCart();
  const textClass = dark ? "text-zinc-200 hover:text-white" : "text-zinc-700 hover:text-zinc-900";

  return (
    <button
      ref={cartIconRef}
      type="button"
      onClick={openCart}
      className={`flex items-center gap-2 p-2 ${textClass} ${cartPulse ? "cart-pulse" : ""}`}
      aria-label="Cart"
    >
      <BagIcon className="w-6 h-6" />
      <span className="text-sm font-medium">{cartCount}</span>
    </button>
  );
}
