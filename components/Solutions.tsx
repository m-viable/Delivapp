'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

const solutions = [
  {
    key: 'restaurant',
    image: '🍔',
    color: 'from-red-500 to-orange-500'
  },
  {
    key: 'retail',
    image: '🛍️',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    key: 'grocery',
    image: '🥬',
    color: 'from-green-500 to-emerald-500'
  },
  {
    key: 'marketplace',
    image: '🏪',
    color: 'from-purple-500 to-pink-500'
  }
];

export default function Solutions() {
  const t = useTranslations('solutions');

  return (
    <section id="solutions" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('title')}</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.key}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center">
                <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${solution.color} rounded-2xl flex items-center justify-center text-5xl transform group-hover:rotate-6 transition-transform duration-300`}>
                  {solution.image}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {t(solution.key)}
                </h3>
                <div className={`h-1 w-16 mx-auto bg-gradient-to-r ${solution.color} rounded-full`}></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
