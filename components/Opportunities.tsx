'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useState } from 'react';

type OpportunityType = 'all' | 'drivers' | 'staff' | 'marketers';
type PostedBy = 'restaurant' | 'delivery';

interface Opportunity {
  id: number;
  title: string;
  company: string;
  location: string;
  type: 'drivers' | 'staff' | 'marketers';
  postedBy: PostedBy;
  postedAgo: string;
  urgent?: boolean;
  description: string;
}

const opportunities: Opportunity[] = [
  {
    id: 1,
    title: 'Delivery Drivers Needed',
    company: 'Shwarma King',
    location: 'Tel Aviv',
    type: 'drivers',
    postedBy: 'restaurant',
    postedAgo: '2 hours ago',
    urgent: true,
    description: 'Looking for 3 drivers for evening shifts. Own vehicle required.'
  },
  {
    id: 2,
    title: 'Digital Marketing Specialist',
    company: 'Pizza Express Chain',
    location: 'Jerusalem',
    type: 'marketers',
    postedBy: 'restaurant',
    postedAgo: '5 hours ago',
    description: 'Need experienced marketer for social media and delivery app optimization.'
  },
  {
    id: 3,
    title: 'Courier Recruitment',
    company: 'FastFleet Delivery',
    location: 'Haifa',
    type: 'drivers',
    postedBy: 'delivery',
    postedAgo: '1 day ago',
    urgent: true,
    description: 'Expanding our fleet! Hiring 10+ drivers. Flexible hours, competitive pay.'
  },
  {
    id: 4,
    title: 'Kitchen Staff',
    company: 'Burger Ranch',
    location: 'Ramat Gan',
    type: 'staff',
    postedBy: 'restaurant',
    postedAgo: '1 day ago',
    description: 'Full-time kitchen positions available. Experience preferred.'
  },
  {
    id: 5,
    title: 'Growth Marketing Manager',
    company: 'SpeedyGo Logistics',
    location: 'Tel Aviv',
    type: 'marketers',
    postedBy: 'delivery',
    postedAgo: '2 days ago',
    description: 'Lead our restaurant acquisition and driver recruitment marketing.'
  },
  {
    id: 6,
    title: 'Weekend Delivery Drivers',
    company: 'Sushi Tov',
    location: 'Netanya',
    type: 'drivers',
    postedBy: 'restaurant',
    postedAgo: '2 days ago',
    description: 'Part-time drivers for Thu-Sat. Great tips!'
  },
  {
    id: 7,
    title: 'Restaurant Host / Cashier',
    company: 'Café Aroma',
    location: 'Herzliya',
    type: 'staff',
    postedBy: 'restaurant',
    postedAgo: '3 days ago',
    description: 'Customer-facing role. Hebrew and English required.'
  },
  {
    id: 8,
    title: 'Fleet Drivers - Immediate Start',
    company: 'QuickBite Express',
    location: 'Rishon LeZion',
    type: 'drivers',
    postedBy: 'delivery',
    postedAgo: '3 days ago',
    urgent: true,
    description: 'Join our growing team. Training provided. Daily pay available.'
  },
  {
    id: 9,
    title: 'Social Media Manager',
    company: 'Hummus Factory',
    location: 'Beer Sheva',
    type: 'marketers',
    postedBy: 'restaurant',
    postedAgo: '4 days ago',
    description: 'Manage our online presence across all platforms. Part-time OK.'
  },
  {
    id: 10,
    title: 'Delivery Coordinator',
    company: 'Metro Meals Delivery',
    location: 'Ashdod',
    type: 'staff',
    postedBy: 'delivery',
    postedAgo: '5 days ago',
    description: 'Dispatch and coordinate drivers. Evening shift 4pm-12am.'
  }
];

const locations = ['All Locations', 'Tel Aviv', 'Jerusalem', 'Haifa', 'Ramat Gan', 'Netanya', 'Herzliya', 'Rishon LeZion', 'Beer Sheva', 'Ashdod'];

// Map coordinates for Israeli cities (relative positions for visual map)
const cityCoordinates: Record<string, { x: number; y: number }> = {
  'Tel Aviv': { x: 28, y: 45 },
  'Jerusalem': { x: 45, y: 52 },
  'Haifa': { x: 30, y: 22 },
  'Ramat Gan': { x: 32, y: 46 },
  'Netanya': { x: 26, y: 35 },
  'Herzliya': { x: 27, y: 40 },
  'Rishon LeZion': { x: 30, y: 50 },
  'Beer Sheva': { x: 40, y: 75 },
  'Ashdod': { x: 28, y: 55 },
};

export default function Opportunities() {
  const t = useTranslations('opportunities');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<OpportunityType>('all');
  const [locationFilter, setLocationFilter] = useState('All Locations');
  const [sortBy, setSortBy] = useState('recent');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  const filteredOpportunities = opportunities
    .filter(opp => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      return (
        opp.title.toLowerCase().includes(query) ||
        opp.company.toLowerCase().includes(query) ||
        opp.description.toLowerCase().includes(query) ||
        opp.location.toLowerCase().includes(query)
      );
    })
    .filter(opp => typeFilter === 'all' || opp.type === typeFilter)
    .filter(opp => locationFilter === 'All Locations' || opp.location === locationFilter)
    .sort((a, b) => {
      if (sortBy === 'urgent') {
        return (b.urgent ? 1 : 0) - (a.urgent ? 1 : 0);
      }
      return 0; // Keep original order for 'recent'
    });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'drivers': return 'bg-blue-100 text-blue-700';
      case 'staff': return 'bg-green-100 text-green-700';
      case 'marketers': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPostedByColor = (postedBy: PostedBy) => {
    return postedBy === 'restaurant'
      ? 'bg-orange-100 text-orange-700'
      : 'bg-cyan-100 text-cyan-700';
  };

  return (
    <section id="opportunities" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            {t('subtitle')}
          </p>

          {/* Live indicator */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-green-700 text-sm font-medium">{t('livePostings')}</span>
          </div>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-6"
        >
          {/* Search Bar */}
          <div className="mb-4">
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('filters.searchPlaceholder')}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            {/* Type Filter */}
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wide">{t('filters.type')}</label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as OpportunityType)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              >
                <option value="all">{t('filters.allTypes')}</option>
                <option value="drivers">{t('filters.drivers')}</option>
                <option value="staff">{t('filters.staff')}</option>
                <option value="marketers">{t('filters.marketers')}</option>
              </select>
            </div>

            {/* Location Filter */}
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wide">{t('filters.location')}</label>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              >
                {locations.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wide">{t('filters.sort')}</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              >
                <option value="recent">{t('filters.mostRecent')}</option>
                <option value="urgent">{t('filters.urgentFirst')}</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* View Toggle & Create Posting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex justify-between items-center mb-6"
        >
          <div className="flex items-center gap-4">
            <p className="text-sm text-gray-500">
              {t('showing')} <span className="font-semibold text-gray-900">{filteredOpportunities.length}</span> {t('opportunities')}
            </p>

            {/* View Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'list'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                {t('views.list')}
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'map'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                {t('views.map')}
              </button>
            </div>
          </div>

          <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white font-semibold rounded-full hover:bg-primary-700 transition-all hover:shadow-lg text-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {t('createPosting')}
          </button>
        </motion.div>

        {/* Opportunities Feed - List View */}
        {viewMode === 'list' && (
          <div className="space-y-4">
            {filteredOpportunities.map((opp, index) => (
              <motion.div
                key={opp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg hover:border-primary-200 transition-all group"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1">
                    {/* Title & Company */}
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                            {opp.title}
                          </h3>
                          {opp.urgent && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                              {t('urgent')}
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 mt-0.5">{opp.company}</p>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${getTypeColor(opp.type)}`}>
                        {t(`types.${opp.type}`)}
                      </span>
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${getPostedByColor(opp.postedBy)}`}>
                        {t(`postedBy.${opp.postedBy}`)}
                      </span>
                      <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
                        📍 {opp.location}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm">{opp.description}</p>
                  </div>

                  {/* Right side - Time & CTA */}
                  <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-2">
                    <span className="text-xs text-gray-400 whitespace-nowrap">{opp.postedAgo}</span>
                    <button className="px-4 py-2 bg-primary-50 text-primary-700 font-medium rounded-lg hover:bg-primary-100 transition-all text-sm whitespace-nowrap">
                      {t('respond')}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Opportunities Feed - Map View */}
        {viewMode === 'map' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Map */}
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl border border-gray-200 p-4 relative min-h-[500px] overflow-hidden">
              {/* Israel Map Outline (simplified SVG) */}
              <svg
                viewBox="0 0 100 120"
                className="absolute inset-0 w-full h-full opacity-20"
                preserveAspectRatio="xMidYMid meet"
              >
                <path
                  d="M35 5 L45 8 L48 15 L45 25 L40 35 L35 45 L30 55 L28 65 L32 75 L38 85 L45 95 L50 105 L45 115 L40 110 L35 100 L30 90 L25 80 L22 70 L20 60 L22 50 L25 40 L28 30 L30 20 L32 10 Z"
                  fill="currentColor"
                  className="text-primary-300"
                />
              </svg>

              {/* City Markers */}
              {Object.entries(cityCoordinates).map(([city, coords]) => {
                const cityOpportunities = filteredOpportunities.filter(opp => opp.location === city);
                const count = cityOpportunities.length;
                if (count === 0) return null;

                return (
                  <motion.button
                    key={city}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.2 }}
                    onClick={() => setSelectedCity(selectedCity === city ? null : city)}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 z-10 ${
                      selectedCity === city ? 'z-20' : ''
                    }`}
                    style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                  >
                    <div className={`relative ${selectedCity === city ? 'scale-110' : ''}`}>
                      {/* Pulse animation */}
                      <span className="absolute inset-0 rounded-full bg-primary-400 animate-ping opacity-30" />
                      {/* Marker */}
                      <div className={`relative flex items-center justify-center w-10 h-10 rounded-full shadow-lg transition-all ${
                        selectedCity === city
                          ? 'bg-primary-600 ring-4 ring-primary-200'
                          : 'bg-primary-500 hover:bg-primary-600'
                      }`}>
                        <span className="text-white font-bold text-sm">{count}</span>
                      </div>
                      {/* City label */}
                      <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 px-2 py-0.5 bg-white rounded shadow-sm text-xs font-medium whitespace-nowrap ${
                        selectedCity === city ? 'text-primary-700' : 'text-gray-700'
                      }`}>
                        {city}
                      </div>
                    </div>
                  </motion.button>
                );
              })}

              {/* Map Legend */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-lg p-3 shadow-sm">
                <p className="text-xs font-medium text-gray-700 mb-2">{t('map.legend')}</p>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <div className="w-4 h-4 rounded-full bg-primary-500" />
                  <span>{t('map.opportunitiesCount')}</span>
                </div>
              </div>
            </div>

            {/* Side Panel - City Opportunities */}
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {selectedCity ? (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">📍 {selectedCity}</h3>
                    <button
                      onClick={() => setSelectedCity(null)}
                      className="text-sm text-gray-500 hover:text-gray-700"
                    >
                      {t('map.showAll')}
                    </button>
                  </div>
                  {filteredOpportunities
                    .filter(opp => opp.location === selectedCity)
                    .map((opp) => (
                      <div
                        key={opp.id}
                        className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md hover:border-primary-200 transition-all"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium text-gray-900">{opp.title}</h4>
                              {opp.urgent && (
                                <span className="px-1.5 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded">
                                  {t('urgent')}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{opp.company}</p>
                            <div className="flex gap-2">
                              <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getTypeColor(opp.type)}`}>
                                {t(`types.${opp.type}`)}
                              </span>
                            </div>
                          </div>
                          <button className="px-3 py-1.5 bg-primary-50 text-primary-700 font-medium rounded-lg hover:bg-primary-100 transition-all text-sm">
                            {t('respond')}
                          </button>
                        </div>
                      </div>
                    ))}
                </>
              ) : (
                <>
                  <p className="text-sm text-gray-500 mb-4">{t('map.clickCity')}</p>
                  {filteredOpportunities.slice(0, 5).map((opp) => (
                    <div
                      key={opp.id}
                      className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md hover:border-primary-200 transition-all cursor-pointer"
                      onClick={() => setSelectedCity(opp.location)}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 mb-1">{opp.title}</h4>
                          <p className="text-sm text-gray-600">{opp.company}</p>
                          <p className="text-xs text-gray-400 mt-1">📍 {opp.location}</p>
                        </div>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getTypeColor(opp.type)}`}>
                          {t(`types.${opp.type}`)}
                        </span>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        )}

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-8"
        >
          <button className="px-6 py-3 border-2 border-gray-200 text-gray-700 font-medium rounded-full hover:border-primary-300 hover:text-primary-700 transition-all">
            {t('loadMore')}
          </button>
        </motion.div>

        {/* Network Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white text-center"
        >
          <h3 className="text-xl font-bold mb-2">{t('networkCta.title')}</h3>
          <p className="text-primary-100 mb-6">{t('networkCta.subtitle')}</p>
          <div className="flex flex-wrap justify-center gap-8 mb-6">
            <div>
              <div className="text-3xl font-bold">2,600+</div>
              <div className="text-primary-200 text-sm">{t('networkCta.restaurants')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold">19,000+</div>
              <div className="text-primary-200 text-sm">{t('networkCta.couriers')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold">19</div>
              <div className="text-primary-200 text-sm">{t('networkCta.fleets')}</div>
            </div>
          </div>
          <button className="px-6 py-3 bg-white text-primary-700 font-semibold rounded-full hover:bg-primary-50 transition-all">
            {t('networkCta.joinButton')}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
