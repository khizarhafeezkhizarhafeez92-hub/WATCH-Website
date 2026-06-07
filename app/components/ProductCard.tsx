"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import { useCart } from "../context/CartContext";

const FLY_SIZE = 56;

type Product = {
  id: number;
  name: string;
  price: string;
  img: string;
};

type ProductCardProps = {
  product: Product;
  buttonVariant?: "default" | "white";
  imageBg?: "white" | "dark";
};

type FlyingState = {
  img: string;
  name: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
};

export function ProductCard({ product, buttonVariant = "default", imageBg = "dark" }: ProductCardProps) {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const { cartIconRef, addToCart, triggerCartPulse } = useCart();
  const [flying, setFlying] = useState<FlyingState | null>(null);
  const [animateToCart, setAnimateToCart] = useState(false);

  const cartItem = useCallback(
    () => ({ id: product.id, name: product.name, price: product.price, img: product.img }),
    [product.id, product.name, product.price, product.img]
  );

  const handleBuyNow = useCallback(() => {
    addToCart(cartItem());
    triggerCartPulse();
  }, [cartItem, addToCart, triggerCartPulse]);

  const runFlyToCart = useCallback(() => {
    const wrap = imageWrapRef.current;
    const cartEl = cartIconRef.current;
    if (!wrap || !cartEl) return;

    const wrapRect = wrap.getBoundingClientRect();
    const cartRect = cartEl.getBoundingClientRect();

    const startX = wrapRect.left + wrapRect.width / 2 - FLY_SIZE / 2;
    const startY = wrapRect.top + wrapRect.height / 2 - FLY_SIZE / 2;
    const endX = cartRect.left + cartRect.width / 2 - FLY_SIZE / 2;
    const endY = cartRect.top + cartRect.height / 2 - FLY_SIZE / 2;

    setFlying({
      img: product.img,
      name: product.name,
      startX,
      startY,
      endX,
      endY,
    });
    setAnimateToCart(false);
  }, [product.img, product.name, cartIconRef]);

  useEffect(() => {
    if (!flying) return;
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimateToCart(true));
    });
    return () => cancelAnimationFrame(raf);
  }, [flying]);

  const handleFlyEnd = useCallback(() => {
    setFlying(null);
    setAnimateToCart(false);
    addToCart(cartItem());
    triggerCartPulse();
  }, [addToCart, triggerCartPulse, cartItem]);

  useEffect(() => {
    if (!flying || !animateToCart) return;
    const t = setTimeout(handleFlyEnd, 600);
    return () => clearTimeout(t);
  }, [flying, animateToCart, handleFlyEnd]);

  const cardClass = "group theme-card-bg rounded-xl overflow-hidden border theme-border shadow-lg hover:shadow-xl hover:border-blue-500/40 transition-all duration-300";
  const imageWrapClass = "relative aspect-square overflow-hidden theme-image-bg";
  const overlayClass = "absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent flex justify-center";
  const titleClass = "font-semibold theme-text text-lg mb-2 line-clamp-2 min-h-[3.5rem]";
  const priceClass = "text-xl font-bold theme-text mb-4";
  const stockClass = "text-sm theme-text-muted";

  return (
    <>
      <article className={cardClass}>
        <div ref={imageWrapRef} className={imageWrapClass}>
          <div
            role="button"
            tabIndex={0}
            onClick={runFlyToCart}
            onKeyDown={(e) => e.key === "Enter" && runFlyToCart()}
            className="absolute inset-0 cursor-pointer"
            aria-label={`View ${product.name}`}
          >
            <Image
              src={product.img}
              alt={product.name}
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </div>
          <div className={overlayClass}>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); runFlyToCart(); }}
              aria-label={`Add ${product.name} to cart`}
              className="btn-brand rounded-lg py-2.5 px-4 text-sm font-semibold shadow-lg"
            >
              Add to cart
            </button>
          </div>
        </div>
        <div className="p-5">
          <h3 className={titleClass}>
            <Link href={`/product/${product.id}`} className="hover:underline focus:underline">
              {product.name}
            </Link>
          </h3>
          <p className={priceClass}>{product.price}</p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={runFlyToCart}
              className="btn-brand w-full rounded-lg py-3 px-4 text-base transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Add to cart
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="btn-product-white w-full rounded-lg py-3 px-4 text-base transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Buy it now
            </button>
            <div className="flex items-center gap-2 pt-1">
              <span
                className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0"
                aria-hidden
              />
              <span className={stockClass}>In stock</span>
            </div>
          </div>
        </div>
      </article>

      {typeof document !== "undefined" &&
        flying &&
        createPortal(
          <div
            className="fixed z-[9999] pointer-events-none"
            style={{
              left: animateToCart ? flying.endX : flying.startX,
              top: animateToCart ? flying.endY : flying.startY,
              width: FLY_SIZE,
              height: FLY_SIZE,
              transition: "left 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94), top 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.4s ease, opacity 0.35s ease",
              transform: animateToCart ? "scale(0.5)" : "scale(1)",
              opacity: animateToCart ? 0.3 : 1,
            }}
          >
            <div className="w-full h-full rounded-xl overflow-hidden border-2 border-amber-400/60 shadow-lg theme-image-bg ring-2 ring-white/20">
              <Image
                src={flying.img}
                alt={flying.name}
                fill
                className="object-cover object-center"
                sizes={`${FLY_SIZE}px`}
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
