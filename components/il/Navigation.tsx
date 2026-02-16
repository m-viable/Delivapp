'use client';

import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const locales = [
  { code: 'en', name: 'EN', flag: '🇺🇸' },
  { code: 'he', name: 'עב', flag: '🇮🇱' },
  { code: 'ru', name: 'RU', flag: '🇷🇺' },
];

interface NavItem {
  key: string;
  hasDropdown: boolean;
}

const navItems: NavItem[] = [
  { key: 'restaurants', hasDropdown: true },
  { key: 'delivery', hasDropdown: true },
  { key: 'partners', hasDropdown: false },
  { key: 'drivers', hasDropdown: true },
];

export default function Navigation() {
  const t = useTranslations('navigation');
  const pathname = usePathname();
  const router = useRouter();
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Path is /il/{locale}/... — locale is at index 2
  const segments = pathname.split('/');
  const currentLocale = segments[2] || 'he';
  const currentFlag = locales.find(l => l.code === currentLocale)?.flag || '🇮🇱';
  const isRTL = currentLocale === 'he';

  const switchLocale = (locale: string) => {
    // Replace the locale segment (index 2) in /il/{locale}/...
    const newSegments = [...segments];
    newSegments[2] = locale;
    // Hard navigation to re-run server component and load new messages
    window.location.href = newSegments.join('/');
  };

  const handleMouseEnter = (key: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(key);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  const renderDropdownContent = (dropdownKey: string) => {
    switch (dropdownKey) {
      case 'restaurants':
        return (
          <div className="w-[700px]" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="grid grid-cols-3 gap-8 p-8">
              {/* Business Types */}
              <div>
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                  {t('restaurantsDropdown.businessTypes')}
                </h3>
                <div className="space-y-1">
                  {['chains', 'franchises', 'groups', 'individual'].map((item) => (
                    <a
                      key={item}
                      href="#"
                      className="block px-3 py-2 text-sm text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                    >
                      {t(`restaurantsDropdown.${item}`)}
                    </a>
                  ))}
                </div>
              </div>

              {/* Solutions */}
              <div>
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                  {t('restaurantsDropdown.solutions')}
                </h3>
                <div className="space-y-1">
                  {['onlineOrdering', 'kiosk', 'ordersAggregation', 'multiFleet'].map((item) => (
                    <a
                      key={item}
                      href="#"
                      className="block px-3 py-2 text-sm text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                    >
                      {t(`restaurantsDropdown.${item}`)}
                    </a>
                  ))}
                </div>
              </div>

              {/* Resources */}
              <div>
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                  {t('restaurantsDropdown.resources')}
                </h3>
                <div className="space-y-1">
                  {['compareProviders', 'findDelivery', 'findMarketer', 'joinFacebook'].map((item) => {
                    const getHref = () => {
                      if (item === 'compareProviders') return `/il/${currentLocale}/compare`;
                      if (item === 'findDelivery') return `/il/${currentLocale}/find-provider`;
                      return '#';
                    };
                    return (
                      <a
                        key={item}
                        href={getHref()}
                        className="block px-3 py-2 text-sm text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      >
                        {t(`restaurantsDropdown.${item}`)}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );

      case 'delivery':
        return (
          <div className="w-[400px]" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                {['platform', 'backupFleet', 'newCustomers', 'findCouriers', 'advertise', 'marketplace'].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="block px-3 py-2 text-sm text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    {t(`deliveryDropdown.${item}`)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        );

      case 'drivers':
        return (
          <div className="w-[280px]" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="p-4">
              <a
                href="#"
                className="flex items-center gap-3 p-4 rounded-xl hover:bg-primary-50 transition-colors group"
              >
                <span className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center group-hover:bg-primary-100 transition-colors flex-shrink-0">
                  <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <div>
                  <span className="block text-sm font-medium text-gray-900 group-hover:text-primary-600">
                    {t('driversDropdown.findJob')}
                  </span>
                  <span className="block text-xs text-gray-500 mt-0.5">
                    {t('driversDropdown.findJobDesc')}
                  </span>
                </div>
              </a>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#home">
              <img
                src="/logo.png"
                alt="DelivApp"
                className="h-10 w-auto"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.key}
                className="relative"
                onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.key)}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                    activeDropdown === item.key
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                  }`}
                >
                  {t(item.key)}
                  {item.hasDropdown && (
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.key ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </button>

                {/* Dropdown */}
                <AnimatePresence>
                  {item.hasDropdown && activeDropdown === item.key && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.15 }}
                      className={`absolute top-full ${isRTL ? 'right-0' : 'left-0'} mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden`}
                      onMouseEnter={() => handleMouseEnter(item.key)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {renderDropdownContent(item.key)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <a
              href={`/il/${currentLocale}/docs`}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-full transition-colors"
            >
              {t('docs')}
            </a>
            <a
              href="/developers/api"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-full transition-colors"
            >
              API
            </a>
            <a
              href={`/il/${currentLocale}/blog`}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-full transition-colors"
            >
              {t('blog')}
            </a>
          </div>

          {/* Right side - Language + CTA */}
          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-1 px-3 py-2 rounded-full hover:bg-gray-50 transition-colors text-gray-600"
              >
                <span className="text-lg">{currentFlag}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`absolute ${isRTL ? 'left-0' : 'right-0'} mt-2 w-32 bg-white rounded-xl shadow-lg border border-gray-100 py-2 overflow-hidden`}
                  >
                    {locales.map((locale) => (
                      <button
                        key={locale.code}
                        onClick={() => switchLocale(locale.code)}
                        className={`w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50 transition-colors ${
                          currentLocale === locale.code ? 'bg-primary-50 text-primary-600' : 'text-gray-700'
                        }`}
                      >
                        <span className="text-lg">{locale.flag}</span>
                        <span className="text-sm font-medium">{locale.name}</span>
                      </button>
                    ))}
                    <div className="border-t border-gray-100 my-1" />
                    <a
                      href="/"
                      className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50 transition-colors text-gray-500"
                    >
                      <span className="text-lg">🌐</span>
                      <span className="text-sm font-medium">Global</span>
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* CTA Button */}
            <a
              href="#contact-form"
              className="hidden sm:block px-5 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-full hover:bg-primary-700 transition-colors shadow-sm"
            >
              {t('contact')}
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-gray-50 text-gray-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <div key={item.key}>
                  <button
                    onClick={() => item.hasDropdown && setActiveDropdown(activeDropdown === item.key ? null : item.key)}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-xl"
                  >
                    {t(item.key)}
                    {item.hasDropdown && (
                      <svg
                        className={`w-4 h-4 transition-transform ${activeDropdown === item.key ? 'rotate-180' : ''}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </button>

                  <AnimatePresence>
                    {item.hasDropdown && activeDropdown === item.key && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="py-2 bg-gray-50 rounded-xl mx-2">
                          {renderDropdownContent(item.key)}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {/* Docs link */}
              <a
                href={`/il/${currentLocale}/docs`}
                className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-xl"
              >
                {t('docs')}
              </a>

              {/* API link */}
              <a
                href="/developers/api"
                className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-xl"
              >
                API
              </a>

              {/* Blog link */}
              <a
                href={`/il/${currentLocale}/blog`}
                className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-xl"
              >
                {t('blog')}
              </a>

              {/* Global site link */}
              <a
                href="/"
                className="flex items-center gap-2 px-4 py-3 text-sm text-gray-500 hover:bg-gray-50 rounded-xl"
              >
                <span className="text-lg">🌐</span>
                <span className="font-medium">Global Site</span>
              </a>

              {/* Mobile CTA */}
              <div className="pt-4 border-t border-gray-100">
                <a
                  href="#contact-form"
                  className="block w-full text-center px-5 py-3 bg-primary-600 text-white text-sm font-medium rounded-full hover:bg-primary-700 transition-colors"
                >
                  {t('contact')}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
