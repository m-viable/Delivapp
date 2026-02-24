'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const PERSONAS = [
  {
    title: 'Tech Partners & POS Providers',
    description: 'Embed ordering and delivery into your platform. White-label everything — your merchants never see our brand.',
    href: '/solutions/tech-partners',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    products: ['Online Ordering', 'Delivery Management', 'Fleet API'],
  },
  {
    title: 'Marketplaces',
    description: 'Power your local or franchise food marketplace with ordering, delivery, and fleet management — all under your brand.',
    href: '/solutions/marketplaces',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016A3.001 3.001 0 0021 9.349m-18 0a2.999 2.999 0 00.97-1.599L5.22 3h13.56l1.25 4.75A2.999 2.999 0 0021 9.349" />
      </svg>
    ),
    products: ['Online Ordering', 'Delivery Management', 'Fleet API'],
  },
  {
    title: 'Restaurant Chains & Franchises',
    description: 'Multi-location ordering and delivery with centralized control. From a few locations to nationwide franchise networks.',
    href: '/solutions/restaurant-chains',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
    products: ['Online Ordering', 'Delivery Management'],
  },
  {
    title: 'Delivery Companies',
    description: 'Manage your own fleet with smart dispatch, or connect to platforms that need delivery through our Fleet API.',
    href: '/solutions/delivery-companies',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
    products: ['Delivery Management', 'Fleet API'],
  },
];

export default function WhoItsFor() {
  return (
    <section className="py-20 md:py-28 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Who it&apos;s for
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            Different businesses, same infrastructure. See how DelivApp fits your use case.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {PERSONAS.map((persona, index) => (
            <motion.div
              key={persona.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={persona.href}
                className="block p-8 rounded-2xl bg-dark-900 border border-dark-800 hover:border-primary-600/50 transition-all group h-full"
              >
                <div className="w-12 h-12 bg-primary-600/10 rounded-xl flex items-center justify-center text-primary-400 mb-5 group-hover:bg-primary-600/20 transition-colors">
                  {persona.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{persona.title}</h3>
                <p className="text-dark-300 leading-relaxed mb-5">{persona.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {persona.products.map((product) => (
                    <span
                      key={product}
                      className="text-xs px-2.5 py-1 bg-dark-800 text-dark-300 rounded-full border border-dark-700"
                    >
                      {product}
                    </span>
                  ))}
                </div>
                <span className="text-primary-400 text-sm font-medium group-hover:text-primary-300 transition-colors inline-flex items-center gap-1">
                  Learn more
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
