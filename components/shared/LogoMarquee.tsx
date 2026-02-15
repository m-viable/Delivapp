'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

// Restaurant logos
const restaurantLogos = [
  { name: 'Shwarma King', initials: 'SK', color: 'bg-coral-500' },
  { name: 'Pizza Express', initials: 'PE', color: 'bg-primary-600' },
  { name: 'Burger Ranch', initials: 'BR', color: 'bg-teal-500' },
  { name: 'Sushi Tov', initials: 'ST', color: 'bg-dark-700' },
  { name: 'Café Aroma', initials: 'CA', color: 'bg-coral-400' },
  { name: 'Hummus Factory', initials: 'HF', color: 'bg-primary-500' },
  { name: 'QuickBite', initials: 'QB', color: 'bg-teal-600' },
  { name: 'Metro Meals', initials: 'MM', color: 'bg-dark-600' },
  { name: 'Falafel Plus', initials: 'F+', color: 'bg-coral-600' },
  { name: 'Grill House', initials: 'GH', color: 'bg-primary-700' },
];

// Partner logos (fleets, POS, payment providers)
const partnerLogos = [
  // Delivery Fleets
  { name: 'Mishlocha', initials: 'ML', color: 'bg-orange-500', type: 'fleet' },
  { name: 'Wolt Drive', initials: 'WD', color: 'bg-teal-500', type: 'fleet' },
  { name: 'Gett Delivery', initials: 'GD', color: 'bg-amber-500', type: 'fleet' },
  { name: 'Haat', initials: 'HT', color: 'bg-purple-500', type: 'fleet' },
  { name: 'Stuart', initials: 'ST', color: 'bg-blue-500', type: 'fleet' },
  // POS Systems
  { name: 'Presto', initials: 'PR', color: 'bg-indigo-500', type: 'pos' },
  { name: 'Hashavshevet', initials: 'HS', color: 'bg-emerald-500', type: 'pos' },
  { name: 'Priority', initials: 'PY', color: 'bg-rose-500', type: 'pos' },
  // Payment Providers
  { name: 'Stripe', initials: 'SP', color: 'bg-violet-600', type: 'payment' },
  { name: 'PayPlus', initials: 'P+', color: 'bg-cyan-500', type: 'payment' },
  { name: 'Cardcom', initials: 'CC', color: 'bg-pink-500', type: 'payment' },
  { name: 'Tranzila', initials: 'TZ', color: 'bg-lime-600', type: 'payment' },
];

export default function LogoMarquee() {
  const t = useTranslations('logos');

  return (
    <section className="py-16 bg-dark-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-sm font-medium text-dark-400 uppercase tracking-wider"
        >
          {t('title')}
        </motion.p>
      </div>

      {/* Restaurant Logos Marquee - Left to Right */}
      <div className="relative mb-8">
        {/* Gradient Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark-950 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark-950 to-transparent z-10" />

        {/* Scrolling Track */}
        <div className="flex overflow-hidden">
          <motion.div
            className="flex gap-6 items-center"
            animate={{ x: [0, -1200] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
          >
            {/* Double the logos for seamless loop */}
            {[...restaurantLogos, ...restaurantLogos].map((logo, index) => (
              <div
                key={`restaurant-${logo.name}-${index}`}
                className="flex-shrink-0"
              >
                <div className="flex items-center gap-3 px-5 py-3 bg-dark-900 border border-dark-800 rounded-xl hover:border-dark-600 transition-colors">
                  <div className={`w-10 h-10 rounded-lg ${logo.color} flex items-center justify-center text-white font-bold text-sm`}>
                    {logo.initials}
                  </div>
                  <span className="text-white font-medium whitespace-nowrap">
                    {logo.name}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Partner Logos Marquee - Right to Left (opposite direction) */}
      <div className="relative">
        {/* Gradient Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark-950 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark-950 to-transparent z-10" />

        {/* Scrolling Track - Opposite Direction */}
        <div className="flex overflow-hidden">
          <motion.div
            className="flex gap-6 items-center"
            animate={{ x: [-1440, 0] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
          >
            {/* Double the logos for seamless loop */}
            {[...partnerLogos, ...partnerLogos].map((logo, index) => (
              <div
                key={`partner-${logo.name}-${index}`}
                className="flex-shrink-0"
              >
                <div className="flex items-center gap-3 px-5 py-3 bg-dark-800/50 border border-dark-700 rounded-xl hover:border-dark-500 transition-colors">
                  <div className={`w-10 h-10 rounded-lg ${logo.color} flex items-center justify-center text-white font-bold text-sm`}>
                    {logo.initials}
                  </div>
                  <span className="text-dark-200 font-medium whitespace-nowrap">
                    {logo.name}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
