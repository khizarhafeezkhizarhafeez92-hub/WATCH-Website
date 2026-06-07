"use client";

export default function ProfilePage() {
  return (
    <div className="min-h-full theme-bg-page theme-text">
      <div className="max-w-5xl mx-auto py-10 px-4 md:px-6">
        <header className="mb-10">
          <h1 className="text-2xl md:text-3xl font-bold text-white">Alex Morgan</h1>
          <p className="text-zinc-400 mt-1">Watch Specialist · Time Zone</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Left: Info cards (dark grey, rounded) */}
          <div className="space-y-4">
            <div className="rounded-xl theme-card-bg border theme-border p-5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1">Position</span>
              <p className="text-white font-medium">Watch Specialist / Sales Executive</p>
            </div>
            <div className="rounded-xl theme-card-bg border theme-border p-5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1">Email</span>
              <a href="mailto:contact@timezone.com.pk" className="text-white font-medium hover:text-amber-400 transition-colors">
                contact@timezone.com.pk
              </a>
            </div>
            <div className="rounded-xl theme-card-bg border theme-border p-5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1">Phone</span>
              <a href="tel:+921000000000" className="text-white font-medium hover:text-amber-400 transition-colors">
                +92 300 1234567
              </a>
            </div>
            <div className="rounded-xl theme-card-bg border theme-border p-5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1">Website</span>
              <a href="https://timezonepk.com" target="_blank" rel="noopener noreferrer" className="text-white font-medium hover:text-amber-400 transition-colors">
                timezonepk.com
              </a>
            </div>
          </div>

          {/* Right: Profile summary, CTA, certifications, trust, social */}
          <div className="space-y-6">
            <div className="rounded-xl theme-card-bg border theme-border p-6">
              <h2 className="text-lg font-bold text-white mb-3">Profile Summary</h2>
              <p className="text-zinc-300 leading-relaxed">
                Dedicated Watch Specialist with expertise in authentic luxury and lifestyle timepieces. 
                I help customers find the right Casio, Daniel Klein, and premium brands. Every watch comes with 
                our <strong className="text-white">Two Years (International) Guarantee</strong>—shop with confidence.
              </p>
            </div>

            <a
              href="https://wa.me/921000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand inline-flex items-center justify-center w-full rounded-xl py-3 px-6"
            >
              Schedule a Consultation
            </a>

            <div className="rounded-xl theme-card-bg border theme-border p-6">
              <h2 className="text-lg font-bold text-white mb-3">Brands Managed</h2>
              <ul className="space-y-2 text-zinc-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Casio
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Daniel Klein
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Premium & luxury watches
                </li>
              </ul>
            </div>

            {/* Trust badge */}
            <div className="rounded-xl theme-card-bg border theme-border p-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </span>
              <p className="text-sm text-zinc-300">
                <strong className="text-white">Two Years (International) Guarantee</strong> on authentic luxury brands.
              </p>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/company/timezone"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand inline-flex items-center gap-2 rounded-lg px-4 py-2.5"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <a
                href="https://wa.me/921000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand inline-flex items-center gap-2 rounded-lg px-4 py-2.5"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
