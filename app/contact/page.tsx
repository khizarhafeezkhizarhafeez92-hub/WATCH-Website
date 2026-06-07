"use client";

import Image from "next/image";
import { useState } from "react";

// Time Zone brand: black + orange (amber)
const OUTLET_IMAGES = [
  "https://images.unsplash.com/photo-1567958451986-2de427a4a0be?w=800&q=80",
  "https://images.unsplash.com/photo-1604719314616-14ab0e9d61a6?w=800&q=80",
  "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80",
];

const OUTLETS = [
  { name: "Ocean Mall - Clifton", image: OUTLET_IMAGES[0], mapsUrl: "https://www.google.com/maps/search/Ocean+Mall+Clifton+Karachi" },
  { name: "Dolmen Mall - Tariq Road", image: OUTLET_IMAGES[1], mapsUrl: "https://www.google.com/maps/search/Dolmen+Mall+Tariq+Road+Karachi" },
  { name: "LuckyOne Mall - Rashid Minhas Rd", image: OUTLET_IMAGES[2], mapsUrl: "https://www.google.com/maps/search/LuckyOne+Mall+Rashid+Minhas+Road+Karachi" },
];

function EmailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function AddressIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-full theme-bg-page theme-text">
      {/* Top: Get in Touch title */}
      <section className="border-b theme-border py-8 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold theme-text">Get in Touch</h1>
          <p className="theme-text-muted mt-1">
            We&apos;re here to help. Send a message or visit our outlets—WhatsApp is fixed at the bottom right for quick chat.
          </p>
        </div>
      </section>

      {/* Two-column: Left = contact info cards, Right = form */}
      <section className="py-10 md:py-14 px-4 md:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left: Contact info cards (Time Zone colors: black + orange) */}
          <div className="space-y-4">
            <a
              href="mailto:support@timezonepk.com"
              className="flex gap-4 p-5 rounded-xl border theme-border theme-card-bg hover:border-blue-500/40 hover:shadow-sm transition-all group"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-black text-amber-400">
                <EmailIcon className="h-6 w-6" />
              </span>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-0.5">Email</span>
                <span className="theme-text font-medium group-hover:underline">support@timezonepk.com</span>
              </div>
            </a>
            <a
              href="tel:+923001234567"
              className="flex gap-4 p-5 rounded-xl border theme-border theme-card-bg hover:border-blue-500/40 hover:shadow-sm transition-all group"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-400 text-black">
                <PhoneIcon className="h-6 w-6" />
              </span>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-0.5">Phone</span>
                <span className="theme-text font-medium group-hover:underline">+92 300 123 4567</span>
              </div>
            </a>
            <div className="flex gap-4 p-5 rounded-xl border theme-border theme-card-bg">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-black text-amber-400">
                <AddressIcon className="h-6 w-6" />
              </span>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-0.5">Address</span>
                <p className="text-zinc-900 font-medium">Karachi, Pakistan. Visit our mall outlets below.</p>
              </div>
            </div>
            {/* Trust signals */}
            <div className="pt-2 space-y-1 text-sm text-zinc-600">
              <p><strong className="text-zinc-800">Two Years (International) Guarantee</strong> on selected watches.</p>
              <p><strong className="text-zinc-800">Customer support hours:</strong> Mon – Sun 11:00 AM – 10:00 PM</p>
            </div>
          </div>

          {/* Right: Contact form — white bg, grey borders, black button */}
          <div className="rounded-xl border theme-border theme-card-bg p-6 md:p-8 shadow-sm">
            <h2 className="text-lg font-bold theme-text mb-6">Send a message</h2>
            {sent ? (
              <p className="text-emerald-600 font-medium py-4">
                Thank you! Your message has been sent. We&apos;ll get back to you soon.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-zinc-700 mb-1">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="theme-form-input w-full rounded-lg px-4 py-3 theme-placeholder"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-700 mb-1">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="theme-form-input w-full rounded-lg px-4 py-3 theme-placeholder"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-zinc-700 mb-1">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    className="theme-form-input w-full rounded-lg px-4 py-3 theme-placeholder"
                    placeholder="Inquiry subject"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-zinc-700 mb-1">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="theme-form-input w-full rounded-lg px-4 py-3 theme-placeholder resize-y min-h-[120px]"
                    placeholder="How can we help?"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-brand w-full rounded-lg py-3 px-4"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Our Outlets grid */}
      <section className="py-12 px-4 md:px-6 border-t theme-border theme-bg-page">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl font-bold theme-text mb-6">Our Outlets</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OUTLETS.map((outlet) => (
              <article
                key={outlet.name}
                className="rounded-xl overflow-hidden border theme-border theme-card-bg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-[4/3] theme-image-bg">
                  <Image
                    src={outlet.image}
                    alt={outlet.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold theme-text mb-2">{outlet.name}</h3>
                  <a
                    href={outlet.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 theme-text-muted font-medium hover:text-blue-400 hover:underline"
                  >
                    Location <span aria-hidden>→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
