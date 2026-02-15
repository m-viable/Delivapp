'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    key: 'connect',
    color: 'bg-coral-500',
  },
  {
    number: '02',
    key: 'configure',
    color: 'bg-primary-500',
  },
  {
    number: '03',
    key: 'launch',
    color: 'bg-teal-500',
  },
];

export default function HowItWorks() {
  const t = useTranslations('howItWorks');

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            {t('title')} <em className="italic text-coral-400">{t('titleEmphasis')}</em>
          </h2>
          <p className="text-xl text-dark-300 max-w-2xl">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector Line (except last) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-px bg-gradient-to-r from-dark-700 to-transparent z-0" />
              )}

              {/* Step Card */}
              <div className="relative z-10 bg-dark-900 border border-dark-800 rounded-3xl p-8 hover:border-dark-600 transition-colors group">
                {/* Number */}
                <div className="flex items-start justify-between mb-8">
                  <span className="text-7xl lg:text-8xl font-black text-dark-800 group-hover:text-dark-700 transition-colors">
                    {step.number}
                  </span>
                  <div className={`w-4 h-4 rounded-full ${step.color}`} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-3">
                  {t(`${step.key}.title`)}
                </h3>
                <p className="text-dark-400 leading-relaxed">
                  {t(`${step.key}.description`)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <a
            href="#contact-form"
            className="inline-flex items-center gap-3 px-8 py-4 bg-coral-500 text-white font-semibold rounded-full hover:bg-coral-400 transition-all hover:shadow-lg hover:shadow-coral-500/30"
          >
            {t('cta')}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
