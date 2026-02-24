'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function GlobalHero() {
  return (
    <section className="relative pt-32 pb-24 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-coral-500/8 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-600/10 border border-primary-600/20 rounded-full mb-6">
              <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
              <span className="text-primary-300 text-sm font-medium">Modular Platform</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
              White-Label Ordering and{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-teal-400">
                Delivery Management Solutions
              </span>
            </h1>

            <p className="text-lg md:text-xl text-dark-300 mb-4 max-w-xl">
              Online ordering, loyalty, delivery management, and fleet integration API — ready to embed into your POS, marketplace, or agency workflow.
            </p>

            <p className="text-base text-dark-400 mb-10 max-w-xl">
              Our functionality under your brand.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-all hover:shadow-lg hover:shadow-primary-600/25 text-center"
              >
                Become a Partner
              </a>
              <a
                href="#online-ordering"
                className="px-8 py-4 bg-dark-800 text-white rounded-xl font-semibold hover:bg-dark-700 transition-colors border border-dark-700 text-center"
              >
                Explore Products
              </a>
            </div>

          </motion.div>

          {/* Right — Hero image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-dark-950/50 border border-dark-800">
              <Image
                src="/images/global/hero.png"
                alt="DelivApp platform overview showing ordering, delivery, and courier management"
                width={600}
                height={450}
                className="w-full h-auto"
                priority
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-dark-900 border border-dark-700 rounded-xl px-4 py-3 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Your Brand</div>
                  <div className="text-xs text-dark-400">Fully white-labeled</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
