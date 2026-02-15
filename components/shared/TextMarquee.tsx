'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function TextMarquee() {
  const t = useTranslations('textMarquee');

  const statements = [
    t('statement1'),
    t('statement2'),
    t('statement3'),
    t('statement4'),
  ];

  return (
    <section className="py-8 bg-dark-950 overflow-hidden">
      <div className="relative">
        {/* Scrolling Track */}
        <div className="flex overflow-hidden">
          <motion.div
            className="flex items-center whitespace-nowrap"
            animate={{ x: [0, -2000] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
          >
            {/* Triple the statements for seamless loop */}
            {[...statements, ...statements, ...statements].map((statement, index) => (
              <span
                key={index}
                className="flex items-center text-2xl md:text-4xl font-bold tracking-tight mx-8"
              >
                <span className="text-white">{statement}</span>
                <span className="mx-8 text-coral-500">✦</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
