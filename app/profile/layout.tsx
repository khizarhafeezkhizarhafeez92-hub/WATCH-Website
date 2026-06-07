import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile | TIMEZONE.COM.PK",
  description: "Watch Specialist profile. Contact for Casio, Daniel Klein, and luxury watches. Two Years International Guarantee.",
};

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
