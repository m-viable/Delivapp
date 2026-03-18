'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';

const CLOUDINARY_BASE = 'https://res.cloudinary.com/delivapp/image/upload';

const logoUrl = (id: string) =>
  `${CLOUDINARY_BASE}/w_120,h_120,c_fill,q_auto,f_auto/logos/${id}`;

const logosRow1 = [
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
];

const logosRow2 = [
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

function LogoItem({ id, name }: { id: string; name: string }) {
  return (
    <div className="flex-shrink-0 mx-2.5">
      <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl overflow-hidden bg-dark-800 border border-dark-700/50 shadow-lg shadow-black/20 hover:scale-105 transition-transform duration-200">
        <Image
          src={logoUrl(id)}
          alt={name}
          width={120}
          height={120}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    </div>
  );
}

function LogoStrip({ logos }: { logos: { id: string; name: string }[] }) {
  return (
    <div className="flex items-center">
      {logos.map((logo) => (
        <LogoItem key={logo.id} {...logo} />
      ))}
    </div>
  );
}

function MarqueeRow({
  logos,
  direction = 'left',
  duration = 30,
}: {
  logos: { id: string; name: string }[];
  direction?: 'left' | 'right';
  duration?: number;
}) {
  return (
    <div className="relative">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark-950 to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark-950 to-transparent z-10" />

      <div className="overflow-hidden" dir="ltr">
        <motion.div
          className="flex w-max"
          animate={{
            x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration,
              ease: 'linear',
            },
          }}
        >
          <LogoStrip logos={logos} />
          <LogoStrip logos={logos} />
        </motion.div>
      </div>
    </div>
  );
}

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

      <div className="space-y-6">
        <MarqueeRow logos={logosRow1} direction="left" duration={30} />
        <MarqueeRow logos={logosRow2} direction="right" duration={35} />
      </div>
    </section>
  );
}
