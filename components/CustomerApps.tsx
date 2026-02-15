'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface CustomerApp {
  id: number;
  name: string;
  category: string;
  description: string;
  logo: string;
  color: string;
  iosUrl?: string;
  androidUrl?: string;
  downloads: string;
  rating: number;
}

const customerApps: CustomerApp[] = [
  {
    id: 1,
    name: 'Shwarma King',
    category: 'Fast Food',
    description: 'Order your favorite shwarma for delivery or pickup',
    logo: 'SK',
    color: 'from-orange-500 to-red-600',
    iosUrl: '#',
    androidUrl: '#',
    downloads: '50K+',
    rating: 4.8
  },
  {
    id: 2,
    name: 'Pizza Express',
    category: 'Pizza',
    description: 'Fresh pizza delivered hot to your door',
    logo: 'PE',
    color: 'from-red-500 to-pink-600',
    iosUrl: '#',
    androidUrl: '#',
    downloads: '100K+',
    rating: 4.7
  },
  {
    id: 3,
    name: 'Sushi Tov',
    category: 'Japanese',
    description: 'Premium sushi and Japanese cuisine',
    logo: 'ST',
    color: 'from-emerald-500 to-teal-600',
    iosUrl: '#',
    androidUrl: '#',
    downloads: '25K+',
    rating: 4.9
  },
  {
    id: 4,
    name: 'Burger Ranch',
    category: 'Burgers',
    description: 'Gourmet burgers and American classics',
    logo: 'BR',
    color: 'from-amber-500 to-orange-600',
    iosUrl: '#',
    androidUrl: '#',
    downloads: '75K+',
    rating: 4.6
  },
  {
    id: 5,
    name: 'Café Aroma',
    category: 'Coffee & Bakery',
    description: 'Coffee, pastries, and light meals',
    logo: 'CA',
    color: 'from-brown-500 to-amber-700',
    iosUrl: '#',
    androidUrl: '#',
    downloads: '30K+',
    rating: 4.8
  },
  {
    id: 6,
    name: 'Hummus Factory',
    category: 'Middle Eastern',
    description: 'Authentic hummus and Israeli cuisine',
    logo: 'HF',
    color: 'from-yellow-500 to-amber-600',
    iosUrl: '#',
    androidUrl: '#',
    downloads: '20K+',
    rating: 4.7
  },
];

export default function CustomerApps() {
  const t = useTranslations('customerApps');
  const [hoveredApp, setHoveredApp] = useState<number | null>(null);

  return (
    <section id="apps" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-primary-500/20 text-primary-300 rounded-full text-sm font-medium mb-4">
            {t('badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {customerApps.map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredApp(app.id)}
              onMouseLeave={() => setHoveredApp(null)}
              className="relative bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-primary-500/50 transition-all group overflow-hidden"
            >
              {/* Glow Effect on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${app.color} opacity-0 group-hover:opacity-5 transition-opacity`} />

              {/* App Info */}
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  {/* Logo */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${app.color} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                    {app.logo}
                  </div>
                  {/* Rating */}
                  <div className="flex items-center gap-1 bg-gray-700/50 px-2 py-1 rounded-lg">
                    <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm font-medium text-white">{app.rating}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-1">{app.name}</h3>
                <p className="text-sm text-primary-400 mb-2">{app.category}</p>
                <p className="text-gray-400 text-sm mb-4">{app.description}</p>

                {/* Downloads */}
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>{app.downloads} {t('downloads')}</span>
                </div>

                {/* App Store Buttons */}
                <div className="flex gap-3">
                  {app.iosUrl && (
                    <a
                      href={app.iosUrl}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                      </svg>
                      <span className="text-sm font-medium">iOS</span>
                    </a>
                  )}
                  {app.androidUrl && (
                    <a
                      href={app.androidUrl}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.523 15.341l-.002-.001 1.721-2.988a.339.339 0 00-.124-.463.34.34 0 00-.464.124l-1.742 3.024a10.432 10.432 0 00-4.452-.992c-1.603 0-3.108.359-4.451.992l-1.742-3.024a.34.34 0 00-.464-.124.339.339 0 00-.124.463l1.721 2.988C4.088 17.089 1.5 20.636 1.5 24.747h21c0-4.111-2.588-7.658-4.977-9.406zM7.5 22.247a1.125 1.125 0 110-2.25 1.125 1.125 0 010 2.25zm9 0a1.125 1.125 0 110-2.25 1.125 1.125 0 010 2.25z"/>
                      </svg>
                      <span className="text-sm font-medium">Android</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-gray-400 mb-6">
            {t('ctaText')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact-form"
              className="px-8 py-4 bg-primary-600 text-white font-semibold rounded-full hover:bg-primary-500 transition-all hover:shadow-lg hover:shadow-primary-500/30"
            >
              {t('ctaButton')}
            </a>
            <a
              href="#"
              className="px-8 py-4 border border-gray-600 text-gray-300 font-semibold rounded-full hover:border-gray-500 hover:text-white transition-all"
            >
              {t('viewAll')}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
