'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface UseCase {
  title: string;
  description: string;
}

interface ProductFit {
  name: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
}

interface SolutionPageLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  heroImage?: string;
  heroImageAlt?: string;
  useCases: UseCase[];
  productFit: ProductFit[];
  ctaTitle?: string;
  ctaDescription?: string;
}

export default function SolutionPageLayout({
  badge,
  title,
  subtitle,
  description,
  heroImage,
  heroImageAlt,
  useCases,
  productFit,
  ctaTitle = "Let's talk about your needs",
  ctaDescription = "Tell us about your business and we'll show you how DelivApp fits.",
}: SolutionPageLayoutProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-dark-950 to-dark-900 overflow-hidden">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-600/10 border border-primary-600/20 rounded-full mb-6">
                <span className="text-primary-300 text-xs font-semibold uppercase tracking-wider">{badge}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
                {title}
              </h1>
              <p className="text-lg md:text-xl text-primary-300 font-medium mb-4">
                {subtitle}
              </p>
              <p className="text-base text-dark-300 mb-8 max-w-xl leading-relaxed">
                {description}
              </p>
              <a
                href="#contact"
                className="inline-block px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-all hover:shadow-lg hover:shadow-primary-600/25"
              >
                Book a Call
              </a>
            </motion.div>

            {heroImage && (
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="hidden lg:block"
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-dark-800">
                  <Image
                    src={heroImage}
                    alt={heroImageAlt || ''}
                    width={600}
                    height={450}
                    className="w-full h-auto"
                    priority
                  />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
              Use cases
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((uc, i) => (
              <motion.div
                key={uc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-cream-50 border border-cream-200"
              >
                <h3 className="text-lg font-bold text-dark-900 mb-2">{uc.title}</h3>
                <p className="text-dark-500 text-sm leading-relaxed">{uc.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products for you */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
              Products for you
            </h2>
            <p className="text-dark-500 text-lg">
              Which DelivApp products fit your needs
            </p>
          </motion.div>

          <div className="space-y-8">
            {productFit.map((product, i) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl border border-cream-200 p-8 md:p-10"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-dark-900 mb-2">{product.name}</h3>
                    <p className="text-dark-500 mb-6">{product.description}</p>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {product.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <svg className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-dark-600 text-sm">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex-shrink-0">
                    <a
                      href={product.ctaHref}
                      className="inline-block px-6 py-3 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-all text-sm"
                    >
                      {product.ctaText}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-20 bg-dark-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {ctaTitle}
            </h2>
            <p className="text-dark-300 text-lg mb-10">
              {ctaDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/#contact"
                className="px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-all hover:shadow-lg hover:shadow-primary-600/25"
              >
                Book a Call
              </a>
              <a
                href="/"
                className="px-8 py-4 bg-dark-800 text-white rounded-xl font-semibold hover:bg-dark-700 transition-colors border border-dark-700"
              >
                Back to Products
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
