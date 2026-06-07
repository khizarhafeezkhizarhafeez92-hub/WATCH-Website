"use client";

import { useState, useCallback, useEffect } from "react";

const STORAGE_KEY = "exitIntentShown";

export function ExitIntentPopup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10 && !sessionStorage.getItem(STORAGE_KEY)) {
        setOpen(true);
      }
    };
    document.addEventListener("mouseout", handleMouseLeave);
    return () => document.removeEventListener("mouseout", handleMouseLeave);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setTimeout(close, 2000);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={close}
        aria-hidden
      />
      <div
        className="relative bg-blue-black-mix theme-text border theme-border rounded-2xl shadow-xl max-w-md w-full p-8 text-center"
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-popup-title"
      >
        <h2 id="exit-popup-title" className="text-2xl font-bold theme-text mb-2">
          10% Discount
        </h2>
        <p className="text-zinc-600 mb-6">
          Unlock your exclusive code. Enter your email below.
        </p>
        {submitted ? (
          <p className="text-emerald-600 font-medium">Check your inbox for your code!</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="theme-form-input w-full rounded-lg px-4 py-3 theme-placeholder"
              required
            />
            <button
              type="submit"
              className="btn-brand w-full rounded-lg py-3 px-4"
            >
              Unlock your exclusive code
            </button>
          </form>
        )}
        <button
          type="button"
          onClick={close}
          className="mt-6 text-sm text-zinc-500 hover:text-zinc-700 underline underline-offset-2"
        >
          No thanks
        </button>
      </div>
    </div>
  );
}
