'use client';

import { motion } from 'framer-motion';

const PLACEHOLDER_LOGOS = [
  { name: 'Partner 1', width: 'w-24' },
  { name: 'Partner 2', width: 'w-28' },
  { name: 'Partner 3', width: 'w-24' },
  { name: 'Partner 4', width: 'w-32' },
  { name: 'Partner 5', width: 'w-24' },
  { name: 'Partner 6', width: 'w-28' },
];

export default function TrustBar() {
  return (
    <section className="py-12 bg-white border-b border-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-sm font-medium text-dark-400 uppercase tracking-wider mb-8">
            Trusted by POS providers, delivery platforms & resellers
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {PLACEHOLDER_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className={`${logo.width} h-10 bg-cream-100 rounded-lg flex items-center justify-center`}
              >
                <span className="text-xs text-dark-300 font-medium">{logo.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
