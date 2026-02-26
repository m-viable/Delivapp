'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';

interface PlanPricing {
  name: string;
  basePrice: number;
  ordersIncluded: number | 'unlimited';
  overageCost: number;
  usersIncluded: number | 'unlimited';
  extraUserCost: number;
  brandsIncluded: number;
  extraBrandCost: number;
  setupFee: number;
  setupIncludesFirstMonth: boolean;
  kdsIncluded: number;
  extraKdsCost: number;
  hasOwnDrivers: boolean;
  hasCourierApp: boolean;
  hasDispatchManager: boolean;
  hasRouteOptimization: boolean | 'unknown';
  isDelivApp: boolean;
}

const plans: PlanPricing[] = [
  {
    name: 'DelivApp Light',
    basePrice: 250,
    ordersIncluded: 'unlimited',
    overageCost: 0,
    usersIncluded: 'unlimited',
    extraUserCost: 0,
    brandsIncluded: 1,
    extraBrandCost: 99,
    setupFee: 250,
    setupIncludesFirstMonth: true,
    kdsIncluded: 0,
    extraKdsCost: 0,
    hasOwnDrivers: false,
    hasCourierApp: false,
    hasDispatchManager: false,
    hasRouteOptimization: false,
    isDelivApp: true,
  },
  {
    name: 'DelivApp Growth',
    basePrice: 600,
    ordersIncluded: 'unlimited',
    overageCost: 0,
    usersIncluded: 'unlimited',
    extraUserCost: 0,
    brandsIncluded: 1,
    extraBrandCost: 99,
    setupFee: 600,
    setupIncludesFirstMonth: true,
    kdsIncluded: 0,
    extraKdsCost: 0,
    hasOwnDrivers: true,
    hasCourierApp: true,
    hasDispatchManager: true,
    hasRouteOptimization: true,
    isDelivApp: true,
  },
  {
    name: 'Miley Lite',
    basePrice: 399,
    ordersIncluded: 600,
    overageCost: 0.4,
    usersIncluded: 1,
    extraUserCost: 25,
    brandsIncluded: 1,
    extraBrandCost: 169,
    setupFee: 1199,
    setupIncludesFirstMonth: false,
    kdsIncluded: 1,
    extraKdsCost: 349,
    hasOwnDrivers: true,
    hasCourierApp: true,
    hasDispatchManager: true,
    hasRouteOptimization: 'unknown',
    isDelivApp: false,
  },
  {
    name: 'Miley Standard',
    basePrice: 649,
    ordersIncluded: 2000,
    overageCost: 0.3,
    usersIncluded: 3,
    extraUserCost: 25,
    brandsIncluded: 2,
    extraBrandCost: 139,
    setupFee: 1199,
    setupIncludesFirstMonth: false,
    kdsIncluded: 2,
    extraKdsCost: 299,
    hasOwnDrivers: true,
    hasCourierApp: true,
    hasDispatchManager: true,
    hasRouteOptimization: 'unknown',
    isDelivApp: false,
  },
  {
    name: 'Miley Premium',
    basePrice: 990,
    ordersIncluded: 3500,
    overageCost: 0.25,
    usersIncluded: 5,
    extraUserCost: 25,
    brandsIncluded: 3,
    extraBrandCost: 99,
    setupFee: 1199,
    setupIncludesFirstMonth: false,
    kdsIncluded: 3,
    extraKdsCost: 199,
    hasOwnDrivers: true,
    hasCourierApp: true,
    hasDispatchManager: true,
    hasRouteOptimization: 'unknown',
    isDelivApp: false,
  },
];

function calculateMonthlyCost(plan: PlanPricing, orders: number, users: number, brands: number, kds: number): number {
  let total = plan.basePrice;

  if (plan.ordersIncluded !== 'unlimited' && orders > plan.ordersIncluded) {
    total += (orders - plan.ordersIncluded) * plan.overageCost;
  }

  if (plan.usersIncluded !== 'unlimited' && users > plan.usersIncluded) {
    total += (users - plan.usersIncluded) * plan.extraUserCost;
  }

  if (brands > plan.brandsIncluded) {
    total += (brands - plan.brandsIncluded) * plan.extraBrandCost;
  }

  if (kds > plan.kdsIncluded && plan.extraKdsCost > 0) {
    total += (kds - plan.kdsIncluded) * plan.extraKdsCost;
  }

  return total;
}

function calculateFirstMonth(plan: PlanPricing, monthlyCost: number): number {
  if (plan.setupIncludesFirstMonth) {
    return plan.setupFee;
  }
  return plan.setupFee + monthlyCost;
}

function calculateYear1(plan: PlanPricing, monthlyCost: number): number {
  const firstMonth = calculateFirstMonth(plan, monthlyCost);
  return firstMonth + (monthlyCost * 11);
}

export default function ComparisonCalculator() {
  const t = useTranslations('comparison');

  const [monthlyOrders, setMonthlyOrders] = useState(1500);
  const [users, setUsers] = useState(4);
  const [brands, setBrands] = useState(1);
  const [kdsScreens, setKdsScreens] = useState(2);

  const calculations = useMemo(() => {
    return plans.map(plan => {
      const monthly = calculateMonthlyCost(plan, monthlyOrders, users, brands, kdsScreens);
      const firstMonth = calculateFirstMonth(plan, monthly);
      const year1 = calculateYear1(plan, monthly);
      return { plan, monthly, firstMonth, year1 };
    });
  }, [monthlyOrders, users, brands, kdsScreens]);

  const delivAppPlans = calculations.filter(c => c.plan.isDelivApp);
  const mileyPlans = calculations.filter(c => !c.plan.isDelivApp);

  const bestDelivApp = delivAppPlans.reduce((a, b) => a.year1 < b.year1 ? a : b);
  const bestMiley = mileyPlans.reduce((a, b) => a.year1 < b.year1 ? a : b);
  const savings = bestMiley.year1 - bestDelivApp.year1;

  const comparisonFeatures = [
    { key: 'monthlyPrice', delivapp: '₪250-600', miley: '₪399-990', winner: 'delivapp' },
    { key: 'ordersIncluded', delivapp: 'unlimited', miley: '600-3,500', winner: 'delivapp' },
    { key: 'overageCost', delivapp: 'none', miley: '₪0.25-0.40', winner: 'delivapp' },
    { key: 'users', delivapp: 'unlimited', miley: '1-5', winner: 'delivapp' },
    { key: 'setupFee', delivapp: 'included', miley: '₪1,199+', winner: 'delivapp' },
    { key: 'ownDrivers', delivapp: 'growth', miley: 'all', winner: 'tie' },
    { key: 'courierApp', delivapp: 'growth', miley: 'all', winner: 'tie' },
    { key: 'dispatchManager', delivapp: 'growth', miley: 'all', winner: 'tie' },
    { key: 'routeOptimization', delivapp: 'growth', miley: 'unknown', winner: 'delivapp' },
  ];

  return (
    <>
      {/* Hero Section - Dark */}
      <section className="bg-dark-950 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 bg-coral-500 text-white text-sm font-medium rounded-full mb-6">
              {t('badge')}
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight">
              {t('title')}
            </h1>
            <p className="text-xl text-dark-300 max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </motion.div>

          {/* DelivApp Advantages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-16"
          >
            <p className="text-center text-dark-400 text-sm uppercase tracking-wider mb-8">{t('withDelivApp')}</p>
            <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center p-6 rounded-2xl bg-dark-900/50 border border-dark-800">
                <div className="text-4xl sm:text-5xl font-black text-teal-400">∞</div>
                <div className="text-dark-300 mt-2 text-sm font-medium">{t('features.ordersIncluded')}</div>
              </div>
              <div className="text-center p-6 rounded-2xl bg-dark-900/50 border border-dark-800">
                <div className="text-4xl sm:text-5xl font-black text-white">₪0</div>
                <div className="text-dark-300 mt-2 text-sm font-medium">{t('features.overageCost')}</div>
              </div>
              <div className="text-center p-6 rounded-2xl bg-coral-500/20 border border-coral-500/30">
                <div className="text-4xl sm:text-5xl font-black text-coral-500">₪12K+</div>
                <div className="text-coral-300 mt-2 text-sm font-medium">{t('calculator.savingsLabel')}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Head-to-Head Comparison - White */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-dark-950 mb-4 tracking-tight">
              {t('headToHead')}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="overflow-hidden rounded-3xl border border-dark-200"
          >
            <table className="w-full">
              <thead>
                <tr>
                  <th className="px-6 py-5 text-left text-sm font-semibold text-dark-500 bg-dark-50">{t('feature')}</th>
                  <th className="px-6 py-5 text-center text-sm font-bold text-white bg-primary-600">DelivApp</th>
                  <th className="px-6 py-5 text-center text-sm font-semibold text-dark-600 bg-dark-100">Miley</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature, idx) => (
                  <tr key={feature.key} className={idx % 2 === 0 ? 'bg-white' : 'bg-dark-50/50'}>
                    <td className="px-6 py-5 text-sm font-medium text-dark-700">{t(`features.${feature.key}`)}</td>
                    <td className="px-6 py-5 text-center bg-primary-50/50">
                      {feature.delivapp === 'unlimited' ? (
                        <span className="inline-flex items-center gap-2 text-primary-700 font-bold">
                          <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {t('unlimited')}
                        </span>
                      ) : feature.delivapp === 'none' ? (
                        <span className="inline-flex items-center gap-2 text-green-600 font-bold">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {t('none')}
                        </span>
                      ) : feature.delivapp === 'included' ? (
                        <span className="inline-flex items-center gap-2 text-green-600 font-bold">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {t('includedInFirstMonth')}
                        </span>
                      ) : feature.delivapp === 'growth' ? (
                        <span className="text-dark-500 text-sm">{t('inGrowthPlan')}</span>
                      ) : (
                        <span className="font-semibold text-primary-700">{feature.delivapp}</span>
                      )}
                    </td>
                    <td className="px-6 py-5 text-center text-dark-500">
                      {feature.miley === 'unknown' ? (
                        <span className="text-dark-300">?</span>
                      ) : feature.miley === 'all' ? (
                        <span className="text-sm">{t('allPlans')}</span>
                      ) : (
                        <span>{feature.miley}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Calculator Section - Dark */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-950">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
              {t('calculator.title')}
            </h2>
            <p className="text-xl text-dark-400">{t('calculator.subtitle')}</p>
          </motion.div>

          {/* Input Fields */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          >
            <div className="bg-dark-900 rounded-2xl p-6 border border-dark-800">
              <label className="block text-sm font-medium text-dark-400 mb-3">
                {t('calculator.monthlyOrders')}
              </label>
              <input
                type="number"
                value={monthlyOrders}
                onChange={(e) => setMonthlyOrders(Number(e.target.value))}
                className="w-full bg-dark-950 border-2 border-primary-500 rounded-xl px-4 py-3 text-2xl font-bold text-primary-400 focus:outline-none focus:border-primary-400"
              />
            </div>
            <div className="bg-dark-900 rounded-2xl p-6 border border-dark-800">
              <label className="block text-sm font-medium text-dark-400 mb-3">
                {t('calculator.users')}
              </label>
              <input
                type="number"
                value={users}
                onChange={(e) => setUsers(Number(e.target.value))}
                className="w-full bg-dark-950 border-2 border-primary-500 rounded-xl px-4 py-3 text-2xl font-bold text-primary-400 focus:outline-none focus:border-primary-400"
              />
            </div>
            <div className="bg-dark-900 rounded-2xl p-6 border border-dark-800">
              <label className="block text-sm font-medium text-dark-400 mb-3">
                {t('calculator.brands')}
              </label>
              <input
                type="number"
                value={brands}
                onChange={(e) => setBrands(Number(e.target.value))}
                className="w-full bg-dark-950 border-2 border-primary-500 rounded-xl px-4 py-3 text-2xl font-bold text-primary-400 focus:outline-none focus:border-primary-400"
              />
            </div>
            <div className="bg-dark-900 rounded-2xl p-6 border border-dark-800">
              <label className="block text-sm font-medium text-dark-400 mb-3">
                {t('calculator.kdsScreens')}
              </label>
              <input
                type="number"
                value={kdsScreens}
                onChange={(e) => setKdsScreens(Number(e.target.value))}
                className="w-full bg-dark-950 border-2 border-primary-500 rounded-xl px-4 py-3 text-2xl font-bold text-primary-400 focus:outline-none focus:border-primary-400"
              />
            </div>
          </motion.div>

          {/* Results Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12"
          >
            {/* DelivApp Plans */}
            <div className="bg-primary-600 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">DelivApp</h3>
              <div className="space-y-4">
                {delivAppPlans.map((calc) => (
                  <div key={calc.plan.name} className="bg-white/10 rounded-2xl p-5">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="font-bold text-white text-lg">{calc.plan.name}</div>
                        <div className="text-primary-200 text-sm">
                          {calc.plan.name.includes('Light') ? t('calculator.externalFleetsOnly') : t('calculator.ownDriversIncluded')}
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-white/20 text-white text-xs font-medium rounded-full">
                        {t('calculator.recommended')}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-primary-200 text-xs mb-1">{t('calculator.monthly')}</div>
                        <div className="text-white font-bold text-xl">₪{calc.monthly.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-primary-200 text-xs mb-1">{t('calculator.firstMonth')}</div>
                        <div className="text-white font-bold text-xl">₪{calc.firstMonth.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-primary-200 text-xs mb-1">{t('calculator.year1')}</div>
                        <div className="text-white font-black text-xl">₪{calc.year1.toLocaleString()}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Miley Plans */}
            <div className="bg-dark-800 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-dark-300 mb-6">Miley</h3>
              <div className="space-y-4">
                {mileyPlans.map((calc) => (
                  <div key={calc.plan.name} className="bg-dark-700/50 rounded-2xl p-5">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="font-bold text-dark-200 text-lg">{calc.plan.name}</div>
                        <div className="text-dark-400 text-sm">
                          {t('calculator.ordersIncluded', { count: calc.plan.ordersIncluded.toLocaleString() })}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-dark-400 text-xs mb-1">{t('calculator.monthly')}</div>
                        <div className="text-dark-200 font-bold text-xl">₪{calc.monthly.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-dark-400 text-xs mb-1">{t('calculator.firstMonth')}</div>
                        <div className="text-dark-200 font-bold text-xl">₪{calc.firstMonth.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-dark-400 text-xs mb-1">{t('calculator.year1')}</div>
                        <div className="text-dark-200 font-black text-xl">₪{calc.year1.toLocaleString()}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Savings Highlight */}
          {savings > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-coral-500 to-coral-600 rounded-3xl p-8 text-center"
            >
              <div className="text-coral-100 font-medium mb-2">{t('calculator.savingsLabel')}</div>
              <div className="text-6xl sm:text-7xl font-black text-white mb-2">₪{savings.toLocaleString()}</div>
              <div className="text-coral-100">{t('calculator.perYear')}</div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Key Advantages - Coral accent */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-coral-500 rounded-3xl p-8 text-white"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">{t('advantages.unlimited.title')}</h3>
              <p className="text-coral-100">{t('advantages.unlimited.description')}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-teal-500 rounded-3xl p-8 text-white"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">{t('advantages.setup.title')}</h3>
              <p className="text-teal-100">{t('advantages.setup.description')}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-dark-900 rounded-3xl p-8 text-white"
            >
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">{t('advantages.users.title')}</h3>
              <p className="text-dark-400">{t('advantages.users.description')}</p>
            </motion.div>
          </div>

          {/* Disclaimer */}
          <p className="text-center text-sm text-dark-400 mt-12">
            {t('disclaimer')}
          </p>
        </div>
      </section>
    </>
  );
}
