export const markets = {
  global: {
    locales: ['en'] as const,
    defaultLocale: 'en' as const,
  },
  il: {
    locales: ['he', 'ru', 'en'] as const,
    defaultLocale: 'he' as const,
  },
} as const;

export type Market = keyof typeof markets;
export type ILLocale = (typeof markets.il.locales)[number];
export type GlobalLocale = (typeof markets.global.locales)[number];
