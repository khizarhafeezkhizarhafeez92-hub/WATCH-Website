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

export function AccessoryProductCard({
  name,
  price,
  img,
  onAddToCart,
  imageBg = "dark",
}: {
  name: string;
  price: string;
  img: string;
  onAddToCart: () => void;
  imageBg?: "white" | "dark";
}) {
  const articleClass = "group theme-card-bg rounded-xl overflow-hidden border theme-border shadow-lg hover:shadow-xl hover:border-blue-500/40 transition-all duration-300";
  const imageWrapClass = "block w-full text-left relative aspect-square theme-image-bg overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#0f172a]";
  const titleClass = "font-semibold theme-text text-base mb-2 line-clamp-2 min-h-[3rem]";
  const priceClass = "text-xl font-bold theme-text mb-4";

  return (
    <article className={articleClass}>
      <button
        type="button"
        onClick={onAddToCart}
        className={imageWrapClass}
      >
        <Image
          src={img}
          alt={name}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </button>
      <div className="p-5">
        <h3 className={titleClass}>
          {name}
        </h3>
        <p className={priceClass}>{price}</p>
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
