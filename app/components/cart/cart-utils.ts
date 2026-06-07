export type CartItem = {
  id: number;
  name: string;
  price: string;
  img: string;
  quantity: number;
};

export function parsePrice(price: string): number {
  const cleaned = price.replace(/[^0-9.]/g, "");
  return parseFloat(cleaned) || 0;
}

export function formatPrice(amount: number): string {
  return `Rs ${Math.round(amount).toLocaleString("en-PK")}`;
}

export function getItemTotal(item: CartItem): number {
  return parsePrice(item.price) * item.quantity;
}

export function getCartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + getItemTotal(item), 0);
}

export const OFFERS = [
  { id: "free-shipping", label: "Free Shipping", icon: "🚚" },
  { id: "student-discount", label: "Student Discount", icon: "🎓" },
  { id: "gaming-bundle", label: "Gaming Bundle", icon: "🎮" },
  { id: "extended-warranty", label: "Extended Warranty", icon: "🛡️" },
  { id: "free-mouse", label: "Free Mouse", icon: "🖱️" },
  { id: "free-keyboard", label: "Free Keyboard", icon: "⌨️" },
  { id: "laptop-bag", label: "Laptop Bag", icon: "💼" },
  { id: "antivirus", label: "Antivirus Package", icon: "🔒" },
  { id: "premium-support", label: "Premium Support", icon: "⭐" },
  { id: "cashback", label: "Cashback Offer", icon: "💰" },
] as const;

export const FEATURED_LAPTOPS = [
  {
    id: 1,
    name: "ASUS ROG Strix G16",
    tagline: "Ultimate Gaming Performance",
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&q=80",
    price: "Rs 285,000",
  },
  {
    id: 2,
    name: "MacBook Pro 16\" M3",
    tagline: "Pro Power. Pro Results.",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&q=80",
    price: "Rs 520,000",
  },
  {
    id: 3,
    name: "Dell XPS 15 OLED",
    tagline: "Premium Creator Laptop",
    img: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1200&q=80",
    price: "Rs 345,000",
  },
  {
    id: 4,
    name: "Lenovo Legion Pro 7",
    tagline: "Dominate Every Battle",
    img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=1200&q=80",
    price: "Rs 298,000",
  },
] as const;

export type CartStep = "cart" | "details" | "payment" | "success";

export const STEPS: { id: CartStep; label: string }[] = [
  { id: "cart", label: "Cart" },
  { id: "details", label: "Details" },
  { id: "payment", label: "Payment" },
  { id: "success", label: "Success" },
];
