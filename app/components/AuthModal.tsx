"use client";

import { useState } from "react";

type AuthMode = "signin" | "signup";

type AuthModalProps = {
  open: boolean;
  mode: AuthMode;
  onClose: () => void;
  onSwitchMode?: (mode: AuthMode) => void;
};

export function AuthModal({ open, mode, onClose, onSwitchMode }: AuthModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const isSignIn = mode === "signin";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder – wire to your auth later
    console.log(isSignIn ? "Sign in" : "Sign up", { email, password, name });
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden
      />
      <div
        className="relative theme-card-bg theme-card-text border theme-border rounded-2xl shadow-xl max-w-md w-full p-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 id="auth-modal-title" className="text-xl font-bold">
            {isSignIn ? "Sign In" : "Sign Up"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg theme-nav-text hover:opacity-80 opacity-90 transition-opacity"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isSignIn && (
            <div>
              <label htmlFor="auth-name" className="block text-sm font-medium mb-1.5 opacity-90">
                Name
              </label>
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border theme-input-border theme-input-bg theme-input-text px-4 py-3 text-sm placeholder:opacity-60 focus:outline-none focus:ring-2 focus:ring-[var(--text-muted)]"
              />
            </div>
          )}
          <div>
            <label htmlFor="auth-email" className="block text-sm font-medium mb-1.5 opacity-90">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border theme-input-border theme-input-bg theme-input-text px-4 py-3 text-sm placeholder:opacity-60 focus:outline-none focus:ring-2 focus:ring-[var(--text-muted)]"
              required
            />
          </div>
          <div>
            <label htmlFor="auth-password" className="block text-sm font-medium mb-1.5 opacity-90">
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border theme-input-border theme-input-bg theme-input-text px-4 py-3 text-sm placeholder:opacity-60 focus:outline-none focus:ring-2 focus:ring-[var(--text-muted)]"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg py-3 px-4 font-medium btn-brand focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--text-muted)]"
          >
            {isSignIn ? "Sign In" : "Create account"}
          </button>
        </form>

        {onSwitchMode && (
          <p className="mt-6 text-center text-sm opacity-80">
            {isSignIn ? "Don't have an account? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => onSwitchMode(isSignIn ? "signup" : "signin")}
              className="font-medium underline underline-offset-2 hover:opacity-90"
            >
              {isSignIn ? "Sign Up" : "Sign In"}
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
