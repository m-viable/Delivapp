'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function CTA() {
  const t = useTranslations('cta');

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-coral-500">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            {t('title')}
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <motion.a
              href="#contact-form"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-5 bg-dark-950 text-white rounded-full font-semibold text-lg hover:bg-dark-800 transition-all hover:shadow-xl"
            >
              {t('button')}
            </motion.a>
            <span className="text-white/80 font-medium">{t('pricing')}</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-10 border-t border-white/20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">2,600</div>
              <div className="text-white/80 font-medium">{t('stats.businesses')}</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">2.5M</div>
              <div className="text-white/80 font-medium">{t('stats.orders')}</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">70+</div>
              <div className="text-white/80 font-medium">{t('stats.cities')}</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
