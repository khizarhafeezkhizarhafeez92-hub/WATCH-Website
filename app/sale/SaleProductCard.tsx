"use client";

import Image from "next/image";

function BagIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

type Props = {
  name: string;
  originalPrice: string;
  salePrice: string;
  offPercent: number;
  img: string;
  onAddToCart: () => void;
  imageBg?: "white" | "dark";
};

export function SaleProductCard({ name, originalPrice, salePrice, offPercent, img, onAddToCart, imageBg = "dark" }: Props) {
  const articleClass = "group theme-card-bg rounded-xl overflow-hidden border theme-border shadow-lg hover:shadow-xl hover:border-red-500/50 transition-all duration-300";
  const imageWrapClass = "relative aspect-square overflow-hidden theme-image-bg";
  const titleClass = "font-semibold theme-text text-base mb-2 line-clamp-2 min-h-[3rem]";
  const originalPriceClass = "text-zinc-400 line-through text-sm";
  const salePriceClass = "theme-text font-bold text-lg";

  return (
    <article className={articleClass}>
      <div className={imageWrapClass}>
        <span className="absolute top-3 left-3 z-10 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
          {offPercent}% OFF
        </span>
        <Image
          src={img}
          alt={name}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>
      <div className="p-5">
        <h3 className={titleClass}>{name}</h3>
        <div className="flex items-center gap-3 mb-3">
          <span className={originalPriceClass}>{originalPrice}</span>
          <span className={salePriceClass}>{salePrice}</span>
        </div>
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={onAddToCart}
            className="btn-brand w-full flex items-center justify-center gap-2 rounded-lg py-3 px-4 text-sm uppercase tracking-wide"
          >
            <BagIcon className="w-4 h-4" />
            Add to cart
          </button>
          <button
            type="button"
            onClick={onAddToCart}
            className="btn-brand w-full rounded-lg py-3 px-4 text-sm font-semibold"
          >
            Buy it now
          </button>
        </div>
      </div>
    </article>
  );
}
