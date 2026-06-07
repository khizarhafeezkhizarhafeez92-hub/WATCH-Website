import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Smart Watches | TIMEZONE.COM.PK",
  description: "Shop smart watches. Daniel Klein and premium timepieces. Order now – available in Pakistan.",
};

export default function BrandsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
