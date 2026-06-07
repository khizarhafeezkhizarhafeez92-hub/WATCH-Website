"use client";

import { SaleProductCard } from "./SaleProductCard";
import { useCart } from "../context/CartContext";

const SALE_PRODUCTS = [
  { id: 1, name: "Hublot Big Bang Sang Bleu", originalPrice: "Rs 285,000", salePrice: "Rs 199,500", off: 30, img: "/sale/sale-1.png" },
  { id: 2, name: "Hublot Classic Fusion Ferrari GT 3D", originalPrice: "Rs 320,000", salePrice: "Rs 256,000", off: 20, img: "/sale/sale-2.png" },
  { id: 3, name: "Automatic Dual Watch Winder Box", originalPrice: "Rs 22,000", salePrice: "Rs 16,500", off: 25, img: "/sale/sale-3.png" },
  { id: 4, name: "Audemars Piguet Royal Oak Offshore Chronograph", originalPrice: "Rs 450,000", salePrice: "Rs 337,500", off: 25, img: "/sale/sale-4.png" },
  { id: 5, name: "Tissot T-Sport Quartz Chronograph", originalPrice: "Rs 45,000", salePrice: "Rs 31,500", off: 30, img: "/sale/sale-5.png" },
  { id: 6, name: "Audemars Piguet Royal Oak Offshore Marcus", originalPrice: "Rs 420,000", salePrice: "Rs 315,000", off: 25, img: "/sale/sale-7.png" },
  { id: 7, name: "Rolex Day-Date Onyx Blue Dial", originalPrice: "Rs 580,000", salePrice: "Rs 406,000", off: 30, img: "/sale/sale-9.png" },
];

export function SaleContent() {
  const { addToCart, triggerCartPulse } = useCart();

  const handleAddToCart = (product: (typeof SALE_PRODUCTS)[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.salePrice,
      img: product.img,
    });
    triggerCartPulse();
  };

  return (
    <div className="min-h-full theme-bg-page theme-text py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold theme-text mb-2 text-center">SALE</h1>
        <p className="text-zinc-600 text-center mb-10">Limited time offers – save on luxury watches and accessories</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {SALE_PRODUCTS.map((product) => (
            <SaleProductCard
              key={product.id}
              name={product.name}
              originalPrice={product.originalPrice}
              salePrice={product.salePrice}
              offPercent={product.off}
              img={product.img}
              onAddToCart={() => handleAddToCart(product)}
              imageBg="white"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
