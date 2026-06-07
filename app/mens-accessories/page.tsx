import { MensAccessoriesContent } from "./MensAccessoriesContent";

export const metadata = {
  title: "Men's Accessories | TIMEZONE.COM.PK",
  description: "Shop luxury watch boxes, winders, and storage. Patek Philippe, Hublot, and more.",
};

export default function MensAccessoriesPage() {
  return (
    <div className="min-h-full theme-bg-page theme-text">
      <MensAccessoriesContent />
    </div>
  );
}
