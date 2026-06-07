import { SaleContent } from "./SaleContent";

export const metadata = {
  title: "SALE | TIMEZONE.COM.PK",
  description: "Limited time offers on luxury watches. Audemars Piguet, Rolex, Hublot, Tissot and more.",
};

export default function SalePage() {
  return (
    <div className="min-h-full theme-bg-page theme-text">
      <SaleContent />
    </div>
  );
}
