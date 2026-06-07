"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LOADER_DURATION_MS = 3500;

export function PageLoader({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), LOADER_DURATION_MS);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {children}
      <div
        className={`fixed inset-0 z-[9998] flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#0f172a] transition-opacity duration-500 ${loading ? "pointer-events-auto" : "pointer-events-none"}`}
        style={{ opacity: loading ? 1 : 0 }}
        aria-hidden={!loading}
        aria-live="polite"
      >
        <div className="flex flex-col items-center gap-6">
          <div
            className="w-14 h-14 rounded-full border-4 border-white/30 border-t-white animate-spin"
            role="status"
            aria-label="Loading"
          />
          <p className="text-white/90 text-sm font-medium tracking-wider uppercase">
            Loading
          </p>
        </div>
      </div>
    </>
  );
}
