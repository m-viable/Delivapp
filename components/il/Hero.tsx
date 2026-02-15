'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function Hero() {
  const t = useTranslations('hero');
  const stats = useTranslations('stats');

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-cream-100 pt-24 pb-16">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream-100 via-white to-primary-50/30" />
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-40 top-1/4 w-[500px] h-[500px] bg-gradient-to-br from-primary-200/30 to-teal-200/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], rotate: [0, -5, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-20 bottom-1/4 w-[400px] h-[400px] bg-gradient-to-tl from-coral-200/20 to-primary-100/20 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-dark-950 rounded-full mb-8"
        >
          <span className="w-2 h-2 bg-coral-500 rounded-full animate-pulse"></span>
          <span className="text-white font-medium text-sm tracking-wide">
            {t('label')}
          </span>
        </motion.div>

        {/* Main Headline with italic emphasis */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-dark-950 max-w-5xl mx-auto leading-[1.05] mb-6 tracking-tight"
        >
          {t('subtitle')}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-2xl text-dark-500 max-w-2xl mx-auto mb-12"
        >
          {t('tagline')}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <a
            href="#contact-form"
            className="px-10 py-5 bg-dark-950 text-white font-semibold rounded-full hover:bg-dark-800 transition-all hover:shadow-xl hover:shadow-dark-950/20 text-lg"
          >
            {t('cta')}
          </a>
        </motion.div>

        {/* Oversized Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 bg-white/60 backdrop-blur-sm rounded-3xl p-8 md:p-10 border border-gray-100"
        >
          <div className="text-center">
            <div className="text-4xl sm:text-5xl md:text-6xl font-black text-dark-950 tracking-tight">{stats('channels')}</div>
            <div className="text-sm md:text-base text-dark-400 mt-2 font-medium">{stats('channelsLabel')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl sm:text-5xl md:text-6xl font-black text-dark-950 tracking-tight">{stats('restaurants')}</div>
            <div className="text-sm md:text-base text-dark-400 mt-2 font-medium">{stats('restaurantsLabel')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl sm:text-5xl md:text-6xl font-black text-dark-950 tracking-tight">{stats('fleets')}</div>
            <div className="text-sm md:text-base text-dark-400 mt-2 font-medium">{stats('fleetsLabel')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl sm:text-5xl md:text-6xl font-black text-dark-950 tracking-tight">{stats('couriers')}</div>
            <div className="text-sm md:text-base text-dark-400 mt-2 font-medium">{stats('couriersLabel')}</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <svg className="w-6 h-6 text-dark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}
