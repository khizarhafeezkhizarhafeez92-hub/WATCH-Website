"use client";

import { useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 800));
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="w-full py-14 md:py-18 px-4 border-t border-blue-500/25 bg-blue-black-mix transition-colors" aria-label="Newsletter">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          Subscribe for Exclusive Offers
        </h2>
        <p className="text-zinc-400 mb-8">
          Get early access to sales, new arrivals, and members-only deals.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 min-w-0 rounded-xl border border-amber-500/30 bg-zinc-800/80 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            required
            disabled={status === "loading"}
            aria-label="Email address"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-xl py-3.5 px-6 font-semibold btn-brand transition-all disabled:opacity-70"
          >
            {status === "loading" ? "Subscribing…" : status === "success" ? "Subscribed!" : "Subscribe"}
          </button>
        </form>
        {status === "success" && (
          <p className="mt-3 text-amber-500 font-medium text-sm">Thanks! Check your inbox for confirmation.</p>
        )}
      </div>
    </section>
  );
}
