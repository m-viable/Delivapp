'use client';

import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  companyType: 'restaurant' | 'delivery';
  content: string;
  rating: number;
  avatar: string;
  location: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'David Cohen',
    role: 'Owner',
    company: 'Shwarma King',
    companyType: 'restaurant',
    content: 'DelivApp transformed our delivery operations. We went from juggling 3 different delivery apps to having everything in one place. Our delivery costs dropped 25%.',
    rating: 5,
    avatar: 'DC',
    location: 'Tel Aviv'
  },
  {
    id: 2,
    name: 'Sarah Levy',
    role: 'Operations Manager',
    company: 'FastFleet Delivery',
    companyType: 'delivery',
    content: 'The fleet management platform is incredible. We onboarded 200 new restaurants in our first month. The technology just works.',
    rating: 5,
    avatar: 'SL',
    location: 'Haifa'
  },
  {
    id: 3,
    name: 'Michael Ben-Ari',
    role: 'CEO',
    company: 'Pizza Express Chain',
    companyType: 'restaurant',
    content: 'Having access to 19 delivery fleets means we never miss an order. During peak hours, the automatic fleet selection is a lifesaver.',
    rating: 5,
    avatar: 'MB',
    location: 'Jerusalem'
  },
  {
    id: 4,
    name: 'Yael Shapiro',
    role: 'Founder',
    company: 'QuickBite Express',
    companyType: 'delivery',
    content: 'We started as a small local fleet. DelivApp gave us access to hundreds of restaurants immediately. Our revenue tripled in 6 months.',
    rating: 5,
    avatar: 'YS',
    location: 'Rishon LeZion'
  },
  {
    id: 5,
    name: 'Amit Goldstein',
    role: 'General Manager',
    company: 'Burger Ranch',
    companyType: 'restaurant',
    content: 'The kiosk integration alone saved us 2 staff positions. Combined with the ordering system, we\'re more efficient than ever.',
    rating: 5,
    avatar: 'AG',
    location: 'Ramat Gan'
  },
  {
    id: 6,
    name: 'Rachel Mizrahi',
    role: 'COO',
    company: 'SpeedyGo Logistics',
    companyType: 'delivery',
    content: 'The backup fleet feature is genius. When we\'re at capacity, orders automatically route to partner fleets. Zero dropped orders.',
    rating: 5,
    avatar: 'RM',
    location: 'Tel Aviv'
  },
  {
    id: 7,
    name: 'Eli Peretz',
    role: 'Owner',
    company: 'Café Aroma',
    companyType: 'restaurant',
    content: 'Finally, independence from the big aggregators. Our direct orders through DelivApp have better margins and we own the customer relationship.',
    rating: 5,
    avatar: 'EP',
    location: 'Herzliya'
  },
  {
    id: 8,
    name: 'Noa Katz',
    role: 'Marketing Director',
    company: 'Sushi Tov',
    companyType: 'restaurant',
    content: 'The analytics dashboard gives us insights we never had before. We know exactly which items perform best on delivery.',
    rating: 5,
    avatar: 'NK',
    location: 'Netanya'
  },
];

export default function Testimonials() {
  const t = useTranslations('testimonials');
  const [expanded, setExpanded] = useState(false);
  const [filter, setFilter] = useState<'all' | 'restaurant' | 'delivery'>('all');

  const filteredTestimonials = testimonials.filter(
    t => filter === 'all' || t.companyType === filter
  );

  const displayedTestimonials = expanded
    ? filteredTestimonials
    : filteredTestimonials.slice(0, 4);

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark-950 mb-4 tracking-tight">
            {t('title')}
          </h2>
          <p className="text-xl text-dark-500 max-w-2xl mx-auto mb-10">
            {t('subtitle')}
          </p>

          {/* Filter Tabs */}
          <div className="inline-flex bg-dark-100 rounded-full p-1.5">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-dark-950 text-white shadow-sm'
                  : 'text-dark-500 hover:text-dark-700'
              }`}
            >
              {t('filters.all')}
            </button>
            <button
              onClick={() => setFilter('restaurant')}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                filter === 'restaurant'
                  ? 'bg-dark-950 text-white shadow-sm'
                  : 'text-dark-500 hover:text-dark-700'
              }`}
            >
              {t('filters.restaurants')}
            </button>
            <button
              onClick={() => setFilter('delivery')}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                filter === 'delivery'
                  ? 'bg-dark-950 text-white shadow-sm'
                  : 'text-dark-500 hover:text-dark-700'
              }`}
            >
              {t('filters.delivery')}
            </button>
          </div>
        </motion.div>

        {/* Testimonials Grid - Wall of Love */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {displayedTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`bg-cream-50 rounded-3xl p-6 border border-cream-200 hover:border-coral-200 transition-all ${
                  index === 0 && !expanded ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Content */}
                <p className={`text-dark-700 mb-6 leading-relaxed ${index === 0 && !expanded ? 'text-lg' : 'text-sm'}`}>
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className={`rounded-full flex items-center justify-center text-white font-bold ${
                    testimonial.companyType === 'restaurant'
                      ? 'bg-coral-500'
                      : 'bg-primary-600'
                  } ${index === 0 && !expanded ? 'w-12 h-12 text-lg' : 'w-10 h-10 text-sm'}`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className={`font-semibold text-gray-900 ${index === 0 && !expanded ? 'text-base' : 'text-sm'}`}>
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {testimonial.role}, {testimonial.company}
                    </div>
                    <div className="text-xs text-gray-400">
                      📍 {testimonial.location}
                    </div>
                  </div>
                </div>

                {/* Company Type Badge */}
                <div className="mt-4">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    testimonial.companyType === 'restaurant'
                      ? 'bg-coral-100 text-coral-700'
                      : 'bg-primary-100 text-primary-700'
                  }`}>
                    {testimonial.companyType === 'restaurant' ? t('badge.restaurant') : t('badge.delivery')}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Expand / Collapse Button */}
        {filteredTestimonials.length > 4 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <button
              onClick={() => setExpanded(!expanded)}
              className="inline-flex items-center gap-2 px-8 py-4 bg-dark-950 text-white font-semibold rounded-full hover:bg-dark-800 transition-all"
            >
              {expanded ? (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                  {t('showLess')}
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  {t('showMore')}
                </>
              )}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
