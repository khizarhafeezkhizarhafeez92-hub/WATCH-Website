import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PurchaseActionsWrapper } from "./PurchaseActionsWrapper";

const PRODUCTS: Record<
  string,
  { id: number; name: string; price: string; img: string; features: string[] }
> = {
  "1": {
    id: 1,
    name: "Luxury Diamond Horse Head Skeleton Watch",
    price: "Rs 1,850,000",
    img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
    features: [
      "Skeleton dial with diamond hour markers",
      "Stainless steel case, 42mm",
      "Sapphire crystal",
      "Water resistant 50m",
    ],
  },
  "2": {
    id: 2,
    name: "Audemars Piguet Royal Oak Offshore Black",
    price: "Rs 2,450,000",
    img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
    features: [
      "Black ceramic case",
      "Chronograph movement",
      "Rubber strap",
      "Water resistant 100m",
    ],
  },
  "3": {
    id: 3,
    name: "Audemars Piguet Royal Oak Frosted Iced",
    price: "Rs 3,250,000",
    img: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80",
    features: [
      "Frosted gold case",
      "Diamond-set bezel",
      "Automatic movement",
      "Alligator leather strap",
    ],
  },
};

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = PRODUCTS[id];
  if (!product) notFound();

  return (
    <div className="theme-bg-page theme-text min-h-full">
      <div className="max-w-4xl mx-auto px-6 py-10">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-black mb-6 inline-block"
        >
          ← Back to shop
        </Link>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="relative aspect-square rounded-xl overflow-hidden theme-image-bg">
            <Image
              src={product.img}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-black mb-2">{product.name}</h1>
            <p className="text-xl font-semibold text-black mb-6">{product.price}</p>
            <ul className="space-y-2 mb-8" aria-label="Product features">
              {product.features.map((feature, i) => (
                <li key={i} className="text-zinc-700 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <PurchaseActionsWrapper product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
