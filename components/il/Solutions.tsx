'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function Solutions() {
  const t = useTranslations('solutions');

  return (
    <section id="solutions" className="py-24 px-4 sm:px-6 lg:px-8 bg-cream-100">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark-950 mb-4 tracking-tight">
            {t('title')}
          </h2>
          <p className="text-xl text-dark-500 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Asymmetric Layout - Restaurants wider */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Restaurants Card - Larger */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-dark-950 rounded-3xl p-10 lg:p-14 text-white group hover:bg-dark-900 transition-colors relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-coral-500/20 rounded-bl-full" />
            <div className="relative z-10">
              <div className="w-16 h-16 bg-coral-500 rounded-2xl flex items-center justify-center text-3xl mb-8">
                🍔
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                {t('restaurant.title')}
              </h3>
              <p className="text-dark-300 text-lg leading-relaxed mb-8">
                {t('restaurant.description')}
              </p>
              <div className="space-y-3">
                {[1, 2, 3, 4].map((num) => (
                  <div key={num} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-coral-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-dark-200 text-base">
                      {t(`restaurant.point${num}`)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Delivery Companies Card - Smaller */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 bg-primary-600 rounded-3xl p-10 lg:p-14 text-white group hover:bg-primary-500 transition-colors relative overflow-hidden"
          >
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-tr-full" />
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl mb-8">
                🚚
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                {t('delivery.title')}
              </h3>
              <p className="text-white/80 text-lg leading-relaxed mb-8">
                {t('delivery.description')}
              </p>
              <div className="space-y-3">
                {[1, 2, 3, 4].map((num) => (
                  <div key={num} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-primary-200 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-white/90 text-base">
                      {t(`delivery.point${num}`)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
