'use client';

import { motion } from 'framer-motion';

const STEPS = [
  {
    number: '01',
    title: 'Configure',
    description: 'Set up your branding, configure delivery zones, fleet rules, and pricing. Our team helps you get everything tailored to your market.',
    color: 'text-primary-400',
    bg: 'bg-primary-600/10',
  },
  {
    number: '02',
    title: 'Integrate',
    description: 'Connect via API or use our ready-made white-label apps. We support deep integrations with POS systems, marketplaces, and custom platforms.',
    color: 'text-teal-400',
    bg: 'bg-teal-500/10',
  },
  {
    number: '03',
    title: 'Launch',
    description: 'Go live under your brand. Your merchants get a complete delivery & ordering solution. You grow revenue per merchant without building tech.',
    color: 'text-coral-400',
    bg: 'bg-coral-500/10',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
            How it works
          </h2>
          <p className="text-dark-500 text-lg max-w-2xl mx-auto">
            From integration to go-live in weeks. Our team supports you at every step.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector line */}
              {index < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-cream-300" />
              )}

              <div className="relative bg-cream-50 border border-cream-200 rounded-2xl p-8 text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${step.bg} rounded-2xl mb-6`}>
                  <span className={`text-2xl font-bold ${step.color}`}>{step.number}</span>
                </div>
                <h3 className="text-xl font-bold text-dark-900 mb-3">{step.title}</h3>
                <p className="text-dark-500 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
