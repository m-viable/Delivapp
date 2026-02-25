'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface ProductSectionProps {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  imageSrc: string;
  imageAlt: string;
  ctaText: string;
  ctaHref: string;
  ctaStyle: 'primary' | 'coral';
  imagePosition: 'left' | 'right';
  secondaryImage?: {
    src: string;
    alt: string;
  };
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

export default function ProductSection({
  id,
  badge,
  title,
  subtitle,
  description,
  features,
  imageSrc,
  imageAlt,
  ctaText,
  ctaHref,
  ctaStyle,
  imagePosition,
  secondaryImage,
  secondaryCtaText,
  secondaryCtaHref,
}: ProductSectionProps) {
  const isLeft = imagePosition === 'left';
  const ctaColors =
    ctaStyle === 'coral'
      ? 'bg-coral-500 hover:bg-coral-600 hover:shadow-coral-500/25'
      : 'bg-primary-600 hover:bg-primary-700 hover:shadow-primary-600/25';

  return (
    <section id={id} className="py-20 md:py-28 bg-white even:bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${isLeft ? '' : ''}`}>
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`${isLeft ? 'lg:order-1' : 'lg:order-2'}`}
          >
            <div className="relative">
              <div className="relative aspect-[7/5] rounded-2xl overflow-hidden shadow-xl border border-cream-200 bg-white">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              {secondaryImage && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className={`absolute -bottom-6 ${isLeft ? '-right-6' : '-left-6'} w-2/3 rounded-xl overflow-hidden shadow-xl border border-cream-200 bg-white hidden md:block`}
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={secondaryImage.src}
                      alt={secondaryImage.alt}
                      fill
                      sizes="(max-width: 1024px) 66vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Content column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`${isLeft ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-50 border border-primary-100 rounded-full mb-4">
              <span className="text-primary-600 text-xs font-semibold uppercase tracking-wider">{badge}</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-3">
              {title}
            </h2>

            <p className="text-lg text-primary-600 font-medium mb-4">
              {subtitle}
            </p>

            <p className="text-dark-500 text-base mb-8 leading-relaxed">
              {description}
            </p>

            <ul className="space-y-3 mb-10">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-dark-600 text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={ctaHref}
                className={`px-6 py-3.5 text-white rounded-xl font-semibold transition-all hover:shadow-lg text-center ${ctaColors}`}
              >
                {ctaText}
              </a>
              {secondaryCtaText && secondaryCtaHref && (
                <a
                  href={secondaryCtaHref}
                  className="px-6 py-3.5 text-dark-600 rounded-xl font-semibold border border-dark-200 hover:border-dark-300 hover:bg-cream-50 transition-all text-center"
                >
                  {secondaryCtaText}
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
