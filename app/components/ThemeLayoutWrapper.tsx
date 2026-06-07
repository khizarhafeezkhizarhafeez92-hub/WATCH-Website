"use client";

import Link from "next/link";
import { FlashSaleCountdownBanner } from "./FlashSaleCountdownBanner";
import { NavBarWithTheme } from "./NavBarWithTheme";
import { SiteSidebar } from "./SiteSidebar";
import { ExitIntentPopup } from "./ExitIntentPopup";
import { PageLoader } from "./PageLoader";
import { LuxuryFooter } from "./LuxuryFooter";
import { CursorAnimation } from "./CursorAnimation";
import { LuxuryCartPage } from "./cart/LuxuryCartPage";

function TaskbarIcon({ icon, "aria-label": ariaLabel }: { icon: string; "aria-label": string }) {
  const icons: Record<string, React.ReactNode> = {
    start: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><rect width="20" height="18" x="2" y="3" rx="2" opacity="0.9" /><rect width="6" height="4" x="5" y="6" fill="#2d2d2d" /><rect width="6" height="4" x="13" y="6" fill="#2d2d2d" /><rect width="6" height="4" x="5" y="12" fill="#2d2d2d" /><rect width="6" height="4" x="13" y="12" fill="#2d2d2d" /></svg>,
    search: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" /></svg>,
    explorer: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="1" /><path d="M2 8h20" /></svg>,
    browser: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>,
    store: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>,
  };
  return <button type="button" className="p-1.5 hover:opacity-80 rounded transition-opacity" aria-label={ariaLabel}>{icons[icon]}</button>;
}
function WeatherIcon() {
  return <svg viewBox="0 0 24 24" className="w-5 h-5 text-amber-400" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" /></svg>;
}

export function ThemeLayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col theme-bg-page transition-colors">
      <CursorAnimation />
      <FlashSaleCountdownBanner />
      <NavBarWithTheme />
      <LuxuryCartPage />

      <div className="flex flex-1 min-h-0">
        <SiteSidebar />
        <main className="flex-1 min-w-0 relative theme-bg-page transition-colors">
          <PageLoader>{children}</PageLoader>
          <Link
            href="/contact"
            className="fixed bottom-6 right-6 z-[100] min-w-[120px] px-4 py-3 rounded-full bg-gradient-to-r from-[#1e3a5f] via-[#2563eb] to-[#0f172a] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg border-2 border-white/30 hover:scale-105 hover:border-white/50 transition-transform float-contact-blink"
            aria-label="Contact Us"
          >
            <span className="drop-shadow-sm">Contact Us</span>
          </Link>
          <ExitIntentPopup />
        </main>
      </div>

      <LuxuryFooter />
    </div>
  );
}
