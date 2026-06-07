import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | TIMEZONE.COM.PK",
  description: "Get in touch. Visit our outlets at Ocean Mall, Dolmen Mall, LuckyOne Mall. Customer support and inquiry form.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
