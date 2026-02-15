'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';

type District = 'all' | 'north' | 'haifa' | 'center' | 'telAviv' | 'jerusalem' | 'south';
type Provider = 'all' | 'delivappFleet' | 'mishlocha' | 'wolt' | 'gett' | 'haat';

interface CityData {
  city: string;
  cityHe: string;
  district: Exclude<District, 'all'>;
  providers: {
    delivappFleet: boolean;
    mishlocha: boolean;
    wolt: boolean;
    gett: boolean;
    haat: boolean;
  };
}

const deliveryProviders: CityData[] = [
  // מחוז הצפון - North
  { city: 'Umm al-Fahm', cityHe: 'אום אל-פחם', district: 'north', providers: { delivappFleet: false, mishlocha: false, wolt: false, gett: false, haat: true } },
  { city: 'Tiberias', cityHe: 'טבריה', district: 'north', providers: { delivappFleet: true, mishlocha: false, wolt: false, gett: false, haat: false } },
  { city: 'Tamra', cityHe: 'טמרה', district: 'north', providers: { delivappFleet: false, mishlocha: false, wolt: false, gett: false, haat: true } },
  { city: 'Karmiel', cityHe: 'כרמיאל', district: 'north', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: false, haat: true } },
  { city: 'Yokneam', cityHe: 'יוקנעם', district: 'north', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: 'Migdal HaEmek', cityHe: 'מגדל העמק', district: 'north', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: "Ma'alot-Tarshiha", cityHe: 'מעלות-תרשיחא', district: 'north', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: 'Nahariya', cityHe: 'נהריה', district: 'north', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: false, haat: true } },
  { city: 'Nof HaGalil', cityHe: 'נוף הגליל', district: 'north', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: true } },
  { city: 'Nazareth', cityHe: 'נצרת', district: 'north', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: true } },
  { city: 'Acre', cityHe: 'עכו', district: 'north', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: false, haat: true } },
  { city: 'Caesarea', cityHe: 'קיסריה', district: 'north', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: 'Afula', cityHe: 'עפולה', district: 'north', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: false, haat: true } },
  { city: 'Safed', cityHe: 'צפת', district: 'north', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: 'Kiryat Shmona', cityHe: 'קריית שמונה', district: 'north', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: "Shfar'am", cityHe: 'שפרעם', district: 'north', providers: { delivappFleet: false, mishlocha: false, wolt: false, gett: false, haat: true } },

  // מחוז חיפה - Haifa
  { city: 'Or Akiva', cityHe: 'אור עקיבא', district: 'haifa', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: true, haat: false } },
  { city: 'Baqa al-Gharbiyye', cityHe: 'באקה אל-גרבייה', district: 'haifa', providers: { delivappFleet: false, mishlocha: false, wolt: false, gett: false, haat: true } },
  { city: 'Binyamina', cityHe: 'בנימינה', district: 'haifa', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: "Zikhron Ya'akov", cityHe: 'זכרון יעקב', district: 'haifa', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: 'Hadera', cityHe: 'חדרה', district: 'haifa', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: false, haat: false } },
  { city: 'Pardes Hanna', cityHe: 'פרדה חנה', district: 'haifa', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: 'Haifa & Krayot', cityHe: 'חיפה והקריות', district: 'haifa', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: true } },
  { city: 'Tirat Carmel', cityHe: 'טירת כרמל', district: 'haifa', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: true, haat: false } },
  { city: 'Yokneam Illit', cityHe: 'יקנעם עילית', district: 'haifa', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: 'Nesher', cityHe: 'נשר', district: 'haifa', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: true, haat: false } },

  // מחוז המרכז - Center
  { city: 'Elad', cityHe: 'אלעד', district: 'center', providers: { delivappFleet: false, mishlocha: false, wolt: false, gett: false, haat: false } },
  { city: "Giv'at Shmuel", cityHe: 'גבעת שמואל', district: 'center', providers: { delivappFleet: false, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Hod HaSharon', cityHe: 'הוד השרון', district: 'center', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Herzliya', cityHe: 'הרצליה', district: 'center', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Yehud-Monosson', cityHe: 'יהוד-מונוסון', district: 'center', providers: { delivappFleet: false, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Yavne', cityHe: 'יבנה', district: 'center', providers: { delivappFleet: false, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Kfar Yona', cityHe: 'כפר יונה', district: 'center', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: 'Kfar Saba', cityHe: 'כפר סבא', district: 'center', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Lod', cityHe: 'לוד', district: 'center', providers: { delivappFleet: false, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: "Modi'in", cityHe: 'מודיעין-מכבים-רעות', district: 'center', providers: { delivappFleet: false, mishlocha: true, wolt: true, gett: true, haat: true } },
  { city: 'Nes Ziona', cityHe: 'נס ציונה', district: 'center', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Netanya', cityHe: 'נתניה', district: 'center', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Petah Tikva', cityHe: 'פתח תקווה', district: 'center', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Kalansawe', cityHe: 'קלנסווה', district: 'center', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: true } },
  { city: 'Kiryat Ono', cityHe: 'קריית אונו', district: 'center', providers: { delivappFleet: false, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Rosh HaAyin', cityHe: 'ראש העין', district: 'center', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: 'Rishon LeZion', cityHe: 'ראשון לציון', district: 'center', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Ramla', cityHe: 'רמלה', district: 'center', providers: { delivappFleet: false, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: "Ra'anana", cityHe: 'רעננה', district: 'center', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Rehovot', cityHe: 'רחובות', district: 'center', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Tayibe', cityHe: 'טייבה', district: 'center', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: true } },
  { city: 'Tira', cityHe: 'טירה', district: 'center', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: true } },
  { city: 'Kafr Qasim', cityHe: 'כפר קאסם', district: 'center', providers: { delivappFleet: false, mishlocha: false, wolt: false, gett: false, haat: true } },

  // מחוז תל אביב - Tel Aviv
  { city: 'Or Yehuda', cityHe: 'אור יהודה', district: 'telAviv', providers: { delivappFleet: false, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Bat Yam', cityHe: 'בת ים', district: 'telAviv', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Bnei Brak', cityHe: 'בני ברק', district: 'telAviv', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Givatayim', cityHe: 'גבעתיים', district: 'telAviv', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Holon', cityHe: 'חולון', district: 'telAviv', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Ramat Gan', cityHe: 'רמת גן', district: 'telAviv', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Ramat HaSharon', cityHe: 'רמת השרון', district: 'telAviv', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Tel Aviv-Yafo', cityHe: 'תל אביב-יפו', district: 'telAviv', providers: { delivappFleet: true, mishlocha: true, wolt: true, gett: true, haat: false } },

  // מחוז ירושלים - Jerusalem
  { city: 'Beit Shemesh', cityHe: 'בית שמש', district: 'jerusalem', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: 'Jerusalem', cityHe: 'ירושלים', district: 'jerusalem', providers: { delivappFleet: false, mishlocha: true, wolt: true, gett: true, haat: true } },
  { city: "Ma'ale Adumim", cityHe: 'מעלה אדומים', district: 'jerusalem', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: false } },

  // מחוז הדרום - South
  { city: 'Ofakim', cityHe: 'אופקים', district: 'south', providers: { delivappFleet: true, mishlocha: false, wolt: false, gett: false, haat: false } },
  { city: 'Eilat', cityHe: 'אילת', district: 'south', providers: { delivappFleet: false, mishlocha: true, wolt: true, gett: false, haat: false } },
  { city: 'Ashdod', cityHe: 'אשדוד', district: 'south', providers: { delivappFleet: false, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Ashkelon', cityHe: 'אשקלון', district: 'south', providers: { delivappFleet: false, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Beer Sheva', cityHe: 'באר שבע', district: 'south', providers: { delivappFleet: false, mishlocha: true, wolt: true, gett: true, haat: false } },
  { city: 'Dimona', cityHe: 'דימונה', district: 'south', providers: { delivappFleet: false, mishlocha: false, wolt: false, gett: false, haat: false } },
  { city: 'Netivot', cityHe: 'נתיבות', district: 'south', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: 'Arad', cityHe: 'ערד', district: 'south', providers: { delivappFleet: false, mishlocha: false, wolt: false, gett: false, haat: false } },
  { city: 'Rahat', cityHe: 'רהט', district: 'south', providers: { delivappFleet: false, mishlocha: false, wolt: false, gett: false, haat: true } },
  { city: 'Sderot', cityHe: 'שדרות', district: 'south', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: 'Kiryat Gat', cityHe: 'קריית גת', district: 'south', providers: { delivappFleet: true, mishlocha: false, wolt: true, gett: false, haat: false } },
  { city: 'Kiryat Malakhi', cityHe: 'קריית מלאכי', district: 'south', providers: { delivappFleet: false, mishlocha: false, wolt: true, gett: false, haat: false } },
];

const districtCoordinates: Record<string, { x: number; y: number }> = {
  'north': { x: 35, y: 15 },
  'haifa': { x: 28, y: 28 },
  'center': { x: 32, y: 45 },
  'telAviv': { x: 25, y: 48 },
  'jerusalem': { x: 48, y: 52 },
  'south': { x: 38, y: 75 },
};

const providerColors: Record<string, { bg: string; text: string }> = {
  delivappFleet: { bg: 'bg-primary-100', text: 'text-primary-700' },
  mishlocha: { bg: 'bg-coral-100', text: 'text-coral-700' },
  wolt: { bg: 'bg-teal-100', text: 'text-teal-700' },
  gett: { bg: 'bg-orange-100', text: 'text-orange-700' },
  haat: { bg: 'bg-purple-100', text: 'text-purple-700' },
};

export default function FindDeliveryProvider() {
  const t = useTranslations('findProvider');

  const [searchQuery, setSearchQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState<District>('all');
  const [providerFilter, setProviderFilter] = useState<Provider>('all');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  const filteredCities = useMemo(() => {
    return deliveryProviders
      .filter(city => {
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          if (!city.city.toLowerCase().includes(query) && !city.cityHe.includes(searchQuery)) {
            return false;
          }
        }
        if (districtFilter !== 'all' && city.district !== districtFilter) {
          return false;
        }
        if (providerFilter !== 'all' && !city.providers[providerFilter]) {
          return false;
        }
        return true;
      });
  }, [searchQuery, districtFilter, providerFilter]);

  const getProviderCount = (city: CityData) => {
    return Object.values(city.providers).filter(Boolean).length;
  };

  const getCitiesByDistrict = (district: string) => {
    return filteredCities.filter(city => city.district === district);
  };

  const districts = ['north', 'haifa', 'center', 'telAviv', 'jerusalem', 'south'];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-dark-950 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 bg-teal-500 text-white text-sm font-medium rounded-full mb-6">
              {t('badge')}
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight">
              {t('title')}
            </h1>
            <p className="text-xl text-dark-300 max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
          >
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-black text-teal-400">{t('stats.cities')}</div>
              <div className="text-dark-400 mt-2 text-sm">{t('stats.citiesLabel')}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-black text-coral-500">{t('stats.providers')}</div>
              <div className="text-dark-400 mt-2 text-sm">{t('stats.providersLabel')}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-black text-white">{t('stats.districts')}</div>
              <div className="text-dark-400 mt-2 text-sm">{t('stats.districtsLabel')}</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200 sticky top-20 z-40">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('filters.searchPlaceholder')}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* District Filter */}
            <select
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value as District)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">{t('filters.allDistricts')}</option>
              <option value="north">{t('districts.north')}</option>
              <option value="haifa">{t('districts.haifa')}</option>
              <option value="center">{t('districts.center')}</option>
              <option value="telAviv">{t('districts.telAviv')}</option>
              <option value="jerusalem">{t('districts.jerusalem')}</option>
              <option value="south">{t('districts.south')}</option>
            </select>

            {/* Provider Filter */}
            <select
              value={providerFilter}
              onChange={(e) => setProviderFilter(e.target.value as Provider)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">{t('filters.allProviders')}</option>
              <option value="delivappFleet">{t('providers.delivappFleet')}</option>
              <option value="mishlocha">{t('providers.mishlocha')}</option>
              <option value="wolt">{t('providers.wolt')}</option>
              <option value="gett">{t('providers.gett')}</option>
              <option value="haat">{t('providers.haat')}</option>
            </select>

            {/* View Toggle */}
            <div className="flex bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                {t('views.list')}
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === 'map' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                {t('views.map')}
              </button>
            </div>
          </div>

          <div className="mt-4 text-sm text-gray-500">
            {t('showing')} <span className="font-semibold text-gray-900">{filteredCities.length}</span> {t('cities')}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 min-h-[60vh]">
        <div className="max-w-6xl mx-auto">
          {viewMode === 'list' ? (
            <div className="space-y-4">
              {filteredCities.map((city, index) => (
                <motion.div
                  key={city.city}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.02 }}
                  className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg hover:border-primary-200 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{city.cityHe}</h3>
                        <span className="text-gray-400 text-sm">({city.city})</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span>📍 {t(`districts.${city.district}`)}</span>
                        <span>•</span>
                        <span>{getProviderCount(city)} {t('availableProviders')}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {Object.entries(city.providers).map(([provider, available]) => (
                        available && (
                          <span
                            key={provider}
                            className={`px-3 py-1.5 rounded-full text-sm font-medium ${providerColors[provider].bg} ${providerColors[provider].text}`}
                          >
                            {t(`providers.${provider}`)}
                          </span>
                        )
                      ))}
                      {getProviderCount(city) === 0 && (
                        <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-gray-100 text-gray-500">
                          {t('noProviders')}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* District Cards Grid */}
              <div className="grid grid-cols-2 gap-4">
                {districts.map((district) => {
                  const cities = getCitiesByDistrict(district);
                  const count = cities.length;
                  const colors: Record<string, string> = {
                    north: 'bg-teal-500 hover:bg-teal-600',
                    haifa: 'bg-coral-500 hover:bg-coral-600',
                    center: 'bg-primary-500 hover:bg-primary-600',
                    telAviv: 'bg-orange-500 hover:bg-orange-600',
                    jerusalem: 'bg-purple-500 hover:bg-purple-600',
                    south: 'bg-amber-500 hover:bg-amber-600',
                  };
                  const selectedColors: Record<string, string> = {
                    north: 'bg-teal-600 ring-4 ring-teal-200',
                    haifa: 'bg-coral-600 ring-4 ring-coral-200',
                    center: 'bg-primary-600 ring-4 ring-primary-200',
                    telAviv: 'bg-orange-600 ring-4 ring-orange-200',
                    jerusalem: 'bg-purple-600 ring-4 ring-purple-200',
                    south: 'bg-amber-600 ring-4 ring-amber-200',
                  };

                  return (
                    <motion.button
                      key={district}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedDistrict(selectedDistrict === district ? null : district)}
                      className={`p-6 rounded-2xl text-white transition-all ${
                        selectedDistrict === district
                          ? selectedColors[district]
                          : colors[district]
                      }`}
                    >
                      <div className="text-4xl font-black mb-2">{count}</div>
                      <div className="text-sm font-medium opacity-90">{t(`districts.${district}`)}</div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Side Panel */}
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {selectedDistrict ? (
                  <>
                    <div className="flex items-center justify-between mb-4 sticky top-0 bg-gray-50 py-2">
                      <h3 className="text-xl font-bold text-gray-900">
                        📍 {t(`districts.${selectedDistrict}`)}
                      </h3>
                      <button
                        onClick={() => setSelectedDistrict(null)}
                        className="text-sm text-gray-500 hover:text-gray-700"
                      >
                        {t('views.showAll')}
                      </button>
                    </div>
                    {getCitiesByDistrict(selectedDistrict).map((city) => (
                      <div
                        key={city.city}
                        className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-all"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className="font-bold text-gray-900">{city.cityHe}</h4>
                            <p className="text-sm text-gray-500">{city.city}</p>
                          </div>
                          <span className="text-xs text-gray-400">
                            {getProviderCount(city)} {t('providersCount')}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-3">
                          {Object.entries(city.providers).map(([provider, available]) => (
                            available && (
                              <span
                                key={provider}
                                className={`px-2 py-0.5 rounded-full text-xs font-medium ${providerColors[provider].bg} ${providerColors[provider].text}`}
                              >
                                {t(`providers.${provider}`)}
                              </span>
                            )
                          ))}
                        </div>
                      </div>
                    ))}
                  </>
                ) : (
                  <>
                    <p className="text-gray-500 mb-4">{t('selectDistrict')}</p>
                    {filteredCities.slice(0, 10).map((city) => (
                      <div
                        key={city.city}
                        className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-all cursor-pointer"
                        onClick={() => setSelectedDistrict(city.district)}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className="font-bold text-gray-900">{city.cityHe}</h4>
                            <p className="text-xs text-gray-400">📍 {t(`districts.${city.district}`)}</p>
                          </div>
                          <span className="text-xs text-gray-400">
                            {getProviderCount(city)} {t('providersCount')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-dark-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t('cta.title')}
          </h2>
          <p className="text-dark-300 mb-8">
            {t('cta.subtitle')}
          </p>
          <a
            href="#contact-form"
            className="inline-flex items-center gap-2 px-8 py-4 bg-teal-500 text-white font-bold rounded-full hover:bg-teal-600 transition-colors"
          >
            {t('cta.button')}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>
    </>
  );
}
