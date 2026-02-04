'use client';

import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';

const locales = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'he', name: 'עברית', flag: '🇮🇱' },
];

export default function Navigation() {
  const t = useTranslations('navigation');
  const pathname = usePathname();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const currentLocale = pathname.split('/')[1] || 'en';

  const changeLocale = (newLocale: string) => {
    const newPathname = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    router.push(newPathname);
    setIsLangOpen(false);
  };

  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Image
              src="/delivapp-logo.svg"
              alt="Delivapp Logo"
              width={160}
              height={40}
              priority
              className="h-10 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-primary-600 transition">
              {t('home')}
            </a>
            <a href="#features" className="text-gray-700 hover:text-primary-600 transition">
              {t('features')}
            </a>
            <a href="#solutions" className="text-gray-700 hover:text-primary-600 transition">
              {t('solutions')}
            </a>
            <a href="#pricing" className="text-gray-700 hover:text-primary-600 transition">
              {t('pricing')}
            </a>
            <a href="#contact" className="text-gray-700 hover:text-primary-600 transition">
              {t('contact')}
            </a>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
              >
                <span>{locales.find(l => l.code === currentLocale)?.flag}</span>
                <span className="text-sm font-medium">
                  {locales.find(l => l.code === currentLocale)?.code.toUpperCase()}
                </span>
                <svg
                  className={`w-4 h-4 transition-transform ${isLangOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border border-gray-100">
                  {locales.map((locale) => (
                    <button
                      key={locale.code}
                      onClick={() => changeLocale(locale.code)}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center space-x-3 ${
                        currentLocale === locale.code ? 'bg-primary-50 text-primary-600' : ''
                      }`}
                    >
                      <span>{locale.flag}</span>
                      <span>{locale.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-primary-600"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <a href="#home" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
              {t('home')}
            </a>
            <a href="#features" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
              {t('features')}
            </a>
            <a href="#solutions" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
              {t('solutions')}
            </a>
            <a href="#pricing" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
              {t('pricing')}
            </a>
            <a href="#contact" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
              {t('contact')}
            </a>
            <div className="pt-2 border-t">
              {locales.map((locale) => (
                <button
                  key={locale.code}
                  onClick={() => changeLocale(locale.code)}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-50 rounded-lg flex items-center space-x-3 ${
                    currentLocale === locale.code ? 'bg-primary-50 text-primary-600' : ''
                  }`}
                >
                  <span>{locale.flag}</span>
                  <span>{locale.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
