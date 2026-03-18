'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const CLOUDINARY_BASE = 'https://res.cloudinary.com/delivapp/image/upload';

const logoUrl = (id: string) =>
  `${CLOUDINARY_BASE}/w_120,h_120,c_fill,q_auto,f_auto/logos/${id}`;

const customerLogos = [
  { id: '2go', name: '2Go' },
  { id: 'oman_pizza', name: 'Oman Pizza' },
  { id: 'ontime', name: 'OnTime' },
  { id: 'sami', name: 'Sami' },
  { id: 'yago', name: 'Yago' },
  { id: 'amigo', name: 'Amigo' },
  { id: 'banzai_sushi', name: 'Banzai Sushi' },
  { id: 'btoster', name: 'Btoster' },
  { id: 'crispy_chicken', name: 'Crispy Chicken' },
  { id: 'dallah', name: 'Dallah' },
  { id: 'halafa_mexicani', name: 'Halafa Mexicani' },
  { id: 'hangar_13', name: 'Hangar 13' },
  { id: 'ish_basar', name: 'Ish Basar' },
  { id: 'jesta_pasta', name: 'Jesta Pasta' },
  { id: 'kuku', name: 'Kuki' },
  { id: 'mexican_roll', name: 'Mexican Roll' },
  { id: 'nami', name: 'Nami' },
  { id: 'origami_sushi', name: 'Origami Sushi' },
  { id: 'papadopolis', name: 'Papadopolis' },
  { id: 'pizza_bar', name: 'Pizza Bar' },
  { id: 'pizza_holiwood', name: 'Pizza Holiwood' },
  { id: 'ptita', name: 'Ptita' },
  { id: 'rapido', name: 'Rapido' },
  { id: 'shondoh', name: 'Shondoh' },
  { id: 'shushi-pizza-time', name: 'Sushi Pizza Time' },
  { id: 'shwarma_bblil', name: 'Shwarma Bblil' },
  { id: 'tolyo_mama', name: 'Tokyo Mama' },
  { id: 'wasabi_sushi', name: 'Wasabi Sushi' },
  { id: 'wine_sushi', name: 'Wine & Sushi' },
  { id: 'wrap_station', name: 'Wrap Station' },
  { id: 'yam_yam', name: 'Yam Yam' },
];

function LogoStrip() {
  return (
    <div className="flex items-center">
      {customerLogos.map((logo) => (
        <div key={logo.id} className="flex-shrink-0 mx-2.5">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-cream-50 border border-cream-200 shadow-sm hover:scale-105 transition-transform duration-200">
            <Image
              src={logoUrl(logo.id)}
              alt={logo.name}
              width={120}
              height={120}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TrustBar() {
  return (
    <section className="py-12 bg-white border-b border-cream-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-sm font-medium text-dark-400 uppercase tracking-wider mb-8"
        >
          Trusted by 2,600+ restaurants and delivery companies
        </motion.p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="overflow-hidden">
          <motion.div
            className="flex w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 40,
                ease: 'linear',
              },
            }}
          >
            <LogoStrip />
            <LogoStrip />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
