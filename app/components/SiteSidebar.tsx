"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const SIDEBAR_LINKS = [
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/sports-watches", label: "Sports Watches" },
  { href: "/casio-price-range", label: "Casio Price Range" },
];

export function SiteSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 border-r border-blue-500/30 shadow-xl bg-blue-black-mix">
      <div className="py-6 px-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-white/90 mb-5 px-3">
          Menu
        </h2>
        <nav className="flex flex-col gap-1">
          {SIDEBAR_LINKS.map(({ href, label }) => {
            const isActive =
              pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white/25 text-white border border-white/30"
                    : "text-white/90 hover:bg-white/15 hover:text-white border border-transparent"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
