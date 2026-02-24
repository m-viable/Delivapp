'use client';

import GlobalNav from '@/components/global/GlobalNav';
import Footer from '@/components/shared/Footer';
import { motion } from 'framer-motion';

const MILESTONES = [
  { year: '2014', title: 'The Spark', description: 'Our CEO left his tech management role to open a fast-dining restaurant — and discovered that on-demand delivery tech was broken.' },
  { year: '2015', title: 'DelivApp is Born', description: 'A team of engineers and former colleagues came together to build what restaurants actually needed: a real delivery management platform.' },
  { year: '2018', title: 'Beyond Delivery', description: 'Expanded into online ordering and loyalty — giving merchants a full digital stack, not just logistics.' },
  { year: '2020', title: 'Fleet Integrations', description: 'Launched external fleet connections and the bidding engine, letting businesses plug into 15+ delivery providers via one API.' },
  { year: '2023', title: 'White-Label Platform', description: 'Opened the platform to tech partners — POS providers, marketplaces, and resellers can now embed our tools under their own brand.' },
  { year: '2025', title: 'Global Expansion', description: 'Scaling beyond Israel to serve partners and merchants worldwide, with millions of orders processed annually.' },
];

const VALUES = [
  {
    title: 'Built from the Kitchen',
    description: 'We started as restaurant operators. Every feature exists because a real business needed it — not because a PM imagined it.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1.001A3.75 3.75 0 0012 18z" />
      </svg>
    ),
  },
  {
    title: 'Your Brand, Not Ours',
    description: 'We believe the best infrastructure is invisible. Your merchants see your name, your design, your experience — we power what\'s behind it.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  },
  {
    title: 'Level the Playing Field',
    description: 'Medium-sized businesses deserve the same digital tools as the big chains — without building an engineering department to get them.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
      </svg>
    ),
  },
  {
    title: 'Partners First',
    description: 'We grow when our partners grow. That means fair pricing, deep integrations, and never competing with the people who embed our platform.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
];

const STATS = [
  { value: '10M+', label: 'Orders processed' },
  { value: '2,600+', label: 'Restaurant locations' },
  { value: '19', label: 'Fleet providers connected' },
  { value: '73', label: 'Cities covered' },
];

const FOUNDERS = [
  { name: 'Yan Zagatsky', role: 'Co-Founder & CEO', bio: 'Former Software Product Manager. Left tech to open a restaurant — and ended up building the delivery platform he wished existed.' },
  { name: 'David Avraham', role: 'Co-Founder & COO', bio: 'Former Senior Software Developer. Brings deep engineering discipline to operations and product delivery.' },
  { name: 'Michael Parshin', role: 'Co-Founder & CTO', bio: 'Systems architect with a passion for scalable infrastructure. Designed the platform from day one.' },
  { name: 'Eduard Kontorovich', role: 'Co-Founder', bio: 'Full-stack engineer and early architect of DelivApp\'s core delivery management engine.' },
  { name: 'Katya Rozenoer', role: 'Co-Founder', bio: 'Product and business strategist who shaped how DelivApp serves the restaurant and delivery market.' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <GlobalNav />

      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-dark-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-600/10 border border-primary-600/20 text-primary-400 text-sm font-medium mb-6">
              Our Story
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Born in a restaurant.{' '}
              <span className="text-primary-400">Built for scale.</span>
            </h1>
            <p className="text-lg md:text-xl text-dark-300 max-w-3xl mx-auto leading-relaxed">
              In 2014, our CEO left his tech career to open a fast-dining restaurant.
              He quickly discovered that on-demand delivery technology was broken — expensive, fragmented, and built for enterprises, not real operators.
              So he gathered a team of engineers and built what restaurants actually needed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-dark-950 mb-6">Our Mission</h2>
            <p className="text-lg md:text-xl text-dark-600 leading-relaxed max-w-3xl mx-auto">
              Level the playing field for businesses that can&apos;t afford their own development department
              but still need to offer modern digital ordering and delivery — just like the big chains do.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-dark-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-dark-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-cream-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-dark-950 mb-4">What We Believe</h2>
            <p className="text-dark-600 text-lg max-w-2xl mx-auto">
              The principles that shape how we build and who we serve.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {VALUES.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <div className="w-12 h-12 bg-primary-600/10 rounded-xl flex items-center justify-center text-primary-600 mb-5">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-dark-950 mb-3">{value.title}</h3>
                <p className="text-dark-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-dark-950 mb-4">Our Journey</h2>
            <p className="text-dark-600 text-lg max-w-2xl mx-auto">
              From a single restaurant to a global platform.
            </p>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2" />

            <div className="space-y-12">
              {MILESTONES.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-start gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white -translate-x-1/2 z-10 shadow-sm" />

                  {/* Content */}
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                    <span className="text-sm font-bold text-primary-600">{milestone.year}</span>
                    <h3 className="text-lg font-bold text-dark-950 mt-1">{milestone.title}</h3>
                    <p className="text-dark-600 mt-2 leading-relaxed">{milestone.description}</p>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28 bg-dark-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The Founding Team</h2>
            <p className="text-dark-300 text-lg max-w-2xl mx-auto">
              Engineers and operators who saw the problem firsthand.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOUNDERS.map((founder, index) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-dark-900 border border-dark-800 rounded-2xl p-6"
              >
                {/* Avatar placeholder */}
                <div className="w-16 h-16 bg-dark-800 rounded-full flex items-center justify-center text-dark-500 text-xl font-bold mb-4">
                  {founder.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-lg font-bold text-white">{founder.name}</h3>
                <p className="text-primary-400 text-sm font-medium mt-1">{founder.role}</p>
                <p className="text-dark-400 text-sm mt-3 leading-relaxed">{founder.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-primary-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to partner with us?
            </h2>
            <p className="text-primary-100 text-lg mb-8 max-w-xl mx-auto">
              Whether you&apos;re a POS provider, marketplace, or delivery company — let&apos;s talk about what we can build together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/#contact"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-primary-600 rounded-xl font-semibold hover:bg-primary-50 transition-colors"
              >
                Become a Partner
              </a>
              <a
                href="/"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-primary-700 text-white rounded-xl font-semibold hover:bg-primary-800 transition-colors border border-primary-500"
              >
                Explore Products
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer blogHref="/blog" />
    </main>
  );
}
