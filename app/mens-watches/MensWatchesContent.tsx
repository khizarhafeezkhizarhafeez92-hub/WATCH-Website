"use client";

import { useState } from "react";
import { MensHeroBanner } from "./MensHeroBanner";
import { MensFilterSidebar } from "./MensFilterSidebar";
import { MensLuxuryProductGrid } from "./MensLuxuryProductGrid";
import { MensPromoBanner } from "./MensPromoBanner";
import { MensPagination } from "./MensPagination";

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function GridIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function ListIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  );
}

export function MensWatchesContent() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showSuccess, setShowSuccess] = useState(false);

  return (
    <div className="min-h-full flex flex-col theme-bg-page">
      <MensHeroBanner />

      <div className="flex flex-1 min-w-0">
        <MensFilterSidebar />

        <div className="flex-1 min-w-0 flex flex-col">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 px-4 md:px-6 border-b border-blue-500/25 theme-card-bg">
            <p className="text-sm text-zinc-400">
              <span className="text-white font-medium">10</span> products
            </p>
            <div className="flex items-center gap-4">
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-[#2563eb]/20 text-white border border-[#2563eb]/50" : "text-zinc-400 hover:text-white border border-transparent"}`}
                  aria-label="Grid view"
                >
                  <GridIcon className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors ${viewMode === "list" ? "bg-[#2563eb]/20 text-white border border-[#2563eb]/50" : "text-zinc-400 hover:text-white border border-transparent"}`}
                  aria-label="List view"
                >
                  <ListIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Product grid */}
          <div className="flex-1 p-4 md:p-6">
            <MensLuxuryProductGrid />
          </div>

          <MensPromoBanner />

          <div className="theme-bg-page">
            <MensPagination />
          </div>

          {/* Successfully Done section at end of page */}
          <div className="px-4 md:px-6 py-10 border-t border-blue-500/25">
            {showSuccess ? (
              <div className="max-w-lg mx-auto text-center rounded-xl border theme-border theme-card-bg p-8">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/15 text-green-500">
                  <CheckIcon className="h-7 w-7" />
                </div>
                <h2 className="text-xl font-bold theme-text mb-2">Successfully Done!</h2>
                <p className="text-sm theme-text-muted">
                  Your men's watches order has been completed successfully.
                </p>
              </div>
            ) : (
              <div className="max-w-lg mx-auto text-center">
                <button
                  type="button"
                  onClick={() => setShowSuccess(true)}
                  className="btn-brand rounded-lg py-4 px-10 text-base font-semibold"
                >
                  Successfully Done
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
