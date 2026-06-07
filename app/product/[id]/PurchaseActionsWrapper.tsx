"use client";

import { useCart } from "../../context/CartContext";
import { PurchaseActions } from "../../components/PurchaseActions";

type Product = {
  id: number;
  name: string;
  price: string;
  img: string;
  features?: string[];
};

export function PurchaseActionsWrapper({ product }: { product: Product }) {
  const { addToCart, triggerCartPulse } = useCart();

  const cartItem = {
    id: product.id,
    name: product.name,
    price: product.price,
    img: product.img,
  };

  const handleAddToCart = () => {
    addToCart(cartItem);
    triggerCartPulse();
  };

  const handleBuyNow = () => {
    addToCart(cartItem);
    triggerCartPulse();
  };

  return (
    <PurchaseActions
      onAddToCart={handleAddToCart}
      onBuyNow={handleBuyNow}
      inStock
    />
  );
}
