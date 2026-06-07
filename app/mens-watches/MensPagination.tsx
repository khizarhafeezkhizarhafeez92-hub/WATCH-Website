"use client";

const PAGES = [1, 2, 3];

export function MensPagination() {
  return (
    <nav className="flex items-center justify-center gap-2 pt-10 pb-6" aria-label="Pagination">
      <button
        type="button"
        className="w-10 h-10 rounded-lg btn-product-white transition-colors flex items-center justify-center disabled:opacity-50"
        aria-label="Previous page"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {PAGES.map((page) => (
        <button
          key={page}
          type="button"
          className={`min-w-[2.5rem] h-10 rounded-lg font-semibold transition-all ${
            page === 1 ? "btn-brand" : "btn-product-white"
          }`}
        >
          {page}
        </button>
      ))}
      <button
        type="button"
        className="w-10 h-10 rounded-lg btn-product-white transition-colors flex items-center justify-center"
        aria-label="Next page"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </nav>
  );
}
