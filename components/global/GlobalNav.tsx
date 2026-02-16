'use client';

import { useState, useRef, useEffect } from 'react';

const GlobeIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
  </svg>
);

export default function GlobalNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (regionRef.current && !regionRef.current.contains(event.target as Node)) {
        setRegionOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-950/90 backdrop-blur-md border-b border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="text-xl font-bold text-white">
            DelivApp
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-dark-300 hover:text-white transition-colors text-sm font-medium">
              Features
            </a>
            <a href="/docs" className="text-dark-300 hover:text-white transition-colors text-sm font-medium">
              Docs
            </a>
            <a href="/developers/api" className="text-dark-300 hover:text-white transition-colors text-sm font-medium">
              API
            </a>
            <a href="/blog" className="text-dark-300 hover:text-white transition-colors text-sm font-medium">
              Blog
            </a>
            <a href="#contact" className="text-dark-300 hover:text-white transition-colors text-sm font-medium">
              Contact
            </a>

            {/* Region picker */}
            <div className="relative" ref={regionRef}>
              <button
                onClick={() => setRegionOpen(!regionOpen)}
                className="flex items-center gap-1.5 text-dark-500 hover:text-dark-300 transition-colors text-xs"
                aria-label="Select region and language"
                aria-expanded={regionOpen}
              >
                <GlobeIcon />
                <span>EN</span>
                <svg className={`w-3 h-3 transition-transform ${regionOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {regionOpen && (
                <div className="absolute right-0 mt-3 w-48 bg-dark-900 border border-dark-700 rounded-xl shadow-xl overflow-hidden">
                  {/* Current */}
                  <div className="px-3 pt-3 pb-1.5">
                    <span className="text-[10px] uppercase tracking-wider text-dark-500 font-semibold">Current</span>
                  </div>
                  <a href="/" className="flex items-center gap-2.5 px-3 py-2 text-sm text-white bg-dark-800">
                    <span className="text-base">🌐</span>
                    <span className="font-medium">English</span>
                    <span className="ml-auto text-xs text-primary-400">✓</span>
                  </a>

                  {/* Israel */}
                  <div className="px-3 pt-3 pb-1.5 border-t border-dark-700">
                    <span className="text-[10px] uppercase tracking-wider text-dark-500 font-semibold">Israel</span>
                  </div>
                  <a href="/il/he" className="flex items-center gap-2.5 px-3 py-2 text-sm text-dark-300 hover:text-white hover:bg-dark-800 transition-colors">
                    <span className="text-base">🇮🇱</span>
                    <span>עברית</span>
                  </a>
                  <a href="/il/ru" className="flex items-center gap-2.5 px-3 py-2 text-sm text-dark-300 hover:text-white hover:bg-dark-800 transition-colors">
                    <span className="text-base">🇷🇺</span>
                    <span>Русский</span>
                  </a>
                  <a href="/il/en" className="flex items-center gap-2.5 px-3 py-2 pb-3 text-sm text-dark-300 hover:text-white hover:bg-dark-800 transition-colors">
                    <span className="text-base">🇺🇸</span>
                    <span>English (Israel)</span>
                  </a>
                </div>
              )}
            </div>

            <a
              href="#contact"
              className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-semibold hover:bg-primary-700 transition-colors"
            >
              Get Started
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-dark-800">
            <div className="flex flex-col gap-1">
              <a href="#features" className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2">
                Features
              </a>
              <a href="/docs" className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2">
                Docs
              </a>
              <a href="/developers/api" className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2">
                API
              </a>
              <a href="/blog" className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2">
                Blog
              </a>
              <a href="#contact" className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2">
                Contact
              </a>

              {/* Mobile region section */}
              <div className="mt-3 pt-3 border-t border-dark-800">
                <span className="text-[10px] uppercase tracking-wider text-dark-500 font-semibold px-3">Region</span>
                <div className="mt-2 flex flex-col gap-1">
                  <a href="/" className="flex items-center gap-2.5 px-3 py-2 text-sm text-white bg-dark-800/50 rounded-lg mx-1">
                    <span>🌐</span>
                    <span className="font-medium">English</span>
                    <span className="ml-auto text-xs text-primary-400">✓</span>
                  </a>
                  <a href="/il/he" className="flex items-center gap-2.5 px-3 py-2 text-sm text-dark-400 hover:text-white transition-colors rounded-lg mx-1">
                    <span>🇮🇱</span>
                    <span>עברית</span>
                  </a>
                  <a href="/il/ru" className="flex items-center gap-2.5 px-3 py-2 text-sm text-dark-400 hover:text-white transition-colors rounded-lg mx-1">
                    <span>🇷🇺</span>
                    <span>Русский</span>
                  </a>
                  <a href="/il/en" className="flex items-center gap-2.5 px-3 py-2 text-sm text-dark-400 hover:text-white transition-colors rounded-lg mx-1">
                    <span>🇺🇸</span>
                    <span>English (Israel)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
