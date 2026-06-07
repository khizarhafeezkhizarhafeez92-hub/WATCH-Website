"use client";

import { AccessoryProductCard } from "./AccessoryProductCard";
import { useCart } from "../context/CartContext";

const ACCESSORY_PRODUCTS = [
  { id: 1, name: "Patek Philippe Watch Box & Shopping Bag", price: "Rs: 12,500.00", img: "/mens-accessories/acc-1.png" },
  { id: 2, name: "Patek Philippe Geneve Presentation Set", price: "Rs: 14,200.00", img: "/mens-accessories/acc-2.png" },
  { id: 3, name: "Hublot Geneve Watch Box Set", price: "Rs: 11,800.00", img: "/mens-accessories/acc-4.png" },
  { id: 4, name: "Watch in Travel Case", price: "Rs: 8,900.00", img: "/mens-accessories/acc-5.png" },
  { id: 5, name: "Patek Philippe Wooden Watch Box", price: "Rs: 18,500.00", img: "/mens-accessories/acc-6.png" },
  { id: 6, name: "JQueen Double Automatic Watch Winder", price: "Rs: 22,000.00", img: "/mens-accessories/acc-7.png" },
  { id: 7, name: "18 Watches Storage Box", price: "Rs: 15,900.00", img: "/mens-accessories/acc-8.png" },
  { id: 8, name: "Automatic Dual Watch Winder Box", price: "Rs: 19,500.00", img: "/mens-accessories/acc-9.png" },
];

export function MensAccessoriesContent() {
  const { addToCart, triggerCartPulse } = useCart();

  const handleAddToCart = (product: (typeof ACCESSORY_PRODUCTS)[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
    });
    triggerCartPulse();
  };

  return (
    <div className="flex-1 min-w-0 theme-bg-page theme-text py-12 px-6">
      <h1 className="text-3xl font-bold theme-text mb-10 text-center">
        Men&apos;s Accessories
      </h1>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {ACCESSORY_PRODUCTS.map((product) => (
          <AccessoryProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            img={product.img}
            onAddToCart={() => handleAddToCart(product)}
            imageBg="white"
          />
        ))}
      </div>
    </div>
  );
}
