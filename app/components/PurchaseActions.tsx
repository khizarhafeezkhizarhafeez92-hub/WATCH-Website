"use client";

type PurchaseActionsProps = {
  onAddToCart?: () => void;
  onBuyNow?: () => void;
  inStock?: boolean;
};

export function PurchaseActions({
  onAddToCart,
  onBuyNow,
  inStock = true,
}: PurchaseActionsProps) {
  return (
    <section className="pt-6 pb-2" aria-label="Purchase actions">
      <div className="flex flex-col gap-3 w-full">
        <button
          type="button"
          onClick={onAddToCart}
          className="btn-brand w-full py-3.5 px-4 rounded-lg text-base"
        >
          Add to cart
        </button>
        <button
          type="button"
          onClick={onBuyNow}
          className="btn-brand w-full py-3.5 px-4 rounded-lg text-base"
        >
          Buy it now
        </button>
        <div className="flex items-center gap-2 pt-1">
          <span
            className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0"
            aria-hidden
          />
          <span className="text-sm text-zinc-600">
            {inStock ? "In stock" : "Out of stock"}
          </span>
        </div>
      </div>
    </section>
  );
}
