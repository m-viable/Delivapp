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
  const [productsOpen, setProductsOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const solutionsRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);
  const productsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const solutionsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const resourcesTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (regionRef.current && !regionRef.current.contains(event.target as Node)) {
        setRegionOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    return () => {
      if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
      if (solutionsTimeoutRef.current) clearTimeout(solutionsTimeoutRef.current);
      if (resourcesTimeoutRef.current) clearTimeout(resourcesTimeoutRef.current);
    };
  }, []);

  const closeAllDropdowns = () => {
    setProductsOpen(false);
    setSolutionsOpen(false);
    setResourcesOpen(false);
  };

  const handleHoverEnter = (setter: (v: boolean) => void, timeoutRef: React.RefObject<NodeJS.Timeout | null>) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    closeAllDropdowns();
    setter(true);
  };

  const handleHoverLeave = (setter: (v: boolean) => void, timeoutRef: React.MutableRefObject<NodeJS.Timeout | null>) => {
    timeoutRef.current = setTimeout(() => setter(false), 150);
  };

  const handleToggle = (isOpen: boolean, setter: (v: boolean) => void) => {
    closeAllDropdowns();
    setter(!isOpen);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
      (e.currentTarget as HTMLElement).closest('[data-dropdown]')?.querySelector<HTMLButtonElement>('button')?.focus();
    }
  };

  const handleBlur = (setter: (v: boolean) => void, containerRef: React.RefObject<HTMLDivElement | null>) => {
    // Delay to allow focus to move within the dropdown before closing
    setTimeout(() => {
      if (containerRef.current && !containerRef.current.contains(document.activeElement)) {
        setter(false);
      }
    }, 0);
  };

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
            {/* Products dropdown */}
            <div
              className="relative"
              ref={productsRef}
              data-dropdown
              onMouseEnter={() => handleHoverEnter(setProductsOpen, productsTimeoutRef)}
              onMouseLeave={() => handleHoverLeave(setProductsOpen, productsTimeoutRef)}
              onKeyDown={handleKeyDown}
              onBlur={() => handleBlur(setProductsOpen, productsRef)}
            >
              <button
                aria-expanded={productsOpen}
                aria-haspopup="true"
                onClick={() => handleToggle(productsOpen, setProductsOpen)}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  productsOpen ? 'text-white' : 'text-dark-300 hover:text-white'
                }`}
              >
                Products
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {productsOpen && (
                <div className="absolute left-0 mt-3 w-64 bg-dark-900 border border-dark-700 rounded-xl shadow-xl overflow-hidden" role="menu">
                  <div className="py-2">
                    <a href="#online-ordering" role="menuitem" className="block px-4 py-2.5 text-sm text-dark-300 hover:text-white hover:bg-dark-800 transition-colors">
                      <div className="font-medium text-white">Online Ordering & Loyalty</div>
                      <div className="text-xs text-dark-400 mt-0.5">White-label ordering for merchants</div>
                    </a>
                    <a href="#delivery-management" role="menuitem" className="block px-4 py-2.5 text-sm text-dark-300 hover:text-white hover:bg-dark-800 transition-colors">
                      <div className="font-medium text-white">Delivery Management</div>
                      <div className="text-xs text-dark-400 mt-0.5">Dispatch, couriers & tracking</div>
                    </a>
                    <a href="#fleet-connect" role="menuitem" className="block px-4 py-2.5 text-sm text-dark-300 hover:text-white hover:bg-dark-800 transition-colors">
                      <div className="font-medium text-white">Fleet Connect & Bidding</div>
                      <div className="text-xs text-dark-400 mt-0.5">API for external fleet integration</div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Solutions dropdown */}
            <div
              className="relative"
              ref={solutionsRef}
              data-dropdown
              onMouseEnter={() => handleHoverEnter(setSolutionsOpen, solutionsTimeoutRef)}
              onMouseLeave={() => handleHoverLeave(setSolutionsOpen, solutionsTimeoutRef)}
              onKeyDown={handleKeyDown}
              onBlur={() => handleBlur(setSolutionsOpen, solutionsRef)}
            >
              <button
                aria-expanded={solutionsOpen}
                aria-haspopup="true"
                onClick={() => handleToggle(solutionsOpen, setSolutionsOpen)}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  solutionsOpen ? 'text-white' : 'text-dark-300 hover:text-white'
                }`}
              >
                Solutions
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${solutionsOpen ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {solutionsOpen && (
                <div className="absolute left-0 mt-3 w-64 bg-dark-900 border border-dark-700 rounded-xl shadow-xl overflow-hidden" role="menu">
                  <div className="py-2">
                    <a href="/solutions/tech-partners" role="menuitem" className="block px-4 py-2.5 text-sm hover:bg-dark-800 transition-colors">
                      <div className="font-medium text-white">Tech Partners & POS</div>
                      <div className="text-xs text-dark-400 mt-0.5">Embed into your platform</div>
                    </a>
                    <a href="/solutions/marketplaces" role="menuitem" className="block px-4 py-2.5 text-sm hover:bg-dark-800 transition-colors">
                      <div className="font-medium text-white">Marketplaces</div>
                      <div className="text-xs text-dark-400 mt-0.5">Local & franchise marketplaces</div>
                    </a>
                    <a href="/solutions/restaurant-chains" role="menuitem" className="block px-4 py-2.5 text-sm hover:bg-dark-800 transition-colors">
                      <div className="font-medium text-white">Restaurant Chains</div>
                      <div className="text-xs text-dark-400 mt-0.5">Multi-location & franchise</div>
                    </a>
                    <a href="/solutions/delivery-companies" role="menuitem" className="block px-4 py-2.5 text-sm hover:bg-dark-800 transition-colors">
                      <div className="font-medium text-white">Delivery Companies</div>
                      <div className="text-xs text-dark-400 mt-0.5">Fleet management & connections</div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Resources dropdown */}
            <div
              className="relative"
              ref={resourcesRef}
              data-dropdown
              onMouseEnter={() => handleHoverEnter(setResourcesOpen, resourcesTimeoutRef)}
              onMouseLeave={() => handleHoverLeave(setResourcesOpen, resourcesTimeoutRef)}
              onKeyDown={handleKeyDown}
              onBlur={() => handleBlur(setResourcesOpen, resourcesRef)}
            >
              <button
                aria-expanded={resourcesOpen}
                aria-haspopup="true"
                onClick={() => handleToggle(resourcesOpen, setResourcesOpen)}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  resourcesOpen ? 'text-white' : 'text-dark-300 hover:text-white'
                }`}
              >
                Resources
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${resourcesOpen ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {resourcesOpen && (
                <div className="absolute right-0 mt-3 w-48 bg-dark-900 border border-dark-700 rounded-xl shadow-xl overflow-hidden" role="menu">
                  <div className="py-2">
                    <a href="/docs" role="menuitem" className="block px-4 py-2.5 text-sm text-dark-300 hover:text-white hover:bg-dark-800 transition-colors">
                      Knowledge Base
                    </a>
                    <a href="/developers/api" role="menuitem" className="block px-4 py-2.5 text-sm text-dark-300 hover:text-white hover:bg-dark-800 transition-colors">
                      API Documentation
                    </a>
                    <a href="/blog" role="menuitem" className="block px-4 py-2.5 text-sm text-dark-300 hover:text-white hover:bg-dark-800 transition-colors">
                      Blog
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* About */}
            <a href="/about" className="text-sm font-medium text-dark-300 hover:text-white transition-colors">
              About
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
                  <div className="px-3 pt-3 pb-1.5">
                    <span className="text-[10px] uppercase tracking-wider text-dark-500 font-semibold">Current</span>
                  </div>
                  <a href="/" className="flex items-center gap-2.5 px-3 py-2 text-sm text-white bg-dark-800">
                    <span className="text-base">🌐</span>
                    <span className="font-medium">English</span>
                    <span className="ml-auto text-xs text-primary-400">✓</span>
                  </a>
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
              Become a Partner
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
              {/* Products */}
              <div className="pt-2">
                <span className="text-[10px] uppercase tracking-wider text-dark-500 font-semibold px-3">Products</span>
                <div className="mt-2 flex flex-col gap-1">
                  <a href="#online-ordering" onClick={() => setMobileOpen(false)} className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2">
                    Online Ordering & Loyalty
                  </a>
                  <a href="#delivery-management" onClick={() => setMobileOpen(false)} className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2">
                    Delivery Management
                  </a>
                  <a href="#fleet-connect" onClick={() => setMobileOpen(false)} className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2">
                    Fleet Connect & Bidding
                  </a>
                </div>
              </div>

              {/* Solutions */}
              <div className="mt-3 pt-3 border-t border-dark-800">
                <span className="text-[10px] uppercase tracking-wider text-dark-500 font-semibold px-3">Solutions</span>
                <div className="mt-2 flex flex-col gap-1">
                  <a href="/solutions/tech-partners" onClick={() => setMobileOpen(false)} className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2">
                    Tech Partners & POS
                  </a>
                  <a href="/solutions/marketplaces" onClick={() => setMobileOpen(false)} className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2">
                    Marketplaces
                  </a>
                  <a href="/solutions/restaurant-chains" onClick={() => setMobileOpen(false)} className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2">
                    Restaurant Chains
                  </a>
                  <a href="/solutions/delivery-companies" onClick={() => setMobileOpen(false)} className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2">
                    Delivery Companies
                  </a>
                </div>
              </div>

              <a href="#contact" onClick={() => setMobileOpen(false)} className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2 mt-2">
                Contact
              </a>
              <a href="/about" onClick={() => setMobileOpen(false)} className="text-dark-300 hover:text-white transition-colors text-sm font-medium px-3 py-2">
                About Us
              </a>

              {/* Resources */}
              <div className="mt-3 pt-3 border-t border-dark-800">
                <span className="text-[10px] uppercase tracking-wider text-dark-500 font-semibold px-3">Resources</span>
                <div className="mt-2 flex flex-col gap-1">
                  <a href="/docs" className="text-dark-400 hover:text-white transition-colors text-sm px-3 py-2">
                    Knowledge Base
                  </a>
                  <a href="/developers/api" className="text-dark-400 hover:text-white transition-colors text-sm px-3 py-2">
                    API Documentation
                  </a>
                  <a href="/blog" className="text-dark-400 hover:text-white transition-colors text-sm px-3 py-2">
                    Blog
                  </a>
                </div>
              </div>

              {/* Region */}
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
