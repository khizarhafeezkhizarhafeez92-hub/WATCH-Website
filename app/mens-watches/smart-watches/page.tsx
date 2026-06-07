import { ProductCard } from "../../components/ProductCard";

const W = "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80";
const W2 = "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80";
const W3 = "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80";
const W4 = "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80";
const W5 = "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800&q=80";
const W6 = "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=800&q=80";

const SMART_WATCH_PRODUCTS = [
  { id: 101, name: "Apple Watch Ultra 2", price: "Rs 125,000", img: W },
  { id: 102, name: "Samsung Galaxy Watch 6 Classic", price: "Rs 85,000", img: W2 },
  { id: 103, name: "Garmin Fenix 7 Pro", price: "Rs 95,000", img: W3 },
  { id: 104, name: "Apple Watch Series 9", price: "Rs 72,000", img: W4 },
  { id: 105, name: "Google Pixel Watch 2", price: "Rs 68,000", img: W5 },
  { id: 106, name: "Amazfit GTR 4", price: "Rs 42,000", img: W6 },
  { id: 107, name: "Huawei Watch GT 4", price: "Rs 55,000", img: W },
  { id: 108, name: "OnePlus Watch 2", price: "Rs 48,000", img: W2 },
];

export const metadata = {
  title: "Smart Watches | Men's Watches | TIMEZONE.COM.PK",
  description: "Shop smart watches. Apple Watch, Samsung Galaxy Watch, Garmin, and more.",
};

export default function SmartWatchesPage() {
  return (
    <div className="theme-bg-page theme-text min-h-full">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold theme-text mb-2">Smart Watches</h1>
        <p className="text-zinc-600 mb-10">Connect, track, and stay on time.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {SMART_WATCH_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} imageBg="white" />
          ))}
        </div>
      </div>
    </div>
  );
}
