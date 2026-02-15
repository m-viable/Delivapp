'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';

export default function ContactForm() {
  const t = useTranslations('contactForm');
  const locale = useLocale();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formData = new FormData(e.currentTarget);

    // Honeypot check: if filled, silently "succeed"
    if (formData.get('_hp')) {
      setIsSubmitted(true);
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          phone: formData.get('phone'),
          company: formData.get('company'),
          business_type: formData.get('business_type'),
          message: formData.get('message'),
          locale,
          source_page: typeof window !== 'undefined' ? window.location.pathname : '',
        }),
      });

      if (!res.ok) throw new Error('Failed to submit');

      setIsSubmitted(true);
    } catch {
      setError(t('error'));
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSubmitted) {
    return (
      <section id="contact-form" className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-950">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            role="alert"
            aria-live="polite"
          >
            <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-white mb-3">{t('success.title')}</h3>
            <p className="text-dark-300 text-lg">{t('success.message')}</p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact-form" className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-950">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            {t('title')}
          </h2>
          <p className="text-xl text-dark-300 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-dark-900 border border-dark-800 rounded-3xl p-8 md:p-10"
        >
          {/* Honeypot field - hidden from real users, bots will fill it */}
          <div className="absolute opacity-0 top-0 left-0 h-0 w-0 -z-10" aria-hidden="true">
            <input
              type="text"
              name="_hp"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-dark-300 mb-2">
                {t('name')} *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                maxLength={200}
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-colors"
                placeholder={t('namePlaceholder')}
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-dark-300 mb-2">
                {t('email')} *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                maxLength={320}
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-colors"
                placeholder={t('emailPlaceholder')}
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-dark-300 mb-2">
                {t('phone')}
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                maxLength={30}
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-colors"
                placeholder={t('phonePlaceholder')}
              />
            </div>

            {/* Company */}
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-dark-300 mb-2">
                {t('company')}
              </label>
              <input
                type="text"
                id="company"
                name="company"
                maxLength={200}
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-colors"
                placeholder={t('companyPlaceholder')}
              />
            </div>

            {/* Business Type */}
            <div className="md:col-span-2">
              <label htmlFor="business_type" className="block text-sm font-medium text-dark-300 mb-2">
                {t('businessType')}
              </label>
              <select
                id="business_type"
                name="business_type"
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-colors"
              >
                <option value="">{t('businessTypePlaceholder')}</option>
                <option value="restaurant">{t('types.restaurant')}</option>
                <option value="delivery_company">{t('types.delivery')}</option>
                <option value="partner">{t('types.partner')}</option>
                <option value="driver">{t('types.driver')}</option>
                <option value="other">{t('types.other')}</option>
              </select>
            </div>

            {/* Message */}
            <div className="md:col-span-2">
              <label htmlFor="message" className="block text-sm font-medium text-dark-300 mb-2">
                {t('message')}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                maxLength={5000}
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-colors resize-none"
                placeholder={t('messagePlaceholder')}
              />
            </div>
          </div>

          {error && (
            <p className="mt-4 text-red-400 text-sm" role="alert" aria-live="polite">{error}</p>
          )}

          <div className="mt-8 text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-3 px-10 py-4 bg-coral-500 text-white font-semibold rounded-full hover:bg-coral-400 transition-all hover:shadow-lg hover:shadow-coral-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? t('submitting') : t('submit')}
              {!isSubmitting && (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
