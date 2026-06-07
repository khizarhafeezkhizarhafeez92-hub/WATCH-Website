"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { CartIcon } from "./CartIcon";
import { AuthModal } from "./AuthModal";

const NAV_ACTIVE =
  "bg-gradient-to-r from-[#1e3a5f] via-[#2563eb] to-[#0f172a] text-white border border-white/30 shadow-md";

function navLinkClass(pathname: string, href: string, extra = "") {
  const base = "nav-link px-3 py-1.5 rounded-md transition-colors";
  const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
  const activeClass = isActive ? NAV_ACTIVE : "";
  return `${base} ${activeClass} ${extra}`.trim();
}

function SearchIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>;
}
function HeartIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>;
}
function ProfileIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4" /><path d="M20 21a8 8 0 0 0-16 0" /></svg>;
}
function SunIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>;
}
function MoonIcon({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>;
}

type AuthModalMode = "signin" | "signup";

export function NavBarWithTheme() {
  const { theme, toggleTheme } = useTheme();
  const { cartCount, openCart } = useCart();
  const pathname = usePathname();
  const isDark = theme === "dark";
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>("signin");

  const openSignIn = () => {
    setAuthModalMode("signin");
    setAuthModalOpen(true);
  };
  const openLogin = () => {
    setAuthModalMode("signin");
    setAuthModalOpen(true);
  };

  return (
    <>
      <nav className="theme-nav-bg theme-nav-text border-b theme-border px-6 py-4 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center shrink-0 h-10 md:h-12 relative w-[180px] md:w-[220px]">
            <Image
              src="/timezone-logo.png"
              alt="TIMEZONE LTD"
              fill
              className="object-contain object-left"
              sizes="220px"
              priority
            />
          </Link>
          <div className="flex-1 max-w-xl flex items-center gap-3">
            <div className="relative flex-1">
              <input
                type="search"
                placeholder="Search watches..."
                className="w-full rounded-full theme-input-bg border theme-input-border py-2.5 pl-4 pr-10 text-sm theme-input-text theme-placeholder focus:outline-none focus:ring-1 focus:ring-[var(--text-muted)]"
              />
              <SearchIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-60 theme-nav-text" />
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center gap-1.5 rounded-full px-3 py-2 border theme-border theme-section-bg theme-nav-text hover:opacity-90 transition-opacity shrink-0"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Light mode" : "Dark mode"}
            >
              {isDark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
              <span className="text-xs font-medium hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
            </button>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <button type="button" onClick={openSignIn} className="btn-brand rounded-lg px-4 py-2 text-sm font-medium shadow-md hover:shadow-lg transition-shadow">
              Sign In
            </button>
            <button type="button" onClick={openLogin} className="btn-brand rounded-lg px-4 py-2 text-sm font-medium shadow-md hover:shadow-lg transition-shadow">
              Login
            </button>
            <button type="button" className="p-2 theme-nav-text hover:opacity-80 opacity-90" aria-label="Favorites"><HeartIcon className="w-6 h-6" /></button>
            {cartCount > 0 && (
              <button
                type="button"
                onClick={openCart}
                className="btn-brand rounded-lg px-4 py-2 text-sm font-medium shadow-md hover:shadow-lg transition-shadow hidden sm:inline-flex items-center gap-1.5"
              >
                Place Order
                <span className="bg-white/20 rounded-full px-2 py-0.5 text-xs">{cartCount}</span>
              </button>
            )}
            <CartIcon dark={isDark} />
            <Link
              href="/profile"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1e40af] text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
              aria-label="Profile"
            >
              <ProfileIcon className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </nav>

      <div className="theme-nav-bg border-b theme-border shadow-sm transition-colors">
        <div className="max-w-7xl mx-auto">
          <ul className="flex items-center justify-center gap-1 py-3 flex-wrap">
            <li><Link href="/" className={navLinkClass(pathname, "/")}>Home</Link></li>
            <li>
              <Link href="/mens-watches" className={navLinkClass(pathname, "/mens-watches")}>
                Men&apos;s Watches
              </Link>
            </li>
            <li><Link href="/mens-accessories" className={navLinkClass(pathname, "/mens-accessories")}>Men&apos;s Accessories</Link></li>
            <li><Link href="/special-offers" className={navLinkClass(pathname, "/special-offers")}>Special Offers</Link></li>
            <li><Link href="/sale" className={navLinkClass(pathname, "/sale", "font-semibold")}>SALE</Link></li>
            <li><Link href="/brands" className={navLinkClass(pathname, "/brands")}>Smart Watches</Link></li>
            <li><Link href="/contact" className={navLinkClass(pathname, "/contact")}>Contact Us</Link></li>
          </ul>
        </div>
      </div>

      <AuthModal
        open={authModalOpen}
        mode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
        onSwitchMode={(mode) => setAuthModalMode(mode)}
      />
    </>
  );
}
