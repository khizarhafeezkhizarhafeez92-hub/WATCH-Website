"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { openCart } = useCart();

  useEffect(() => {
    openCart();
    router.replace("/mens-watches");
  }, [openCart, router]);

  return (
    <div className="min-h-full cart-page-bg flex items-center justify-center">
      <p className="text-white/60">Opening cart...</p>
    </div>
  );
}
