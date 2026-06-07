"use client";

import { useTheme } from "../context/ThemeContext";

const FEATURES = [
  {
    id: "shipping",
    title: "Free Shipping",
    description: "On orders above Rs 5,000 across Pakistan.",
    icon: (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M16 16h6v-6l-4-4" />
        <path d="M16 8h2v6" />
        <rect x="2" y="8" width="12" height="10" rx="1" />
        <path d="M14 18h4" />
      </svg>
    ),
  },
  {
    id: "warranty",
    title: "2 Year Warranty",
    description: "International guarantee on all timepieces.",
    icon: (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    id: "original",
    title: "100% Authentic",
    description: "Authentic products, verified sources.",
    icon: (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "returns",
    title: "Easy Returns",
    description: "14-day hassle-free return policy.",
    icon: (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 10h10a4 4 0 0 1 4 4v2" />
        <path d="M21 14h-2a4 4 0 0 0-4 4v2" />
        <path d="M21 14l-2-2 2-2" />
        <path d="M3 14l2 2-2 2" />
      </svg>
    ),
  },
];

export function WhyChooseUsSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const sectionBg = "theme-bg-page";
  const headingText = "theme-text";
  const mutedText = "theme-text-muted";
  const cardBg = "theme-card-bg border theme-border";
  const iconCl = "text-amber-400";

  return (
    <section className={`w-full py-14 md:py-18 px-4 border-t theme-border ${sectionBg} transition-colors`} aria-label="Why choose us">
      <div className="max-w-7xl mx-auto">
        <h2 className={`text-2xl md:text-3xl font-bold ${headingText} text-center mb-2`}>
          Why Choose Us
        </h2>
        <p className={`text-center ${mutedText} mb-12 max-w-xl mx-auto`}>
          We are committed to quality, authenticity, and your satisfaction.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {FEATURES.map((f) => (
            <div
              key={f.id}
              className={`rounded-xl border ${cardBg} p-6 text-center hover:shadow-lg transition-shadow duration-300`}
            >
              <div className={`w-14 h-14 mx-auto mb-4 ${iconCl}`}>
                {f.icon}
              </div>
              <h3 className={`font-semibold text-lg ${headingText} mb-2`}>{f.title}</h3>
              <p className={`text-sm ${mutedText}`}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
