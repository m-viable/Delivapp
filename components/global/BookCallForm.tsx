'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function BookCallForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formData = new FormData(e.currentTarget);

    // Honeypot check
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
          business_type: formData.get('partner_type'),
          message: formData.get('message'),
          locale: 'en',
          source_page: 'global-homepage',
        }),
      });

      if (!res.ok) throw new Error('Failed to submit');
      setIsSubmitted(true);
    } catch {
      setError('Something went wrong. Please try again or email us at hello@delivapp.com');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSubmitted) {
    return (
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-950">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-white mb-3">Thank you!</h3>
            <p className="text-dark-300 text-lg mb-8">
              We&apos;ve received your details. Book a time that works for you:
            </p>
            <a
              href="https://calendly.com/delivapp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-all hover:shadow-lg hover:shadow-primary-600/25"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Schedule a Call on Calendly
            </a>
            <p className="text-dark-500 text-sm mt-6">
              Or we&apos;ll reach out to you within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-950">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let&apos;s talk partnership
          </h2>
          <p className="text-lg text-dark-300 max-w-2xl mx-auto">
            Tell us about your platform and we&apos;ll show you how DelivApp can power your delivery offering.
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
          {/* Honeypot */}
          <div className="absolute opacity-0 top-0 left-0 h-0 w-0 -z-10" aria-hidden="true">
            <input type="text" name="_hp" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-dark-300 mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                required
                maxLength={200}
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                placeholder="John Smith"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-dark-300 mb-2">
                Work Email *
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                required
                maxLength={320}
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                placeholder="john@company.com"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="contact-phone" className="block text-sm font-medium text-dark-300 mb-2">
                Phone
              </label>
              <input
                type="tel"
                id="contact-phone"
                name="phone"
                maxLength={30}
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                placeholder="+1 (555) 000-0000"
              />
            </div>

            {/* Company */}
            <div>
              <label htmlFor="contact-company" className="block text-sm font-medium text-dark-300 mb-2">
                Company *
              </label>
              <input
                type="text"
                id="contact-company"
                name="company"
                required
                maxLength={200}
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                placeholder="Your company name"
              />
            </div>

            {/* Partner Type */}
            <div className="md:col-span-2">
              <label htmlFor="contact-partner-type" className="block text-sm font-medium text-dark-300 mb-2">
                What best describes you?
              </label>
              <select
                id="contact-partner-type"
                name="partner_type"
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
              >
                <option value="">Select an option</option>
                <option value="pos_provider">POS Provider</option>
                <option value="marketplace">Marketplace / Aggregator</option>
                <option value="reseller">Reseller / Distributor</option>
                <option value="tech_platform">Tech Platform</option>
                <option value="delivery_company">Delivery Company</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Message */}
            <div className="md:col-span-2">
              <label htmlFor="contact-message" className="block text-sm font-medium text-dark-300 mb-2">
                Tell us about your needs
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                maxLength={5000}
                className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
                placeholder="How many merchants do you serve? What markets are you in? What products are you interested in?"
              />
            </div>
          </div>

          {error && (
            <p className="mt-4 text-red-400 text-sm" role="alert">{error}</p>
          )}

          <div className="mt-8 text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-3 px-10 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-all hover:shadow-lg hover:shadow-primary-600/25 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Book a Call'}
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
